# Motion clip (not added yet)

Put the B-roll source clip here as `mug-motion.mp4`:

- 6–7 seconds, 9:16 (1080x1920 or 720x1280), phone-style, with sound off is fine
- one person at home: holds the mug up to the camera (reveal), sips or pours from it (use), sets it down and smiles at the camera (call to action)
- no text, no logos, no music, no celebrity
- film it yourself, or use a clip you have the rights to

Then run `python3 engine/tools.py cuts motion/mug-motion.mp4` and write the three cut times into `products/book-mug/PRODUCT.md`.

The skill `setup` uploads it to Higgsfield once (key `motion` in `state/media.json`).
