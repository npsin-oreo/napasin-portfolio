#!/usr/bin/env node
// Runs the smoke steps of a case (or of every case with --all) against the built app. A case passes when its steps run to the end
// with no page error. Usage, from the folder holding apps/:  npm run smoke -- --app apps/<name> --case ../design/cases/C-07-x.md | --all
// Text is matched only on visible elements: a closed Selector or menu keeps its options in the DOM, and a hidden one must not win.
// Steps: {"goto":"#/route"} {"click":"text"} {"fill":["label","value"]} {"press":"Enter"} {"see":"text"} {"gone":"text"}
//        f-09 (napasin-portfolio): {"reload":true} {"back":true} {"forward":true} the browser's own; {"scroll":900} scrolls the window to y;
//        {"at":"#/route?x"} the address contains it; {"scrollY":900} the window is at y (within 4px); {"inview":"text"} a visible element with
//        the text has its top inside the window (a link landed on it).
//        {"drag":"<name or selector>","to":"<name or selector>"}: a real pointer drag (f-45): the mouse goes down on the centre of the first, moves
//        to the centre of the second in 16 steps (past any drag threshold, so a press-or-drag control sees a drag) and is released there. A value
//        that starts with "." "#" or "[" (or "css=") is a CSS selector; anything else is found by its name or text as "click" finds it.
import { caseFiles, flag, opt, readCase, start, url } from "./lib.mjs"
import path from "node:path"
import fs from "node:fs"
import os from "node:os"

if (!opt("--case") && !flag("--all")) { console.error("give --case <file> or --all"); process.exit(2) }
const cases = caseFiles().map((f) => ({ file: f, ...readCase(f) }))
const { base, browser, stop } = await start()
const wait = Number(opt("--timeout", 5000))
let failed = 0

// The app may join the letters of a Thai word with U+2060 WORD JOINER so a line never breaks inside it. Match text with or without joiners.
const esc = (c) => c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
// It may also keep a number with its unit, or the parts of a name or a date, with a no-break space: a space in a step matches either kind of space.
const one = (c) => (c === " " || c === "\u00A0" ? "[ \u00A0]" : esc(c))
const loose = (text, whole) => new RegExp(`${whole ? "^" : ""}${[...text].map(one).join("\u2060?")}${whole ? "$" : ""}`)

// As before, the first visible match in document order, with two exceptions (C-26): a heading never wins over a control with the same words (a
// dialog titled "เริ่มทดสอบ" with a "เริ่มทดสอบ" button presses the button; the title comes first in the document), and of two controls with one
// name, one of them in the open dialog (a panel's "ปิดรอบทดสอบ" behind its confirm), the dialog's, the one a person can press.
async function target(page, text) {
  const exact = { name: loose(text, true) }
  const controls = page.getByRole("button", exact).or(page.getByRole("link", exact)).or(page.getByRole("tab", exact)).or(page.getByRole("menuitem", exact))
    .or(page.getByRole("checkbox", exact)).or(page.getByRole("radio", exact)).or(page.getByRole("switch", exact)).or(page.getByRole("option", exact))
    // f-47: a select whose label is hidden (an exit block's target) is found by its name too.
    .or(page.getByRole("combobox", exact))
  const any = controls.or(page.getByText(loose(text, true))).filter({ visible: true })
  await any.first().waitFor({ state: "visible", timeout: wait }).catch(() => undefined)
  const own = controls.filter({ visible: true })
  const n = await own.count().catch(() => 0)
  // f-50: also when the dialog's control is the only CONTROL with the name and the same words stand as plain text behind the dialog (a canvas card
  // "วางสาย" behind the hang-up confirm's วางสาย): the open dialog is what a person can press.
  if (n >= 1) {
    const inDialog = page.getByRole("dialog").or(page.getByRole("alertdialog")).filter({ visible: true }).last().locator(own)
    if (await inDialog.count().catch(() => 0)) return inDialog.first()
    // f-50 B2: an option of the open list wins over a select showing the same words as its value (a condition's "ตัวเลข" while the format list of
    // another condition is open): the open list is what a person presses next.
    const inList = page.getByRole("listbox").or(page.getByRole("menu")).filter({ visible: true }).last().locator(page.getByRole("option", exact).or(page.getByRole("menuitem", exact)))
    if (await inList.count().catch(() => 0)) return inList.first()
  }
  {
    // f-50 B2: the same for an option whose visible words are part of its name (a target "Say · 4 แจ้งยอดและกำหนดชำระ" picked by the node's name)
    // while those words also stand on a canvas card behind the open list.
    const list = page.getByRole("listbox").or(page.getByRole("menu")).filter({ visible: true }).last()
    const words = list.getByText(loose(text, true)).filter({ visible: true })
    if (await words.count().catch(() => 0)) return words.first()
  }
  if (n > 0) {
    // f-47: a control's own label (a hidden one is 1px "visible") never wins over the control it names.
    const heading = await any.first().evaluate((el) => !!el.closest('h1, h2, h3, h4, h5, h6, [role="heading"], label')).catch(() => false)
    if (heading) return own.first()
    // f-42: one control with the name and, earlier in the page, the same words inside a control named otherwise (a card's "เพิ่มทางออก" whose
    // button is "เพิ่มทางออก ที่ …"): the control with the name is the one meant.
    const inOther = n === 1 && await any.first().evaluate((el) => {
      const c = el.closest('button, a[href], [role="button"], [role="link"], [role="menuitem"], [role="tab"], [role="option"]')
      return !!c && c.hasAttribute("aria-label")
    }).catch(() => false)
    if (inOther) return own.first()
    // f-50: the same words as plain text on a canvas card (Say's mode caption "ข้อความตายตัว" before the panel's switch of that name): a card's words
    // are read, not pressed, so the control with the name is the one meant.
    const onCard = n === 1 && await any.first().evaluate((el) => !!el.closest('.react-flow__node') && !el.closest('button, [role="button"], [role="radio"], [role="option"]')).catch(() => false)
    if (onCard) return own.first()
  }
  // f-55 (F-134): an Astryx Selector with hasSearch (a button trigger) names it by its label AND its value ("ตัวแปรของเงื่อนไข 1 ในทางออกลำดับ 2 เลือกตัวแปร"):
  // with nothing named exactly, a combobox or button whose name starts with the words and a space is the one meant.
  // (Its hidden label stands with the same words as plain text, so this runs whenever no CONTROL has the name.)
  const hiddenLabel = n === 0 && await any.first().evaluate((el) => { const r = el.getBoundingClientRect(); return r.width <= 1 || r.height <= 1 || !!el.closest('label') }).catch(() => true)
  if (hiddenLabel) {
    const named = { name: new RegExp(`^${[...text].map(one).join("\u2060?")}[ \u00A0]`) }
    const lead = page.getByRole("combobox", named).or(page.getByRole("button", named)).filter({ visible: true })
    if (await lead.count().catch(() => 0)) return lead.first()
  }
  return any.first()
}

// A field by its label: only elements that take text, so a labelled group or a button whose name contains the label
// ("แสดงรหัสผ่าน" for "รหัสผ่าน") is never picked. Exact label first, then a label that contains it, then the placeholder.
async function field(page, label) {
  const editable = page.locator('input:not([type=hidden]):not([type=checkbox]):not([type=radio]), textarea, select, [contenteditable=""], [contenteditable="true"]')
  // f-45: an exact visible label wins over a longer one earlier in the page (a folded group's "ชื่อที่บอทเรียกตัวเอง" before the draft card's "ชื่อ").
  const exact = editable.and(page.getByLabel(loose(label, true))).filter({ visible: true })
  const any = editable.and(page.getByLabel(loose(label, true))).or(editable.and(page.getByLabel(loose(label, false)))).or(page.getByPlaceholder(loose(label, false)))
  await any.first().waitFor({ state: "attached", timeout: wait }).catch(() => undefined)
  return (await exact.count().catch(() => 0)) ? exact.first() : any.filter({ visible: true }).first()
}

// C-02 (napasin): a control drawn 1px and visually hidden (Astryx ClickableCard keeps its link as a 1px focus owner; the card itself takes
// the pointer) is pressed where a person presses it: at the centre of the nearest ancestor that has a real size.
async function press(page, loc) {
  const box = await loc.boundingBox().catch(() => null)
  if (box && box.width <= 2 && box.height <= 2) {
    const at = await loc.evaluate((el) => {
      for (let p = el.parentElement; p; p = p.parentElement) {
        const r = p.getBoundingClientRect()
        if (r.width > 8 && r.height > 8) { p.scrollIntoView({ block: "center" }); const q = p.getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2 } }
      }
      return null
    })
    if (at) { await page.mouse.click(at.x, at.y); return }
  }
  await loc.click({ timeout: wait })
}

// After a click or a key press the next step must meet the page that the action leads to, not the one it left: a hash route changes on a
// queued event and React paints after it, so a step fired at once could still find a look-alike on the old page (C-18: "ชื่อองค์กร" matched
// the list's search placeholder and the form's field stayed empty). Wait for the address to stop changing and for two painted frames.
async function settle(page) {
  try {
    await page.evaluate(() => new Promise((done) => {
      let last = location.href, still = 0
      const tick = () => { if (location.href === last) still++; else { last = location.href; still = 0 } ; still >= 2 ? done() : requestAnimationFrame(tick) }
      setTimeout(() => requestAnimationFrame(tick), 0)
    }))
  } catch { /* the page navigated away while waiting; the next step waits for its own target */ }
}

for (const c of cases) {
  if (!c.steps.length) { console.log(`${c.id}  no smoke steps`); if (opt("--case")) failed++; continue }
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 900 } })).newPage()
  const errors = []
  page.on("pageerror", (e) => errors.push(String(e.message).split("\n")[0]))
  let at = 0, why = ""
  try {
    for (const s of c.steps) {
      at++
      if (s.goto !== undefined) { await page.goto(url(base, s.goto)); await page.waitForLoadState("networkidle") }
      else if (s.click !== undefined) { await press(page, await target(page, s.click)); await settle(page) }
      else if (s.fill !== undefined) await (await field(page, s.fill[0])).fill(String(s.fill[1]), { timeout: wait })
      else if (s.drag !== undefined) {
        const find = async (v) => (/^(css=|[.#[])/.test(v) ? page.locator(v.replace(/^css=/, "")).filter({ visible: true }).first() : target(page, v))
        const from = await find(s.drag), to = await find(s.to)
        await from.waitFor({ state: "visible", timeout: wait }); await to.waitFor({ state: "visible", timeout: wait })
        // f-54 (C-22 flake): a drag starts only once both ends hold still (the same box on three reads 50ms apart, up to the step's wait), so a
        // view still animating (a fit's 200ms pan) does not move the target away under the pointer.
        const still = async () => {
          let pa = null, pb = null, same = 0
          for (const t0 = Date.now(); Date.now() - t0 < wait; await page.waitForTimeout(50)) {
            const qa = await from.boundingBox(), qb = await to.boundingBox()
            const eq = (p, q) => p && q && Math.abs(p.x - q.x) < 0.5 && Math.abs(p.y - q.y) < 0.5 && Math.abs(p.width - q.width) < 0.5
            same = eq(pa, qa) && eq(pb, qb) ? same + 1 : 0
            pa = qa; pb = qb
            if (same >= 2) break
          }
          return [pa, pb]
        }
        const [a, b] = await still()
        if (!a || !b) throw new Error(`drag: no box for ${!a ? s.drag : s.to}`)
        await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2)
        await page.mouse.down()
        await page.mouse.move(a.x + a.width / 2 + 6, a.y + a.height / 2, { steps: 2 })
        await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 16 })
        await page.mouse.up()
        await settle(page)
      }
      else if (s.press !== undefined) { await page.keyboard.press(s.press); await settle(page) }
      else if (s.reload !== undefined) { await page.reload(); await page.waitForLoadState("networkidle"); await page.waitForTimeout(600) }
      else if (s.back !== undefined) { await page.goBack(); await page.waitForTimeout(900) }
      else if (s.forward !== undefined) { await page.goForward(); await page.waitForTimeout(900) }
      else if (s.scroll !== undefined) { await page.mouse.wheel(0, Number(s.scroll) - (await page.evaluate(() => scrollY))); await page.waitForTimeout(500) }
      else if (s.at !== undefined) { const h = decodeURIComponent(await page.evaluate(() => location.hash)); if (!h.includes(s.at)) throw new Error(`at: address is ${h}`) }
      else if (s.scrollY !== undefined) {
        let y = -1
        for (const t0 = Date.now(); Date.now() - t0 < wait; await page.waitForTimeout(100)) { y = await page.evaluate(() => scrollY); if (Math.abs(y - Number(s.scrollY)) <= 4) break }
        if (Math.abs(y - Number(s.scrollY)) > 4) throw new Error(`scrollY: window at ${y}`)
      }
      else if (s.inview !== undefined) {
        const el = page.getByText(loose(s.inview, false)).filter({ visible: true }).first()
        await el.waitFor({ state: "visible", timeout: wait })
        let top = -1, h = 0
        for (const t0 = Date.now(); Date.now() - t0 < wait; await page.waitForTimeout(100)) { top = (await el.boundingBox())?.y ?? -1; h = await page.evaluate(() => innerHeight); if (top >= 0 && top < h - 20) break }
        if (!(top >= 0 && top < h - 20)) throw new Error(`inview: top at ${Math.round(top)} of ${h}`)
      }
      else if (s.see !== undefined) await page.getByText(loose(s.see, false)).filter({ visible: true }).first().waitFor({ state: "visible", timeout: wait })
      else if (s.gone !== undefined) await page.getByText(loose(s.gone, false)).filter({ visible: true }).first().waitFor({ state: "hidden", timeout: wait })
      else throw new Error(`unknown step ${JSON.stringify(s)}`)
      if (errors.length) throw new Error(`page error: ${errors[0]}`)
    }
  } catch (e) { why = String(e.message).split("\n")[0] }
  // What the page showed when a step failed: the address, any alert or invalid field, and a picture. A flaky step is found from this, not from a rerun.
  let seen = ""
  if (why) {
    try {
      const dir = opt("--fail-dir", path.join(os.tmpdir(), "smoke-fail")); fs.mkdirSync(dir, { recursive: true })
      const shot = path.join(dir, `${c.id}-step${at}-${Date.now()}.png`)
      await page.screenshot({ path: shot })
      const info = await page.evaluate(() => ({
        hash: location.hash,
        alerts: [...document.querySelectorAll('[role="alert"], [aria-invalid="true"]')].filter((e) => e.offsetParent).map((e) => (e.textContent || e.getAttribute("aria-label") || e.getAttribute("name") || "").trim().slice(0, 80)).filter(Boolean).slice(0, 4),
        busy: document.querySelectorAll('[aria-busy="true"]').length,
        focus: (document.activeElement?.getAttribute("aria-label") || document.activeElement?.textContent || "").trim().slice(0, 40),
      }))
      seen = `\n      at ${info.hash} · alerts ${JSON.stringify(info.alerts)} · busy ${info.busy} · focus "${info.focus}" · ${shot}`
    } catch { /* the page is gone */ }
  }
  if (why) { failed++; console.log(`${c.id}  FAIL at step ${at} ${JSON.stringify(c.steps[at - 1])}: ${why}${seen}`) }
  else console.log(`${c.id}  ok (${c.steps.length} steps)`)
  await page.context().close()
}
await stop()
console.log(`\n${cases.length} case(s), ${failed} failed.`)
process.exit(failed ? 1 : 0)
