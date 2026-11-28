import {
  Block,
  Leo,
  MrVex,
  PLACE,
  Player,
  TotemOfUndying,
  WaterBucket,
  at,
  cam,
  ease,
  hop,
  mixAngle,
  moveBetween,
  ramp,
  storyScene,
  timing,
  wordAt,
} from "./kit";

const C = PLACE.canyon;
const KID_XS = [-6.5, -5.2, -3.9, -2.6, -1.3, 0, 1.3, 2.6, 3.9, 5.2, 6.5];

export const scene4 = storyScene(timing, {
  id: "scene4",
  title: "Annual 40-Block Cliff Jump",
  shots: [
    {
      cue: "5.annual",
      ...cam.streetOverview({
        from: at(C, 0, 22.0, 9.5),
        to: at(C, 0, 21.5, 2.8),
        on: at(C, 0, 20.8, -7.2),
        height: 4.5,
        fov: 46,
      }),
      zone: "canyon",
      look: "overworld-golden",
      note: "Sweeping golden-hour crane under the high CLIFF JUMP arch (zero face obstruction) as kids jog up to the ridge edge.",
      stage: (t) => {
        const s = ease(ramp(t, 0, 1.25));
        return (
          <>
            {KID_XS.map((kx, i) => (
              <Player
                key={i}
                who={[1, 3, 4, 5, 6][i % 5]}
                scale={0.82}
                position={at(C, kx, 20.0 + hop(t, 0.25 + (i % 4) * 0.14, 0.28, 0.3), -9.4 + s * 2.4)}
                rotationY={0}
                animation={s < 0.85 ? "walk" : "cheer"}
                blendTo="walk"
                blend={s < 0.85 ? 1 : ease(ramp(t, 1.0, 1.35))}
                animDistance={s * 2.4}
                face="grin"
                time={t + i * 0.14}
              >
                <TotemOfUndying position={[0, 0.04, 0.24]} scale={0.92} mode="gold" />
              </Player>
            ))}
          </>
        );
      },
    },
    {
      cue: "5.line",
      ...cam.truck({
        on: at(C, -3.2, 21.1, -7.0),
        by: [6.4, 0, 0],
        dist: 5.8,
        yaw: 0,
        pitch: 7,
        fov: 44,
      }),
      zone: "canyon",
      look: "overworld-golden",
      note: "Lateral truck along the row of kids bouncing and waving shiny fake Totems with clear unobstructed faces.",
      stage: (t) => {
        const waveAt = wordAt("5.line", "waving");
        return (
          <>
            {KID_XS.map((kx, i) => (
              <Player
                key={i}
                who={[1, 3, 4, 5, 6][i % 5]}
                scale={0.82}
                position={at(C, kx, 20.0 + hop(t, waveAt + (i % 5) * 0.08, 0.34, 0.32), -7.0)}
                rotationY={Math.sin(t * 2 + i) * 0.18}
                animation="wave"
                blendTo="cheer"
                blend={ease(ramp(t, 0.2, 0.9))}
                lookAt={at(C, kx, 21.2, -1.0)}
                face="grin"
                time={t + i * 0.16}
              >
                <TotemOfUndying position={[0, 0.05, 0.24]} scale={0.95} mode="gold" />
              </Player>
            ))}
          </>
        );
      },
    },
    {
      cue: "5.count",
      ...cam.push({ on: at(C, 0, 20.9, -7.0), dist: 8.2, to: 6.4, yaw: -14, pitch: -8, fov: 44 }),
      zone: "canyon",
      look: "overworld-golden",
      hud: {
        counter: { label: "COUNTDOWN", from: 3, to: 1, startAt: 0.15, dur: 1.4, color: "#ff4f42" },
      },
      note: "Push-in countdown 3... 2... 1... as kids crouch and spring on 'one!'.",
      stage: (t) => {
        const oneAt = wordAt("5.count", "one");
        const crouchK = ease(ramp(t, Math.max(0.2, oneAt - 0.4), oneAt));
        return (
          <>
            {KID_XS.slice(2, 9).map((kx, i) => (
              <Player
                key={i}
                who={[1, 3, 4, 5, 6][i % 5]}
                scale={0.82}
                position={at(C, kx, 20.0 + hop(t, oneAt, 0.45, 0.32), -7.0)}
                rotationY={0}
                animation={t > oneAt ? "cheer" : "crouch"}
                blendTo="cheer"
                blend={t > oneAt ? 1 : crouchK}
                face="grin"
                time={t + i * 0.12}
              >
                <TotemOfUndying position={[0, 0.05, 0.24]} scale={0.95} mode="gold" />
              </Player>
            ))}
          </>
        );
      },
    },
    {
      cue: "5.yell",
      ...cam.track({
        from: at(C, -11.8, 20.0, -8.8),
        to: at(C, -5.2, 20.0, -7.6),
        sideDist: 5.4,
        lead: 1.1,
        height: 1.8,
        fov: 44,
      }),
      zone: "canyon",
      look: "overworld-golden",
      hud: { banner: { text: "THEY'RE WOOD!", color: "#ff4f42" } },
      shake: 0.022,
      note: "Leo sprints onto the ridge waving his bucket and yelling on 'wood!' while nearby kids turn to look.",
      stage: (t) => {
        const woodAt = wordAt("5.yell", "wood");
        const w = moveBetween(at(C, -11.8, 20.0, -8.8), at(C, -5.2, 20.0, -7.6), t, 0, Math.max(0.7, woodAt));
        return (
          <>
            <Leo
              position={[w.position[0], w.position[1] + hop(t, woodAt, 0.32, 0.28), w.position[2]]}
              rotationY={w.rotationY}
              animation={w.moving ? "run" : "point"}
              blendTo="run"
              blend={w.moving ? 1 : ease(ramp(t, woodAt - 0.1, woodAt + 0.15))}
              animDistance={w.animDistance}
              lookAt={at(C, 0, 21.0, -7.0)}
              face="surprised"
              time={t}
            >
              <WaterBucket position={[0, -0.04, 0.24]} scale={1.0} />
            </Leo>
            <Player
              who={1}
              scale={0.82}
              position={at(C, -3.5, 20.0, -7.2)}
              rotationY={mixAngle(0, -1.2, ease(ramp(t, woodAt - 0.15, woodAt + 0.25)))}
              animation="idle"
              lookAt={w.position}
              face="surprised"
              time={t}
            />
          </>
        );
      },
    },
    {
      cue: "5.vex",
      ...cam.front({ actor: at(C, 8.0, 20.0, -7.4), dist: 2.8, to: 2.25, fov: 42, screenOffset: [0, 0.06] , ease: "inOutCubic"}),
      zone: "canyon",
      look: "overworld-golden",
      hud: { chat: [{ sender: "Mr. Vex", text: "Hahaha! Jump anyway!", color: "#d580ff" }] },
      note: "Push-in on Mr. Vex laughing and gesturing forward right on 'jump anyway!'.",
      stage: (t) => {
        const jumpAt = wordAt("5.vex", "jump");
        const gestureK = ease(ramp(t, Math.max(0.2, jumpAt - 0.15), jumpAt + 0.2));
        return (
          <MrVex
            position={at(C, 8.0, 20.0 + hop(t, jumpAt, 0.26, 0.3), -7.4)}
            rotationY={mixAngle(-0.2, -0.55, gestureK)}
            animation="point"
            blendTo="laugh"
            blend={gestureK}
            lookAt={at(C, 0, 21.0, -7.0)}
            face="smug"
            time={t}
          />
        );
      },
    },
    {
      cue: "5.leap",
      ...cam.sweep({ on: at(C, 0, 18.2, -4.2), dist: 11.2, distTo: 9.4, fromYaw: -22, toYaw: 22, pitch: 11, fov: 46 , ease: "inOutCubic"}),
      zone: "canyon",
      look: "overworld-golden",
      shake: 0.022,
      note: "All thirty kids spring off the 40-block cliff ledge in a sweeping parabolic leap as wood chips start peeling.",
      stage: (t) => {
        const f = ease(ramp(t, 0, 1.45));
        return (
          <>
            {KID_XS.map((kx, i) => {
              const arcY = 20.0 + Math.sin(f * Math.PI) * 0.95 - f * f * 6.8 - (i % 3) * 0.35;
              return (
                <Player
                  key={i}
                  who={[1, 3, 4, 5, 6][i % 5]}
                  scale={0.82}
                  position={at(C, kx, arcY, -7.0 + f * 4.4)}
                  rotationY={0}
                  animation="fall"
                  blendTo="cheer"
                  blend={Math.min(1, f * 1.5)}
                  face={f > 0.55 ? "surprised" : "grin"}
                  time={t + i * 0.1}
                >
                  <TotemOfUndying position={[0, 0.04, 0.24]} scale={0.95} mode="peeling" />
                </Player>
              );
            })}
          </>
        );
      },
    },
    {
      cue: "5.peel",
      ...cam.track({
        from: at(C, 0, 14.2, -3.2),
        to: at(C, 0, 9.4, -1.8),
        sideDist: 5.6,
        lead: 0.6,
        height: 0.6,
        fov: 42,
      }),
      zone: "canyon",
      look: "overworld-golden",
      note: "Mid-air close tracking: upright flailing kids stare in terror as gold paint flakes whip upward off the oak Totems.",
      stage: (t) => {
        const f = ramp(t, 0, 1.5);
        const y = 14.2 - f * 4.8;
        return (
          <>
            {[-2.2, 0, 2.2].map((kx, i) => (
              <Player
                key={i}
                who={[1, 3, 4, 5, 6][i % 5]}
                scale={0.82}
                position={at(C, kx, y + i * 0.35, -3.2 + f * 1.4)}
                rotationY={Math.sin(t * 4 + i) * 0.25}
                animation="fall"
                blendTo="panic"
                blend={0.5}
                face="fear"
                time={t + i * 0.12}
              >
                <TotemOfUndying position={[0, 0.04, 0.24]} scale={1.0} mode="wood" />
              </Player>
            ))}
            {[-1.8, -0.9, 0, 0.9, 1.8].map((fx, i) => (
              <Block
                key={i}
                position={at(C, fx + Math.sin(t * 5 + i) * 0.25, y + 1.1 + f * 2.8 + (i % 2) * 0.45, -2.7)}
                rotation={[t * 4 + i, t * 3, i]}
                size={[0.18, 0.1, 0.06]}
                color={i % 2 === 0 ? "#f4c834" : "#8b6036"}
                castShadow={false}
              />
            ))}
          </>
        );
      },
    },
    {
      cue: "5.nothing",
      ...cam.push({ on: at(C, 0, 9.2, -1.6), dist: 7.8, to: 6.2, yaw: 18, pitch: -16, fov: 44 }),
      zone: "canyon",
      look: "overworld-golden",
      note: "Low-angle push-in looking up at the falling kids clutching useless wooden sticks — zero golden sparks in the sky.",
      stage: (t) => {
        const f = ramp(t, 0, 1.4);
        return (
          <>
            {[-3.2, -1.6, 0, 1.6, 3.2].map((kx, i) => (
              <Player
                key={i}
                who={[1, 3, 4, 5, 6][i % 5]}
                scale={0.82}
                position={at(C, kx, 10.6 - f * 3.6 - (i % 2) * 0.5, -1.6)}
                rotationY={Math.sin(t * 3 + i) * 0.2}
                animation="fall"
                face="fear"
                time={t + i * 0.1}
              >
                <TotemOfUndying position={[0, 0, 0.24]} scale={0.92} mode="wood" />
              </Player>
            ))}
          </>
        );
      },
    },
  ],
});
