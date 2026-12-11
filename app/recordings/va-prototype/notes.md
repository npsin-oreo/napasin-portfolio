# va-prototype recording

Made by `record.mjs` (re-runnable). The prototype is served read-only by its own dev server
(`npx vite --port 5311 --strictPort` in `virtual-agent-platform/app/apps/virtual-agent`); nothing in its repo was changed.

## Flow recorded (one route, no page load in the video)

Route: `#/company/playbook/editor?id=pb-41&role=OP` (Operator, the Playbook "เตือนครบกำหนดชำระ กรมธรรม์สุขภาพ").

1. The flow canvas, settled, Agent settings on the right.
2. Click the first step (Say · 1 "ทักทายและยืนยันผู้รับสาย"): its settings open in the side panel.
3. Click the message field, type " ขอ 1 นาทีค่ะ" at the end: the card on the canvas updates as it is typed.
4. Click ทดสอบ: the "เริ่มทดสอบ" dialog with the sample values of the variables.
5. Click เริ่มทดสอบ, then ใช้ไมโครโฟน in the microphone dialog.
6. The test runs by itself (about 21 s, the prototype's own pace): the bot speaks the edited greeting, the canvas follows
   the live step, each AI and system decision is listed, an SMS action is simulated.
7. Ends on "จบรอบทดสอบ" with the data collected in the round.

Stills (2880x1800, device scale 2, no pointer): 1 canvas, 2 step open with the edited message, 3 test running, 4 test result.
Poster: still 3 scaled to 1440x900.

## How it was captured

- Chrome for Testing headless through the prototype's `playwright-core`, viewport 1440x900, page content only (no browser chrome, no devtools).
- Video frames from CDP `Page.startScreencast` with their timestamps, laid on a fixed 25 fps grid, encoded by the system ffmpeg
  (libx264, crf 28, yuv420p, faststart, no audio). Playwright's `recordVideo` was not used.
- The pointer is an element injected into the page at capture time (`#rec-pointer`), moved with a CSS transition before each real click.
- Typing: each key takes about 0.35 s because the editor re-draws the canvas on every key; the text typed was kept short for that reason.

## Checked for personal or real data

Looked at: the 6 evenly spaced frames of the mp4, the first and last frame, a frame of the typing, the poster and the stills' states.

- Person names: only "คุณสมชาย" (the sample value of `{customer_name}`, a generic placeholder first name). No surname, no staff name:
  the editor route shows no signed-in user, unlike the library and dashboard pages, which were left out for that reason
  (they list invented staff names and an invented company name; invented per `design/brief.md` "Demo data: invented names only", but they read like real ones).
- Phone numbers, emails, addresses: none on screen.
- ID digits "1234" / "4321": sample values of `{id_last4}`. Amount "12,500", date "30 พ.ย.", link `pay.example/abc`: sample values.
- Transcript: scripted by the prototype's test engine, not a real call; no audio is recorded or played.
- Company names: none. Product names on screen: "Playbook", "Test on Browser", "Guardrail".
- Local folder names: none on screen, and none in these files (the script finds the prototype by a relative path).

## Hidden at capture time

Nothing was hidden or altered. The only thing added to the page is the pointer.

## Seen while recording

- A 404 in the console on load (a missing static file, most likely the favicon); nothing visible.
- At the end of the test the canvas zooms out to fit the whole path (26%), so the step cards are too small to read in the last seconds.
- Typing in the message field is slow (see above).
