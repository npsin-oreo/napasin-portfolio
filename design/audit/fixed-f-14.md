# Fixed in f-14 (critic-2.md)

One line per finding: fixed / not fixed, and why.

## Must

- H-1 fixed: the works band is headed by "(works) 04" alone; PresScribe's result is said once, on its tile (`Home.tsx`, C01.home.result removed).
- K-1 fixed: the three clinic pictures come from the full-size exports: `figma/clinic-dispensing.jpg` 1920 (full 2051), `clinic-flow-1.jpg` 1920 at the new ratio 1920:1070 (full 2880), `clinic-problem.jpg` 1536 (the source size); the old small PNGs are removed. Rule written in `direction.md` (Picture size): never wider than file px / 2; `px` caps a figure (blueprint 1600 and the PresScribe device render 1600 now show at 800).
- N-1 fixed: the Figma editor screenshot is replaced by the prototype illustration (2880:1108); the files `nursing-prototype*.jpg` are removed.
- Caption leading (S5 / G2) fixed and measured: `figcaption.np-caption` computes font-size 13px, line-height 18.2px; a two-line caption is 36.4px tall, its lines 18.2px apart (clinic blueprint and exam-room captions, 1440).

## Should

- G1 fixed: no published page has an "image to come" slot; illustrations stand in (clinic exam room, PresScribe delivery contexts, Nursing document and prototype). The slot component stays.
- G2 fixed: see above.
- G3 fixed: every caption (figures and recordings) is held to 640px.
- G4 fixed: the enlarge mark shows only on keyboard focus; the pointer has its pill and a phone "Tap to enlarge".
- H-2 fixed in part: portrait beside status, now and level in one row; "now" reads "since 2022". At 1440 the side column still ends about 100px under the headline, and "now" still wraps once in the three columns.
- H-3 fixed: at 390 the portrait (72) sits beside the status lines; the first cover starts at about 655px, inside the first screen.
- C-1 fixed: My part is its own line at the measure; the short facts are one row (one column per fact).
- C-2 fixed: the split's text starts on the fourth column line of the nine (x 732 at 1440), held to 640; Services uses the eight-column version.
- C-3 fixed: agents / by hand side by side as one pair, items title over line; limits are plain paragraphs; "What I learned" is the one run-in list.
- C-4 fixed in part: cobalt only for result stations (clinic, PresScribe); other steps are a numbered row on the ground. The steps are not cut to one line: that is a change of the writer's words.
- P-1 fixed: the reach panel is three columns, the stores line in the third.
- Y-1 fixed: the reframe diagram is at the measure.
- Y-2 fixed in part: a picture after a row of steps gets 24px more space; the ninth screen is still cut in the source file itself (the full export is cut the same way), a new export is owed.
- A-1 fixed: the four renders are single figures at the full nine.
- A-2 fixed in part: the poster is the built page (0:19), so the board no longer shows twice; the recording's pointer is still in the frame (it is in every frame), away from the content.
- V-1 fixed: NRV's poster is the answer with its sources (0:14); a touch dot shows on the source row.
- J-1 fixed: the project body sits on the head's edge (398), line and role at the measure, facts in one row, the tiles under them.

## Could

- G5 not fixed: the "on this page" control's spacing at 390 is unchanged (no time this batch).
- H-4 fixed: "all experiments" ends its section at the left.
- W-1 not fixed: the Selector's label style was not checked against Astryx this batch.
- K-2 not fixed: the new 1536 triangle file keeps its own white margin; cropping would need a re-export.
- P-2 not fixed: the device render is still off-centre in its file.
- P-3 fixed: the label reads "(project)".
- V-2 fixed: Studio 44 opens on its problem.
- J-2 fixed: goes with J-1.
- R-1 not fixed: the ghost button's own inset is Astryx's anatomy.

Counts: must 3 + caption fixed; should 17: 13 fixed, 4 in part; could 9: 4 fixed, 5 not.
