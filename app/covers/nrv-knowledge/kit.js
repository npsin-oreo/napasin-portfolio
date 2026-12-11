/* The covers' kit. A picture is one device on a dark table and the component groups of its screen.
   You draw the ASSEMBLED picture (every group up, every card written): that is the still.
   The motion helpers lower the groups into the screen at 0 s and raise them as the bead arrives.

     const s = Kit.scene({ w: 1600, h: 1000, travel: 32 })
     s.device(160, 114, 1280, 760)
     s.tile("cobalt", 456, 294, 304, 172, { group: 3, icon: "pulse", num: "72" })
     s.bead(376, 58, { tail: true })
     s.mount()
     const m = Kit.motion(tl, s)   // rest, walk, station, rise, write, loop

   Nothing is random and nothing reads the clock: the grain has a fixed seed. */
(function () {
  const INK = "#ECEAE4"
  const DARK = "#1B1B19"
  const n = (v) => Math.round(v * 100) / 100
  const ink = (on) => (on === "lime" ? DARK : INK)
  const at = (o) => (o ? ` ${o}` : "")
  const R = (x, y, w, h, rx, attrs) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${rx}"${at(attrs)}/>`

  /* the three tones of a component surface: side face and top face */
  const TONES = {
    dark: { side: "#0f0f0e", face: "url(#k-darkface)" },
    cobalt: { side: "#141f9c", face: "url(#k-face)" },
    lime: { side: "#93b81a", face: "url(#k-limeface)" },
  }

  /* ---------- primitives: strings of SVG in frame coordinates. o.on is the tone they lie on. ---------- */
  const P = {}

  /* a bar that stands for a line of text. o.o: opacity; o.cls "k-line": a bar a card writes */
  P.bar = (x, y, w, h, o) => {
    o = o || {}
    return R(x, y, w, h || 18, 4, `fill="${ink(o.on)}"${o.o == null ? "" : ` opacity="${o.o}"`}${o.cls ? ` class="${o.cls}"` : ""}`)
  }
  /* a chip or pill: fully round ends */
  P.chip = (x, y, w, h, o) => {
    o = o || {}
    h = h || 28
    return R(x, y, w, h, h / 2, `fill="${ink(o.on)}"${o.o == null ? "" : ` opacity="${o.o}"`}`)
  }
  /* the 12 glyphs, drawn in a 40 box. size is the box in frame px (40 or more to be seen in a tile) */
  const GLYPHS = {
    person: (c) => `<circle cx="20" cy="11" r="8.5" fill="${c}"/><path d="M4 40a16 16 0 0 1 32 0z" fill="${c}"/>`,
    pulse: (c) => `<polyline points="2,22 10,22 15,7 24,34 29,22 38,22" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
    thermometer: (c) => `<rect x="15.5" y="1" width="9" height="26" rx="4.5" fill="${c}"/><circle cx="20" cy="30" r="9.5" fill="${c}"/>`,
    bars: (c) => `<rect x="4" y="16" width="8" height="22" rx="2.5" fill="${c}"/><rect x="16" y="4" width="8" height="34" rx="2.5" fill="${c}"/><rect x="28" y="22" width="8" height="16" rx="2.5" fill="${c}"/>`,
    spark: (c) => `<path d="M20 1q3 16 19 19q-16 3-19 19q-3-16-19-19q16-3 19-19z" fill="${c}"/>`,
    check: (c) => `<polyline points="5,21 15,31 35,8" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
    play: (c) => `<path d="M11 6L34 20L11 34z" fill="${c}" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>`,
    mic: (c) => `<rect x="13.5" y="1" width="13" height="23" rx="6.5" fill="${c}"/><path d="M6.5 17a13.5 13.5 0 0 0 27 0M20 31v7" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
    cart: (c) => `<path d="M2 5h6l5 21h19l4-14H10" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="15" cy="34.5" r="3.5" fill="${c}"/><circle cx="30" cy="34.5" r="3.5" fill="${c}"/>`,
    card: (c) => `<rect x="2" y="7" width="36" height="26" rx="4" fill="none" stroke="${c}" stroke-width="4"/><rect x="2" y="13" width="36" height="6" fill="${c}"/><rect x="8" y="24" width="10" height="4" rx="1" fill="${c}"/>`,
    search: (c) => `<circle cx="17" cy="17" r="11.5" fill="none" stroke="${c}" stroke-width="5"/><path d="M26 26l10.5 10.5" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
    node: (c) => `<path d="M9 20L31 8M9 20L31 32" stroke="${c}" stroke-width="4"/><circle cx="9" cy="20" r="6.5" fill="${c}"/><circle cx="31" cy="8" r="6.5" fill="${c}"/><circle cx="31" cy="32" r="6.5" fill="${c}"/>`,
  }
  P.icon = (name, x, y, size, o) => {
    o = o || {}
    const k = (size || 40) / 40
    return `<g transform="translate(${n(x)} ${n(y)}) scale(${n(k)})"${o.o == null ? "" : ` opacity="${o.o}"`}>${GLYPHS[name](ink(o.on))}</g>`
  }
  P.icons = Object.keys(GLYPHS)
  /* an avatar: a square well with the person glyph. Never a face */
  P.avatar = (x, y, size, o) => {
    o = o || {}
    const well = o.on === "lime" ? "#b4dd24" : o.on === "dark" ? "#121210" : "#16229f"
    const p = size * 0.2
    return R(x, y, size, size, 6, `fill="${well}"`) + P.icon("person", x + p, y + p + size * 0.04, size - p * 2, o)
  }
  /* a list row: dot, bar, pill. o.active: the row in use (a lighter band, full ink); o.len: the bar's length */
  P.row = (x, y, w, o) => {
    o = o || {}
    const h = o.h || 54
    const a = o.active ? 1 : 0.5
    const cy = y + h / 2
    return (
      (o.active ? R(x, y, w, h, 6, `fill="${o.on === "lime" ? "#000" : "#fff"}" opacity="0.16"`) : "") +
      `<circle cx="${n(x + 30)}" cy="${n(cy)}" r="13" fill="${ink(o.on)}" opacity="${a}"/>` +
      P.bar(x + 60, cy - 9, o.len || w * 0.45, 18, { on: o.on, o: a }) +
      P.chip(x + w - 96, cy - 13, 76, 26, { on: o.on, o: o.active ? 1 : 0.3 })
    )
  }
  /* waveform: upright round bars around a middle line. heights are 0..1 of h */
  P.wave = (x, y, w, h, heights, o) => {
    o = o || {}
    const step = w / heights.length
    const bw = Math.min(12, step * 0.5)
    return heights
      .map((v, i) => R(x + i * step + (step - bw) / 2, y + (h * (1 - v)) / 2, bw, Math.max(bw, h * v), bw / 2, `fill="${ink(o.on)}"${o.cls ? ` class="${o.cls}"` : ""}`))
      .join("")
  }
  /* sparkline: values 0..1 of h, left to right, with a dot on the last value */
  P.spark = (x, y, w, h, values, o) => {
    o = o || {}
    const pts = values.map((v, i) => [n(x + (i * w) / (values.length - 1)), n(y + h * (1 - v))])
    const last = pts[pts.length - 1]
    return (
      `<polyline points="${pts.map((p) => p.join(",")).join(" ")}" fill="none" stroke="${ink(o.on)}" stroke-width="${o.sw || 6}" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<circle cx="${last[0]}" cy="${last[1]}" r="${(o.sw || 6) * 1.6}" fill="${ink(o.on)}"/>`
    )
  }
  /* text. A word (46), a heading (56), a number (72). x, y is the baseline start; o.anchor "middle" centres it */
  const T = (cls) => (s, x, y, o) => {
    o = o || {}
    return `<text class="${cls}${o.on === "lime" ? " on-lime" : ""}"${o.id ? ` id="${o.id}"` : ""} x="${n(x)}" y="${n(y)}"${o.anchor ? ` text-anchor="${o.anchor}"` : ""}${o.o == null ? "" : ` opacity="${o.o}"`}>${s}</text>`
  }
  P.word = T("k-word")
  P.head = T("k-head")
  P.num = T("k-num")

  /* ---------- the scene ---------- */
  function Scene(o) {
    o = o || {}
    this.W = o.w || 1600
    this.H = o.h || 1000
    this.travel = o.travel == null ? 32 : o.travel // how far a group rises, in px (24 to 40)
    this.dx = Math.round(this.travel / 4) // it rises toward the light: a little to the left as well
    this.base = [] // device, panels, steps: what never moves
    this.shadows = [] // shadows of the components, under all of them
    this.comps = [] // the components, as { y, svg }
    this.top = [] // the bead
  }
  const S = Scene.prototype

  /* The device: a dark slab on the table with a recessed screen. Returns the screen's box.
     In a 1600 frame the slab is 78 to 82% of the width, with table on all four sides. */
  S.device = function (x, y, w, h, o) {
    o = o || {}
    const b = o.bezel == null ? 20 : o.bezel
    const d = o.d == null ? 12 : o.d
    this.base.push(
      R(x + 34, y + 58, w, h, 10, `filter="url(#k-wide)" opacity="0.6"`) +
        R(x + 14, y + 30, w, h, 10, `filter="url(#k-soft)" opacity="0.7"`) +
        R(x + 4, y + d + 4, w, h, 10, `filter="url(#k-tight)" opacity="0.8"`) +
        R(x, y + d, w, h, 10, `fill="#0c0c0b"`) +
        R(x, y, w, h, 10, `fill="url(#k-deviceface)"`) +
        R(x + 0.75, y + 0.75, w - 1.5, h - 1.5, 9.25, `class="k-rim"`) +
        R(x + b, y + b, w - b * 2, h - b * 2, 6, `fill="#161615"`) +
        R(x + b + 2, y + b + 2, w - b * 2 - 4, h - b * 2 - 4, 5, `fill="none" stroke="#000" stroke-opacity="0.5" stroke-width="4"`) +
        R(x + b, y + b, w - b * 2, h - b * 2, 6, `fill="none" stroke="${INK}" stroke-opacity="0.12" stroke-width="1.5"`),
    )
    return { x: x + b, y: y + b, w: w - b * 2, h: h - b * 2 }
  }

  /* A window frame instead of a device: the same slab with a title strip of three dots. Returns the content box. */
  S.window = function (x, y, w, h, o) {
    o = o || {}
    const bar = o.bar == null ? 56 : o.bar
    const box = this.device(x, y, w, h, { bezel: 0, d: o.d })
    this.base.push(
      R(x, y, w, bar, 10, `fill="#2e2e2b"`) +
        R(x, y + bar - 12, w, 12, 0, `fill="#2e2e2b"`) +
        [0, 1, 2].map((i) => `<circle cx="${x + 34 + i * 30}" cy="${y + bar / 2}" r="8" fill="${INK}" opacity="0.28"/>`).join("") +
        R(x + 0.75, y + 0.75, w - 1.5, h - 1.5, 9.25, `class="k-rim"`),
    )
    return { x: box.x, y: box.y + bar, w: box.w, h: box.h - bar }
  }

  /* A dark panel that lies in the screen and never moves (a sidebar, a toolbar). */
  S.panel = function (x, y, w, h, o) {
    const d = (o && o.d) || 10
    this.base.push(
      R(x + 3, y + d, w, h, 6, `filter="url(#k-tight)" opacity="0.8"`) +
        R(x, y + d, w, h, 6, `fill="#0f0f0e"`) +
        R(x, y, w, h, 6, `fill="url(#k-sideface)"`) +
        R(x + 0.75, y + 0.75, w - 1.5, h - 1.5, 5.25, `class="k-rim"`),
    )
    return this
  }

  /* A sidebar step: a key with a socket the bead rests in, a word or an icon, and a cobalt face it wears
     while it is in use. o.n: its number (ids k-step-n, k-label-n); o.label; o.icon; o.socket: [cx, cy];
     o.active: drawn in use (for a still). */
  S.step = function (x, y, w, h, o) {
    o = o || {}
    const sock = o.socket || [x + w - 44, y + 48]
    this.base.push(
      R(x, y + 6, w, h, 6, `fill="#0f0f0e"`) +
        R(x, y, w, h, 6, `fill="#33322F"`) +
        R(x, y, w, h, 6, `id="k-step-${o.n}" class="k-step-lit${o.active ? " is-on" : ""}" fill="url(#k-face)"`) +
        R(x + 0.75, y + 0.75, w - 1.5, h - 1.5, 5.25, `class="k-rim"`) +
        (o.socket === false ? "" : `<circle cx="${sock[0]}" cy="${sock[1]}" r="24" fill="#121210" stroke="${INK}" stroke-opacity="0.3" stroke-width="3"/>`) +
        (o.icon ? P.icon(o.icon, x + 20, y + 26, 44, {}) : "") +
        (o.label ? P.word(o.label, x + 18, y + h - 24, { id: `k-label-${o.n}` }) : ""),
    )
    return this
  }

  /* The dotted track the bead walks: an SVG path. */
  S.track = function (d) {
    this.base.push(`<path class="k-track" d="${d}"/>`)
    return this
  }

  /* A component surface with thickness, rim and shadow. tone: dark | cobalt | lime.
     o.group: the number of the group it rises with (none: it stays up, it never moves);
     o.d: side face (12); o.kids: (box) => [strings], what lies on its face; o.id. */
  S.surface = function (tone, x, y, w, h, o) {
    o = o || {}
    const d = o.d == null ? 12 : o.d
    const t = TONES[tone]
    const g = o.group == null ? "" : ` g${o.group}`
    const T = this.travel
    const dx = this.dx
    // the shadow where it falls when the piece is up: further from the piece, and soft
    this.shadows.push(
      `<g class="k-sh${g}">` +
        R(x + dx + 20, y + T + 38, w, h, 6, `filter="url(#k-soft)" opacity="0.55"`) +
        R(x + dx + 13, y + T + 29, w, h, 6, `filter="url(#k-tight)" opacity="0.8"`) +
        `</g>`,
    )
    const kids = o.kids ? [].concat(o.kids({ x, y, w, h, on: tone })).join("") : ""
    this.comps.push({
      y,
      svg:
      `<g class="k-comp${g}"${o.id ? ` id="${o.id}"` : ""}>` +
        R(x, y + d, w, h, 6, `fill="${t.side}"`) +
        R(x, y, w, h, 6, `fill="${t.face}"`) +
        `<g class="k-kids">${kids}</g>` +
        R(x, y, w, h + d, 6, `class="k-shade"`) +
        R(x + 0.75, y + 0.75, w - 1.5, h - 1.5, 5.25, `class="k-rim"`) +
        `</g>`,
    })
    return this
  }

  /* A tile with a number: an icon above, the number below. o.icon, o.num */
  S.tile = function (tone, x, y, w, h, o) {
    return this.surface(tone, x, y, w, h, Object.assign({}, o, {
      kids: (b) => [o.icon ? P.icon(o.icon, x + 24, y + 22, 40, b) : "", P.num(o.num, x + 22, y + h - 30, b)],
    }))
  }
  /* A card with a heading and bars. o.title, o.icon (top right), o.bars: lengths; the bars carry class
     k-line so the card can write itself. */
  S.card = function (tone, x, y, w, h, o) {
    return this.surface(tone, x, y, w, h, Object.assign({}, o, {
      kids: (b) => [
        o.title ? P.head(o.title, x + 26, y + 72, b) : "",
        o.icon ? P.icon(o.icon, x + w - 72, y + 26, 46, b) : "",
        (o.bars || []).map((len, i) => P.bar(x + 26, y + 112 + i * 46, len, 20, { on: tone, o: 0.85, cls: "k-line" })).join(""),
      ],
    }))
  }
  /* A button. Lime with a word is the primary one, and there is one in a picture; dark with a bar is the quiet one. */
  S.button = function (tone, x, y, w, h, o) {
    o = o || {}
    return this.surface(tone, x, y, w, h, Object.assign({}, o, {
      kids: (b) => [o.label ? P.word(o.label, x + w / 2, y + h / 2 + 16, { on: tone, anchor: "middle" }) : P.bar(x + w / 2 - 50, y + h / 2 - 9, 100, 18, { on: tone, o: 0.5 })],
    }))
  }

  /* The bead: the one lime actor. A glossy ball, its spill of light and its shadow. o.tail: it will move. */
  S.bead = function (x, y, o) {
    o = o || {}
    this.home = [x, y]
    this.top.push(
      `<g id="k-bead" data-layout-allow-overflow transform="translate(${n(x)} ${n(y)})">` +
        `<circle cx="0" cy="6" r="150" fill="url(#k-spill)"/>` +
        `<ellipse cx="8" cy="15" rx="20" ry="18" fill="#000" opacity="0.5" filter="url(#k-dotshade)"/>` +
        (o.tail ? `<g id="k-tailrot"><rect id="k-tail" transform="scale(1,0)" x="-2.5" y="-200" width="5" height="200" fill="url(#k-trail)"/></g>` : "") +
        `<circle cx="0" cy="0" r="21" fill="url(#k-ball)"/>` +
        `<ellipse cx="-7" cy="-9" rx="6" ry="4" fill="#fff" opacity="0.5" transform="rotate(-35 -7 -9)"/>` +
        `</g>`,
    )
    return this
  }

  /* anything else that never moves, as SVG, under the components */
  S.add = function (svg) {
    this.base.push(svg)
    return this
  }

  S.defs = function () {
    const W = this.W
    const H = this.H
    const lg = (id, stops) =>
      `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${n(W * 0.09)}" y1="${n(H * 0.12)}" x2="${n(W * 0.91)}" y2="${n(H * 0.88)}">` +
      stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("") +
      `</linearGradient>`
    const blur = (id, sd) => `<filter id="${id}" filterUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><feGaussianBlur stdDeviation="${sd}"/></filter>`
    return (
      `<defs>` +
      lg("k-face", [[0, "#3646ee"], [0.5, "#2635e0"], [1, "#1b29c4"]]) +
      lg("k-limeface", [[0, "#e2ff6a"], [0.5, "#d4ff3a"], [1, "#c2ee2c"]]) +
      lg("k-darkface", [[0, "#3a3936"], [1, "#2c2b28"]]) +
      lg("k-deviceface", [[0, "#2b2b28"], [0.5, "#222220"], [1, "#1b1b19"]]) +
      lg("k-sideface", [[0, "#2b2b28"], [1, "#232321"]]) +
      `<linearGradient id="k-rim" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="0.25" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.34"/><stop offset="0.35" stop-color="#fff" stop-opacity="0.05"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>` +
      `<radialGradient id="k-ball" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stop-color="#f6ffc9"/><stop offset="0.28" stop-color="#deff5c"/><stop offset="0.7" stop-color="#d4ff3a"/><stop offset="1" stop-color="#93b81a"/></radialGradient>` +
      `<radialGradient id="k-spill"><stop offset="0" stop-color="#d4ff3a" stop-opacity="0.24"/><stop offset="0.35" stop-color="#d4ff3a" stop-opacity="0.11"/><stop offset="1" stop-color="#d4ff3a" stop-opacity="0"/></radialGradient>` +
      `<linearGradient id="k-trail" gradientUnits="userSpaceOnUse" x1="0" y1="-200" x2="0" y2="0"><stop offset="0" stop-color="#d4ff3a" stop-opacity="0"/><stop offset="1" stop-color="#d4ff3a" stop-opacity="1"/></linearGradient>` +
      blur("k-wide", 44) +
      blur("k-soft", 20) +
      blur("k-tight", 5) +
      `<filter id="k-dotshade" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="7"/></filter>` +
      `</defs>`
    )
  }

  /* Puts the picture on the page. A cover has #root with #table, #stage and #grain already (HyperFrames
     wants them in the markup); a still figure has none, so they are made at the scene's size. */
  S.mount = function () {
    const W = this.W
    const H = this.H
    let stage = document.getElementById("stage")
    let grain = document.getElementById("grain")
    if (!stage) {
      const root = document.createElement("div")
      root.id = "root"
      root.style.width = W + "px"
      root.style.height = H + "px"
      root.innerHTML = `<div id="table"></div><div id="stage"></div><div id="grain"></div>`
      document.body.appendChild(root)
      stage = document.getElementById("stage")
      grain = document.getElementById("grain")
    }
    // lower pieces are drawn later: a piece that is up may cover the foot of a piece still lying above it, never the reverse
    const comps = this.comps.map((c, i) => [c.y, i, c.svg]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((c) => c[2])
    stage.innerHTML = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${this.defs()}${this.base.join("")}${this.shadows.join("")}${comps.join("")}${this.top.join("")}</svg>`
    grain.innerHTML =
      `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><filter id="k-noise" x="0" y="0" width="100%" height="100%">` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="11" stitchTiles="stitch"/>` +
      `<feColorMatrix type="matrix" values="0.6 0.6 0.6 0 -0.4  0.6 0.6 0.6 0 -0.4  0.6 0.6 0.6 0 -0.4  0 0 0 0 1"/>` +
      `</filter><rect width="${W}" height="${H}" filter="url(#k-noise)"/></svg>`
    return this
  }

  /* ---------- motion: GSAP timeline snippets. tl is one paused timeline; times are seconds on it. ---------- */
  function motion(tl, scene) {
    const T = scene.travel
    const dx = scene.dx
    const REST = 0.55 // how much of its detail a component shows while it lies in the screen
    const SHADE = 0.26 // how much darker it is down there, out of the light
    let pos = scene.home ? scene.home.slice() : [0, 0]
    const m = {}

    /* 0 s: every group lies in the screen, nothing is written, the bead waits at its home */
    m.rest = function () {
      tl.set("#k-bead", { x: pos[0], y: pos[1] }, 0)
      tl.set("#k-tail", { scaleY: 0, svgOrigin: "0 0" }, 0)
      tl.set("[class*='k-comp g']", { x: dx, y: T }, 0)
      tl.set("[class*='k-comp g'] .k-shade", { opacity: SHADE }, 0)
      tl.set("[class*='k-comp g'] .k-kids", { opacity: REST }, 0)
      tl.set("[class*='k-sh g']", { x: -10, y: -16, opacity: 0.5 }, 0)
      tl.set(".k-line", { scaleX: 0, opacity: 0.85, transformOrigin: "0% 50%" }, 0)
      return m
    }

    /* The bead walks to [x, y] between go and land: slow out, slow in, a short tail behind it. */
    m.walk = function (x, y, go, land) {
      const dur = land - go
      const a = (Math.atan2(y - pos[1], x - pos[0]) * 180) / Math.PI - 90
      tl.set("#k-tailrot", { attr: { transform: `rotate(${n(a)})` } }, go)
      tl.to("#k-bead", { x, y, duration: dur, ease: "power3.inOut" }, go)
      tl.to("#k-tail", { scaleY: 1, duration: dur * 0.45, ease: "power2.in" }, go)
      tl.to("#k-tail", { scaleY: 0, duration: dur * 0.55, ease: "power2.out" }, go + dur * 0.45)
      pos = [x, y]
      return m
    }

    /* Sidebar step n wears its cobalt face from on to off. */
    m.station = function (num, on, off) {
      tl.to("#k-step-" + num, { opacity: 1, duration: 0.25, ease: "power2.out" }, on)
      tl.to("#k-step-" + num, { opacity: 0, duration: 0.3, ease: "power2.inOut" }, off)
      return m
    }

    /* Group g rises and settles: its pieces one after another, up toward the light with no overshoot,
       the shadow sliding away and growing, the face coming out of the shade, the detail filling in.
       o.stagger: seconds between pieces (0.1); o.dur: one piece's rise (0.7). Travel is the scene's. */
    m.rise = function (g, at, o) {
      o = o || {}
      const stagger = o.stagger == null ? 0.1 : o.stagger
      const dur = o.dur || 0.7
      tl.to(`.k-comp.g${g}`, { x: 0, y: 0, duration: dur, ease: "power3.out", stagger }, at)
      tl.to(`.k-sh.g${g}`, { x: 0, y: 0, opacity: 1, duration: dur, ease: "power3.out", stagger }, at)
      tl.to(`.k-comp.g${g} .k-shade`, { opacity: 0, duration: dur * 0.7, ease: "power2.out", stagger }, at)
      tl.to(`.k-comp.g${g} .k-kids`, { opacity: 1, duration: 0.45, ease: "power2.out", stagger }, at + 0.1)
      return m
    }

    /* A card writes itself: its bars grow from the left, one after another. */
    m.write = function (sel, at, o) {
      o = o || {}
      tl.to(sel, { scaleX: 1, duration: o.dur || 0.4, ease: "power2.out", stagger: o.stagger == null ? 0.11 : o.stagger }, at)
      return m
    }

    /* The loop reset. The assembled picture has held since the last rise (the hold: put the still inside it);
       at `at` the bead leaves to o.exit, the groups settle back into the screen, what was written fades,
       and a new bead comes in from o.enter to its home. The last frame equals the first.
       Needs 0.95 s: for a 6 s loop, at is 5.0 or earlier. */
    m.loop = function (at, o) {
      const home = scene.home
      m.walkOut(o.exit[0], o.exit[1], at)
      tl.to("[class*='k-comp g']", { x: dx, y: T, duration: 0.65, ease: "power2.inOut" }, at + 0.12)
      tl.to("[class*='k-sh g']", { x: -10, y: -16, opacity: 0.5, duration: 0.65, ease: "power2.inOut" }, at + 0.12)
      tl.to("[class*='k-comp g'] .k-shade", { opacity: SHADE, duration: 0.6, ease: "power2.inOut" }, at + 0.12)
      tl.to("[class*='k-comp g'] .k-kids", { opacity: REST, duration: 0.6, ease: "power2.inOut" }, at + 0.12)
      tl.to(".k-line", { opacity: 0, duration: 0.45, ease: "power2.inOut" }, at + 0.12)
      tl.set(".k-line", { scaleX: 0, opacity: 0.85 }, at + 0.9)
      const a = (Math.atan2(home[1] - o.enter[1], home[0] - o.enter[0]) * 180) / Math.PI - 90
      tl.set("#k-bead", { x: o.enter[0], y: o.enter[1] }, at + 0.42)
      tl.set("#k-tailrot", { attr: { transform: `rotate(${n(a)})` } }, at + 0.42)
      tl.set("#k-tail", { scaleY: 1 }, at + 0.42)
      tl.to("#k-bead", { x: home[0], y: home[1], duration: 0.5, ease: "expo.out" }, at + 0.44)
      tl.to("#k-tail", { scaleY: 0, duration: 0.46, ease: "power2.out" }, at + 0.46)
      pos = home.slice()
      return m
    }
    m.walkOut = function (x, y, at) {
      const a = (Math.atan2(y - pos[1], x - pos[0]) * 180) / Math.PI - 90
      tl.set("#k-tailrot", { attr: { transform: `rotate(${n(a)})` } }, at)
      tl.to("#k-bead", { x, y, duration: 0.42, ease: "power3.in" }, at)
      tl.to("#k-tail", { scaleY: 1, duration: 0.36, ease: "power2.in" }, at)
      return m
    }
    return m
  }

  window.Kit = Object.assign({ scene: (o) => new Scene(o), motion }, P)
})()
