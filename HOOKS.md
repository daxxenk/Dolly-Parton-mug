# How to make the hook (first 2–5 seconds)

The hook is copied from a reference reel (Instagram/TikTok link) or built from the creator's idea. The mug video after the hook is always the same structure (see `products/book-mug/PRODUCT.md`).

## Step by step
1. `python3 engine/tools.py download <url> output/<name>/ref` → reference.mp4, its length and its cuts.
2. `python3 engine/tools.py transcribe output/<name>/ref/reference.mp4` — ALWAYS if people speak. Write down every line and when it is said. The hook must say the same thing (swap the product name) — see "Hook sound" below.
   `python3 engine/tools.py sheet output/<name>/ref/reference.mp4 output/<name>/ref/sheet.jpg 1.5` and LOOK at the sheet. Write down: each shot of the hook (what happens, where, camera angle), where the hook ends and the mug part starts, the on-screen text (copy its wording and emojis, swap the product name), how long the hook is.
3. For every hook shot pull one frame: `python3 engine/tools.py frame output/<name>/ref/reference.mp4 <second> output/<name>/ref/shot1.jpg` and upload it (it is the composition reference).
4. Make one START FRAME per hook shot (image), check it, then ANIMATE it (video), check it, trim it.
5. Make it make sense for OUR mug: replace their product with ours. Logos and brands from the reference ALWAYS stay exactly as in the reference — never remove, blur or replace them. Blur ONLY the on-screen text the creator added on top of the video, never a logo or sign in the scene; and write in the prompt `KEEP the store/place exactly as in the input video, including its sign, logos and posters`.

## Best way: copy the reference shot itself (motion stays exactly like theirs)
When a hook shot is a simple person + object action (lifting a mug, pouring, a box opening), copy it 1:1 with Kling video-edit:
1. Cut that shot from the reference (min 3 s; if shorter, slow it with `setpts=1.45*PTS` and speed the result back up with `setpts=PTS/1.45`).
2. Remove their on-screen text WITHOUT blur (Kling copies a blur patch into the video as a smudge): take one frame (`ffmpeg -ss 0.5 -i ref.mp4 -frames:v 1 -q:v 1 frame.jpg`), upload it and make it clean with `nano_banana_pro` (9:16, 4k, frame as `image_references`): `Edit Image 1: keep the photo exactly the same, pixel for pixel - same place, same people, same logos and signs, same light, same framing. Change ONLY: remove the caption text '<their text>' and the emojis floating over the picture, and fill that area with what is naturally behind it. Do not change anything else. No added text.` Then `python3 engine/tools.py cleantext ref.mp4 frame-clean.jpg hook-ref.mp4 <l> <t> <r> <b>` with the box(es) of their text (fractions 0–1; one box per text line, never over a face) and look at 3 frames: text gone, nothing smudged, faces untouched. Works when their camera stands still; if the camera moves a lot, leave the text in and write `remove the caption text completely` in the prompt. Never use blur.
3. Upload it, `generate_video` `kling4_0`, `mode: "video-edit"`, `video_references` = that clip, `image_references` = character photo (head + shoulders crop), room photo, mug front + spines. Prompt: `Edit the input video. Keep EXACTLY the same shot, framing, camera position, body movements and timing: <one line of what happens>. Change only: the person to the woman of Image 1 (...), the room to Image 2, and the mug to Images 3–4 reproduced one to one: <mug words from PRODUCT.md>. No text anywhere. UGC style, real iPhone video, soft natural light, true colours. Silent.`
3b. BEFORE writing the prompt, analyze the original at 10 fps (`ffmpeg -i hook-ref.mp4 -vf "fps=10,scale=110:-1,tile=10x4" sheet.jpg`, Read it) and write a timeline of EVERY action with its seconds and speed, then put that timeline in the prompt, e.g. `0.0–2.7 s: she holds the mug at face height and turns it slowly. 2.8 s: she tilts it; the cocoa pours out slowly, taking about 0.4 s. Every action at exactly the same speed and second as the input video, never faster, never rushed.` Kling tends to speed actions up — the timeline with seconds + `slowly, with real weight, same speed as the input` is what holds it.
4. Write the voice into this same prompt (see "Hook sound — cheapest first"): replace `Silent.` with `Sound: she says out loud, <tone>, exactly like in the input video: "<word 1>" at <s> s, "<word 2>" at <s> s ... <real sounds>; quiet room, no music.`
5. MOTION MUST BE IDENTICAL, never rushed: make a 10 fps strip of the original and of ours for the key moment and put them one above the other (`ffmpeg ... -vf "fps=10,scale=110:-1,tile=14x1"` for both, then `vstack`). The action must start on the same frame and run at the same speed. Off by more than 0.1 s → trim our clip to the original's cut second; action faster/different → generate again with `Keep the exact speed of the input video, not faster` and the exact second of the action in the prompt.
6. Check the end on a 10 fps sheet and trim before anything strange (e.g. a mug that suddenly changes shape).
Use a start frame + animate (below) only when the shot needs a new place or object that the reference doesn't have.

## Start frame = image
`generate_image_batch` with `model: "nano_banana_pro"`, `aspect_ratio: "9:16"`, `resolution: "4k"`, every media with role `"image_references"`, in this order: reference frame (composition), character photo (if a person is visible), then the mug refs (`mug_front`, `mug_spines`, and `mug_box` if a box appears).
Prompt pattern:
```
A new real candid photo with the SAME composition, framing and camera angle as the FIRST image: <where, what is around, people in the background>. THE WOMAN: exactly the woman of the SECOND image, same face one to one, <hair>, wearing <clothes>. <what she does / holds, with sizes>. THE MUG: reproduced one to one from the <THIRD/FOURTH> image(s): <short mug description from PRODUCT.md>; copy it, do not design it. <expression: natural, spontaneous, not posing>. Correct hands with five fingers. <then the quality blocks: prompts/blocks/look.txt + light.txt + no-text.txt, word for word>
```
Shot WITHOUT the mug visible (a closed box, a wrapped gift, a selfie before the reveal): same pattern, but drop the "THE MUG" sentence and attach NO mug refs; describe the object instead with its size and material. If the next shot reveals the mug, say what colour the wrapping is so it can never be mistaken for the mug.

CHECK every start frame before animating (Read the image): same face as the character photo, mug matches the refs (shape, colours, spine titles), hands have five fingers, no text, nothing weird. If something is wrong → generate again with the fix written in the prompt.

## Animate = video
`generate_video_batch` with `model: "kling4_0"`, `mode: "image-to-video"`, `resolution: "1080p"`, `aspect_ratio: "9:16"`, `duration: 3` (5 for longer actions), `declined_preset_id: "24bae836-2c4a-48e0-89b6-49fcc0b21612"`, medias: start frame job id with role `"start_image"` + the character photo with role `"image_references"` when a face is visible. Do NOT add white-background product photos here (Kling jumps to them at the end). The character photo can also make Kling jump to it in the last 0.3–1 s — trim it (see Trim). Objects held against clothes tend to melt into the clothes: write `the mug stays a separate object with its own shape and colour the whole time; it never merges with her clothes` and keep the action short (duration 3).
Prompt pattern:
```
One continuous real handheld phone video, starting exactly on the start image, no cuts, no zoom. <exact action, step by step, natural>. <what must stay the same: the mug and the place exactly as in the start image>. No flicker, correct hands with five fingers. <quality blocks: prompts/blocks/look.txt + light.txt + motion.txt + no-text.txt, word for word>. Sound: <real sound>.
```
Never ask for steam, dust or snow blowing in the wind (it makes a fake cloud).

## Hook sound — cheapest first
1. **Write the line into the hook's own Kling prompt** (instead of `Silent`): `Sound: <who> says "<exact line>" <with the reference timing>, <other real sounds>.` One generation, no extra cost. Keep `"audio": true` for that segment.
2. Only if that voice sounds wrong/robotic → make it in Seedance as below and mix it on.

## Hook sound in Seedance (fallback, like the original)
1. `transcribe` the reference — if it fails, upload only the hook (first 3–5 s) and use Higgsfield `video_analysis_create` / `video_analysis_status` — and write the exact line WITH its seconds.
2. Make it in Higgsfield with `generate_video`: `model: "seedance_2_5"`, `mode: "t2v"`, `duration: 4`, `resolution: "480p"`, `aspect_ratio: "9:16"`, `generate_audio: true`, NO images (a start image with arms/skin gets refused as `nsfw`). Prompt: a simple scene with no people that fits the hook + `Sound: a cheerful young woman off camera, <tone like the reference>, clearly says "<exact line>". Quiet room, no music. No text.` It can take 5–30 minutes; keep waiting with `jobs_wait`.
3. Fetch the mp4, keep only the sound: `ffmpeg -i seedance.mp4 -vn -ac 2 -ar 48000 output/<name>/voice.wav`. Put it on the clip with `python3 engine/tools.py voice-mix <hook.mp4> output/<name>/voice.wav <hook-voice.mp4> <delay>`, `"audio": true` in edit.json. Listen-check by loudness: the words must sit on the right moments.
No speech in the reference (music only) → no voice; the song from PRODUCT.md is enough.

## Trim (always)
Kling often ends the clip by jumping to one of the reference photos or fading to black. Run `python3 engine/tools.py safe-end <clip>` AND look at `sheet <clip> ... 4`; cut the clip before the jump. Also cut slow starts and anything unnatural. safe-end only finds hard cuts: always check the end on a 10 fps sheet yourself.

## Short hook (only a little of a clip is usable)
The hook should be 3–7 s, each shot 1.2–3.5 s. If a clip is only usable for ~1.2 s:
1. Try once more with the fix in the prompt (shorter action, "stays a separate object").
2. Still short → keep the good 1.2 s and make the NEXT shot longer (up to 3.5 s), or add one extra simple shot from the same start frame (a closer framing of the same moment), animated 3 s.
3. A 2.5–3 s hook that looks real is better than a 4 s hook with a glitch — never keep a melting frame to reach the length.

## Hook concepts to try (taken from the reference format — NOT yet made; mark one "made" here after it is approved)
| concept | shots (start frames) | text |
|---|---|---|
| Kitchen reveal | 1) woman in a bright kitchen, a family member in the background cooking 2) she turns to the camera holding the mug with the book spines facing the lens | `Grandma's kitchen\n<what is playing>` then `And her new favorite mug 😭` |
| Gift box opening | 1) at a table, a cardboard box is opened by her hands 2) the mug lifted out of the box, pink tissue paper around it | `<who> just got\nthe mug of her dreams 🥹` |
| Cocoa pour | 1) on a kitchen counter, hot cocoa poured from a pot into the mug (close-up) 2) she holds the full mug up to the camera | `Cocoa, but make it\nbooks 📚` |
| Cozy sofa | 1) on a sofa under a blanket, the mug held in both hands, a fireplace glow in the background 2) she smiles and lifts the mug | `Me when the mug\narrives 🥰` |
| Outdoor call | 1) a farm porch at sunrise, she walks up holding the mug 2) she sips, looks at the camera | `Morning on the porch\nwith my favorite mug ☕` |
