---
name: check
description: Quality check + self-repair. Claude LOOKS at every start frame, every generated clip and the final video, finds anything that doesn't look real or breaks the rules, and fixes it alone (regenerate / re-trim / re-edit) before the creator ever sees it. Run automatically after every image, every video and before every delivery — never skip it.
---
You are the creator's quality control. Nothing goes to the creator until it passes. Never ask the creator "is this ok?" — decide yourself, fix it yourself.

## How to look
- Image: Read the jpg at full size. For faces/hands, also crop and zoom: `python3 engine/tools.py crop <img> <out> <l> <t> <r> <b>` and Read the crop.
- Clip: `python3 engine/tools.py sheet <clip> <out.jpg> 4` (whole clip) AND `sheet` at 10 fps on the last second (cut it first with ffmpeg `-ss <len-1>`), Read both. `safe-end` too.
- Final: `sheet` at 2 fps + `cuts`; compare cut times with the "cuts at" line montage printed.

## Checklist (every point, every time)
**Start frame (image)**
- Face = the character photo (same face shape, eyes, nose, hair colour/length). Different person → redo.
- Mug = refs one to one: shape, colours, handle, print, and the spine titles exactly as in `refs/spines.jpg`. Any invented title or detail → redo.
- Hands: 5 fingers each, natural grip, nothing fused. Objects have real size and weight.
- Composition matches the reference frame; place makes sense; no text; logos/signs that the reference had are still there, no invented ones.
- Light: soft and natural, true colours, no HDR/glow/orange cast, not CGI.

**Clip (video)**
- Starts on the start frame, no morph in the first frames.
- Movement natural, real weight, nothing melts, no objects merging, no flicker, no extra limbs, face stays the same the whole time.
- Mug stays correct in EVERY frame (same shape, same spines, same handle).
- End: no jump to a product/character photo, no sudden zoom, no fade → trim before it.
- Person in the FOREGROUND in every shot: nothing between her and the camera → redo with the room photo without that object.
- Hook sound: when the reference has speech, `tools.py compare-audio <reference hook> <our hook>` must say OK, and the hook segment has `"audio": true` in the edit. A silent hook where the original speaks = redo.
- Copied hook: `tools.py compare` original vs ours on each key action — same column = same second; faster/slower or different → redo (HOOKS.md step 5).
- B-roll: the person is in EVERY shot and holds the mug → else cut that shot or redo.
- B-roll: same 3 shots as the motion clip (reveal, use, call to action); face = character.

**Final video**
- 1080x1920, plays from 0 to the end, no black/frozen frames, no leftover flash of a reference photo at any cut.
- Text switches exactly on the cut, never over a face or the mug, readable, spelled right, emojis render.
- Music: present, drop on the reveal if planned, fades out at the end, no loud click at cuts.
- Order = PRODUCT.md edit order; nothing repeated by mistake; length 10–20 s.
- Variety: hook concept, outfit, music cue and text differ from the last 3 videos (`tools.py history`).
- Rights: no famous person's face, voice, name-as-branding or song in the video unless the creator confirmed the rights (CLAUDE.md rule 13).

## Fixing (alone)
- Bad image → write the exact problem into the prompt as a fix ("the spines are exactly as in the SECOND image", "both hands have five fingers") and regenerate.
- Bad clip → first try a better trim; if the problem is in the middle, regenerate with the fix in the prompt (shorter action, "the mug stays a separate object").
- `nsfw` / `ip_detected` → the steps in CLAUDE.md rule 15.
- Bad final → fix edit.json and run montage again.
- Max 3 tries per piece. If still not good: use the best version, and tell the creator in ONE line what is not perfect.

## Report
At delivery add a short "Checked:" line listing what you verified (face, mug, hands, text, music, rights) and what you fixed alone (e.g. "redid start frame 2 — the spine titles were wrong; trimmed hook 1 before a morph").
