---
name: setup
description: First run / "start" — checks the computer tools, the Higgsfield connection and credits, and uploads all mug reference files and the motion clip to Higgsfield once (IDs saved in state/media.json). Run when the creator types start or set me up, or before the first video.
---
1. Run `bash setup/check.sh`. If something is missing, install it yourself:
   - macOS: `brew install ffmpeg yt-dlp` (if `brew` is missing, install Homebrew with the official one-line command from brew.sh, then retry), `python3 -m pip install --user pillow numpy faster-whisper`.
   - Windows: `winget install Gyan.FFmpeg` and `winget install yt-dlp.yt-dlp`, `py -m pip install pillow numpy faster-whisper`. On Windows use `py` where the docs say `python3`.
   - Linux: `sudo apt-get install -y ffmpeg python3-pip && pip install --user yt-dlp pillow numpy faster-whisper`.
   Run the check again until everything says OK.
2. Higgsfield: call `balance`. If the Higgsfield tools are missing or fail, tell the creator: "Type /mcp, choose higgsfield, press Enter and log in to your Higgsfield account in the browser that opens, then type start again." Stop until it works.
3. Read `state/media.json` (create `{}` if missing). For every file below that has no id yet, upload it (see "Uploading a local file" in CLAUDE.md) and save the id under the key shown:
   - `motion` ← `motion/mug-motion.mp4` (video; if the file is missing, ask the creator for a 6–7 s phone clip of someone holding up a mug and sipping from it)
   - `mug_front`, `mug_spines`, `mug_side`, `mug_box`, `mug_detail` ← `products/book-mug/refs/front.jpg`, `spines.jpg`, `side.jpg`, `box.jpg`, `detail.jpg` (if any file is missing, ask the creator for that photo of the mug)
   Upload ONE file per `media_upload` call (exactly as in CLAUDE.md), PUT it with curl (must print 200), then confirm: one `media_confirm` with `type: "video"` for the motion clip and one with `type: "image"` for all the image ids. Save state/media.json after every file so nothing is uploaded twice if something stops.
   Also fill in `products/book-mug/PRODUCT.md` wherever a `[FILL]` item can be read from the photos (colour, spine titles, handle, box); ask the creator only for what the photos cannot show.
4. Tell the creator in 3 lines: everything is ready, that from now on they just talk to you: paste a reel link, or tell you an idea of their own, and that their own hook ideas are where they make the difference.
