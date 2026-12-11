# Book Mug Studio

Finished vertical videos (Reels/TikTok, 1080x1920) for the book stack mug, made by Claude Code from an Instagram/TikTok link or an idea. The same mechanisms as the Robe Studio kit: one instruction file, four skills, a Higgsfield connection, and an engine that cuts, checks and edits the final video.

**Start here:** `START-HERE.md` (for the creator) and `CLAUDE.md` (Claude's instructions).

Folders:
- `products/book-mug/` — the mug: `PRODUCT.md` (description, references, B-roll prompt, edit order), `refs/` (mug photos), `music/` (licensed songs)
- `library/` — people (`characters/`) and rooms (`rooms/`) for new videos; `library/candidates/` is created by the find-sets skill
- `motion/` — the 6–7 s B-roll source clip (see `motion/README.md`)
- `engine/` — `tools.py` (download, sheet, cuts, hook audio, compare, crop, log, history…) and `montage.py` (final edit with text and music)
- `prompts/blocks/` — the quality blocks pasted word for word into every prompt
- `.claude/skills/` — `setup`, `new-video`, `check`, `find-sets`
- `HOOKS.md` — how to copy a hook and the concepts to try
- `output/` — finished videos (`output/*` is git-ignored except `.keep`; final files are force-added on delivery)

Not included from the robe kit: the robe products, the fixed clips, the robe music and the robe-specific edit recipes. Nothing from the example reference video is included either — copy hooks from references you have the rights to use.

## Before the first video
1. Fill in `products/book-mug/PRODUCT.md` (every `[FILL]`).
2. Add the mug photos to `products/book-mug/refs/` (`front.jpg`, `spines.jpg`, `side.jpg`, `box.jpg`, `detail.jpg`).
3. Add a 6–7 s motion clip at `motion/mug-motion.mp4`.
4. Add one licensed song to `products/book-mug/music/`.
5. Run `bash setup/check.sh`, then start a Claude Code session and say "set me up".
