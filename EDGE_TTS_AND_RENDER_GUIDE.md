# Edge-TTS, Audio Mix & GitHub Render Guide (Current + 7 New Shorts)

This repository includes the **Current Remastered Engine** (2D non-blooming pixel-art SVG `<Captions>`, deterministic zero-flick `<Camera>`, deterministic zero-cut-pop `<MinecraftAvatar>`, v10 Explainer HUD devices, Multi-Map Library, and audible BGM defaults) plus **7 brand-new registered Shorts** ready for free `edge-tts` voiceover, forced word alignment, audio mixing, and Remotion MP4 rendering.

---

## 1. The 7 New Shorts Included

| # | Topic | Slug | Free `edge-tts` Rate | Music Track (`sound.json`) |
|---|---|---|---|---|
| 1 | `in-this-town` (`short`) | `in-this-town-everyone-got-one-extra-life` | `--rate=+3%` | `Topics/InThisTown/InThisTownMusic.aac` (`gain: -12`) |
| 2 | `in-this-town` (`short`) | `in-this-town-nobody-eats-the-honey` | `--rate=+3%` | `Topics/InThisTown/InThisTownMusic.aac` (`gain: -12`) |
| 3 | `in-this-town` (`short`) | `in-this-town-nobody-is-allowed-to-be-first` | `--rate=+3%` | `Topics/InThisTown/InThisTownMusic.aac` (`gain: -12`) |
| 4 | `explainer` | `shrinkflation-explained-using-minecraft` | `--rate=+0%` | `Topics/Explainer/explainer_bgm_loop.wav` (`gain: -12`) |
| 5 | `explainer` | `rules-explained-using-minecraft` | `--rate=+0%` | `Topics/Explainer/explainer_bgm_loop.wav` (`gain: -12`) |
| 6 | `server-lore` | `the-player-who-kept-asking-where-his-house-was` | `--rate=-2%` | `up_happy.m4a` ↔ `up_sad.m4a` + silence (`gain: -11`) |
| 7 | `server-lore` | `the-player-who-never-sleeps` | `--rate=-2%` | `up_happy.m4a` ↔ `up_sad.m4a` + silence (`gain: -11`) |

> **NEVER use ElevenLabs.** Always use free `edge-tts` with `--voice en-US-GuyNeural` and `--gap 0.42`.

---

## 2. One-Shot Bash Pipeline (Run in GitHub Actions / Local Runner)

Run this from the repository root after `npm install` and ensuring Python has `edge-tts` (and Whisper/aligner if using `--require-alignment`):

```bash
set -e

# Restore topic music tracks if running from a code-only checkout
if [ -f scripts/restore-assets.sh ]; then bash scripts/restore-assets.sh || true; fi

# Helper function: TTS -> word-aligned timing.json -> mix.mp3 -> uncomment audio in film.tsx
build_audio() {
  SLUG="$1"
  RATE="$2"
  echo "=== Building free edge-tts + audio mix for $SLUG ($RATE) ==="
  python3 scripts/tts.py "$SLUG" --voice en-US-GuyNeural --rate="$RATE"
  python3 scripts/narration.py build "$SLUG" --require-alignment --gap 0.42
  python3 scripts/sound.py build "$SLUG"

  # Uncomment the audio line in src/videos/$SLUG/film.tsx
  python3 - "$SLUG" << 'PY'
import sys
from pathlib import Path
slug = sys.argv[1]
p = Path(f"src/videos/{slug}/film.tsx")
txt = p.read_text()
txt = txt.replace(f'// audio: {{ src: "audio/{slug}/mix.mp3" }},', f'audio: {{ src: "audio/{slug}/mix.mp3" }},')
p.write_text(txt)
PY
}

# 1. Build audio for all 3 InThisTown shorts (+3%)
build_audio in-this-town-everyone-got-one-extra-life "+3%"
build_audio in-this-town-nobody-eats-the-honey "+3%"
build_audio in-this-town-nobody-is-allowed-to-be-first "+3%"

# 2. Build audio for both Explainer shorts (+0%)
build_audio shrinkflation-explained-using-minecraft "+0%"
build_audio rules-explained-using-minecraft "+0%"

# 3. Build audio for both ServerLore shorts (-2%)
build_audio the-player-who-kept-asking-where-his-house-was "-2%"
build_audio the-player-who-never-sleeps "-2%"

# 4. Typecheck & contract check all films
npm run typecheck
npm run check

# 5. Render all 7 final 1080x1920@30 MP4s to out/
for SLUG in \
  in-this-town-everyone-got-one-extra-life \
  in-this-town-nobody-eats-the-honey \
  in-this-town-nobody-is-allowed-to-be-first \
  shrinkflation-explained-using-minecraft \
  rules-explained-using-minecraft \
  the-player-who-kept-asking-where-his-house-was \
  the-player-who-never-sleeps; do
  echo "=== Rendering $SLUG ==="
  npx remotion render src/index.ts "$SLUG" "out/${SLUG}.mp4"
done
```

---

## 3. Notes for the Rendering Agent
- Every `film.tsx` currently has `// audio: { src: "audio/<slug>/mix.mp3" },` commented out so `npm run check` passes cleanly before TTS clips are generated; the snippet above automatically uncomments it right after `sound.py build` writes `public/audio/<slug>/mix.mp3`.
- All 7 films are already registered in `src/registry.ts` and pass `node scripts/check-films.mjs` with zero contract failures.
- If `narration.py build --require-alignment` is unavailable in a lightweight runner without Whisper, omit `--require-alignment` (it will fall back to edge-tts native word timestamps).
