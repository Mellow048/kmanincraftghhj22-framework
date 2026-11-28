# Quick Reference — Directing Patterns (Read `MASTERPROMPT-01.md` + Reference Films First)

Do not copy-paste one template for every shot. Mix these building blocks so no two consecutive shots share the same framing or rhythm:

1. **Intimate Close-Up Push (`2.2–3.4m`)** — faces & emotional reactions fill 60–80% of 9:16 height:
   ```tsx
   ...cam.push({ on: faceOf(HERO), dist: 2.9, to: 2.3, yaw: 14, pitch: 2, fov: 38, ease: "outCubic" }),
   ```
2. **Word-Locked Acting + Pose Blend (`wordAt` + `blendTo` + `lookAt`)**:
   ```tsx
   const reactAt = wordAt("2.hiss", "hugs");
   const k = ease(ramp(t, reactAt - 0.1, reactAt + 0.25));
   <Hero position={[x, hop(t, reactAt, 0.35, 0.3), z]} animation="scared" blendTo="idle" blend={k} lookAt={OTHER} face={t > reactAt ? "fear" : "smile"} />
   ```
3. **Real A→B Locomotion (`moveBetween` / `walkSegment`)**:
   ```tsx
   const w = moveBetween(at(V, -3, 0, 2), at(V, 1, 0, 2), t, 0, 1.4);
   <Hero position={w.position} rotationY={w.rotationY} animation="walk" animDistance={w.animDistance} />
   ```
4. **Kinetic Micro-Motion (`handheld` is on by default at `0.01`)**:
   - Add `impacts: [{ at: popAt, amp: 0.06, dur: 0.3 }]` on bursts, landings, and slams.
   - Add `shake: 0.022` on chases, falls, and panic beats.
5. **Pose-Spam Budget**: Cap `cheer`, `wave`, and `point` to **≤3 each per film**.
