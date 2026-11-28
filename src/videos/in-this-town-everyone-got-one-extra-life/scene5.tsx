import {
  Leo,
  MrVex,
  PLACE,
  Player,
  TotemOfUndying,
  WaterBucket,
  WaterSplashPool,
  at,
  cam,
  ease,
  hop,
  mixAngle,
  ramp,
  storyScene,
  timing,
  wordAt,
} from "./kit";

const C = PLACE.canyon;
const SAFE_XS = [-4.2, -2.8, -1.4, 0, 1.4, 2.8, 4.2];

export const scene5 = storyScene(timing, {
  id: "scene5",
  title: "MLG Water Bucket Clutch & Vex Karma",
  shots: [
    {
      cue: "6.dive",
      ...cam.track({
        from: at(C, -2.0, 19.6, -6.5),
        to: at(C, 0, 11.8, -1.8),
        sideDist: 5.8,
        lead: 0.9,
        height: 1.0,
        fov: 46,
      }),
      zone: "canyon",
      look: "overworld-golden",
      note: "Leo launches cleanly off the ridge past the falling kids, diving steeply while gripping his iron Water Bucket.",
      stage: (t) => {
        const f = ease(ramp(t, 0, 1.35));
        return (
          <>
            <Leo
              position={at(C, -2.0 * (1 - f), 19.6 - f * 7.8, -6.5 + f * 4.7)}
              rotationY={0}
              animation="fall"
              blendTo="reach"
              blend={0.65}
              face="brave"
              lookAt={at(C, 0, 0, 0)}
              time={t}
            >
              <WaterBucket position={[0, -0.04, 0.28]} scale={1.12} />
            </Leo>
            {[-2.4, 2.4].map((kx, i) => (
              <Player
                key={i}
                who={[1, 3, 4, 5, 6][i % 5]}
                scale={0.82}
                position={at(C, kx, 16.5 - f * 4.0, -3.5 + f * 1.2)}
                rotationY={0}
                animation="fall"
                face="fear"
                time={t}
              />
            ))}
          </>
        );
      },
    },
    {
      cue: "6.fall",
      ...cam.track({
        from: at(C, 0, 11.5, -1.5),
        to: at(C, 0, 4.5, -0.3),
        sideDist: 5.4,
        lead: 0.7,
        height: 0.5,
        fov: 46,
      }),
      zone: "canyon",
      look: "overworld-golden",
      note: "High-speed vertical plunge tracking Leo aiming his Water Bucket straight down as canyon stone rushes up.",
      stage: (t) => {
        const f = ramp(t, 0, 1.35);
        return (
          <Leo
            position={at(C, 0, 11.5 - f * 7.0, -1.5 + f * 1.2)}
            rotationY={0}
            animation="fall"
            blendTo="point"
            blend={0.6}
            lookAt={at(C, 0, 0, 0)}
            face="brave"
            time={t}
          >
            <WaterBucket position={[0, -0.06, 0.28]} scale={1.15} />
          </Leo>
        );
      },
    },
    {
      cue: "6.blocks",
      ...cam.push({ on: at(C, 0, 2.3, 0), dist: 6.2, to: 4.8, yaw: -14, pitch: -14, fov: 44 }),
      zone: "canyon",
      look: "overworld-golden",
      hud: {
        counter: { label: "HEIGHT", from: 25, to: 1, suffix: " BLOCKS", startAt: 0.05, dur: 1.25, color: "#ff4f42" },
      },
      note: "Low-angle push-in as Leo plummets from 25 -> 1 blocks and thrusts his Water Bucket downward.",
      stage: (t) => {
        const f = ramp(t, 0, 1.25);
        return (
          <Leo
            position={at(C, 0, 4.8 - f * 4.2, 0)}
            rotationY={0}
            animation="reach"
            blendTo="fall"
            blend={f}
            lookAt={at(C, 0, 0, 0)}
            face="brave"
            time={t}
          >
            <WaterBucket position={[0, -0.1, 0.28]} scale={1.18} />
          </Leo>
        );
      },
    },
    {
      cue: "6.splash",
      ...cam.sweep({ on: at(C, 0, 0.9, 0), dist: 6.6, distTo: 5.4, fromYaw: -24, toYaw: 22, pitch: 14, fov: 46 , ease: "inOutSine"}),
      zone: "canyon",
      look: "overworld-golden",
      impacts: [{ at: 0.14, amp: 0.08, dur: 0.35 }],
      hud: { banner: { text: "MLG CLUTCH!", color: "#38b6ff" } },
      note: "Impact frame: Leo slams the Water Bucket into stone, a massive blue pool bursts wide, and he springs up cheering.",
      stage: (t) => {
        const slamAt = wordAt("6.splash", "slammed");
        const p = ramp(t, Math.max(0.05, slamAt - 0.05), slamAt + 1.15);
        const standK = ease(ramp(t, slamAt + 0.15, slamAt + 0.55));
        return (
          <>
            <WaterSplashPool position={at(C, 0, 0, 0)} progress={p} maxRadius={6.8} />
            <Leo
              position={at(C, 0, 0.06 + hop(t, slamAt + 0.1, 0.55, 0.42), 0)}
              rotationY={0}
              animation="cheer"
              blendTo="crouch"
              blend={standK}
              face="grin"
              time={t}
            >
              <WaterBucket position={[0, -0.04, 0.24]} scale={1.08} />
            </Leo>
          </>
        );
      },
    },
    {
      cue: "6.pool",
      ...cam.streetOverview({
        from: at(C, 0, 0, 11.8),
        to: at(C, 0, 0, 7.0),
        on: at(C, 0, 0.8, 0),
        height: 5.5,
        fov: 46,
      }),
      zone: "canyon",
      look: "overworld-golden",
      note: "Wide crane over the expanding blue water pool as all the falling kids splash down safely and rebound cheering.",
      stage: (t) => {
        const f = ease(ramp(t, 0, 1.15));
        return (
          <>
            <WaterSplashPool position={at(C, 0, 0, 0)} progress={1} maxRadius={7.0} />
            <Leo position={at(C, 0, 0.06 + hop(t, 0.4, 0.35, 0.32), 1.8)} rotationY={0} animation="cheer" face="grin" time={t} />
            {SAFE_XS.map((kx, i) => {
              const drop = Math.max(0.08, (1 - f) * (4.8 + (i % 3) * 1.1));
              return (
                <Player
                  key={i}
                  who={[1, 3, 4, 5, 6][i % 5]}
                  scale={0.82}
                  position={at(C, kx, drop + hop(t, 1.05 + (i % 3) * 0.08, 0.3, 0.3), -1.4 + (i % 2) * 1.4)}
                  rotationY={0}
                  animation={drop > 0.25 ? "fall" : "cheer"}
                  blendTo="fall"
                  blend={drop > 0.25 ? 1 : ease(ramp(t, 1.0, 1.3))}
                  face={drop > 0.25 ? "surprised" : "grin"}
                  time={t + i * 0.1}
                />
              );
            })}
          </>
        );
      },
    },
    {
      cue: "6.safe",
      ...cam.twoShot({ a: at(C, -1.6, 0, 0.4), b: at(C, 1.6, 0, 0.4), dist: 6.2, to: 5.1, height: 1.5, fov: 44 }),
      zone: "canyon",
      look: "overworld-golden",
      note: "Kids wade toward Leo cheering and looking at him in relief inside the sparkling blue pool.",
      stage: (t) => {
        const s = ease(ramp(t, 0, 1.1));
        return (
          <>
            <WaterSplashPool position={at(C, 0, 0, 0)} progress={1} maxRadius={7.0} />
            <Leo
              position={at(C, 0, 0.08 + hop(t, 0.35, 0.32, 0.34), 0.6)}
              rotationY={0}
              animation="laugh"
              lookAt={at(C, 0, 1.3, 5.0)}
              face="grin"
              time={t}
            >
              <WaterBucket position={[0, -0.04, 0.24]} scale={1.05} />
            </Leo>
            {[-2.6, -1.3, 1.3, 2.6].map((kx, i) => (
              <Player
                key={i}
                who={[1, 3, 4, 5, 6][i % 5]}
                scale={0.82}
                position={at(C, kx * (1 - s * 0.22), 0.08 + hop(t, 0.5 + i * 0.12, 0.28, 0.3), -0.7 + (i % 2) * 0.8 + s * 0.35)}
                rotationY={kx < 0 ? 0.55 : -0.55}
                animation={s < 0.7 ? "walk" : "cheer"}
                blendTo="walk"
                blend={s < 0.7 ? 1 : ease(ramp(t, 0.75, 1.1))}
                animDistance={s * 0.9}
                lookAt={at(C, 0, 1.2, 0.6)}
                face="grin"
                time={t + i * 0.15}
              />
            ))}
          </>
        );
      },
    },
    {
      cue: "6.sticks",
      ...cam.sweep({ on: at(C, 0, 0.3, 2.2), dist: 4.8, distTo: 3.9, fromYaw: 22, toYaw: -20, pitch: 13, fov: 42 , ease: "linear"}),
      zone: "canyon",
      look: "overworld-golden",
      note: "Close sweep across carved oak fake Totems bobbing and spinning on the blue water surface.",
      stage: (t) => (
        <>
          <WaterSplashPool position={at(C, 0, 0, 0)} progress={1} maxRadius={7.0} />
          {[-2.0, -0.9, 0.2, 1.3, 2.4].map((sx, i) => (
            <TotemOfUndying
              key={i}
              position={at(C, sx, 0.14 + Math.sin(t * 4.5 + i) * 0.05, 2.0 + (i % 2) * 0.7)}
              rotationY={i * 0.9 + t * 0.85}
              scale={1.05}
              mode="wood"
            />
          ))}
        </>
      ),
    },
    {
      cue: "6.karma",
      ...cam.front({ actor: at(C, 8.0, 20.0, -6.8), dist: 3.4, to: 2.75, fov: 42, screenOffset: [0, 0.06] , ease: "inOutSine"}),
      zone: "canyon",
      look: "overworld-golden",
      hud: { chat: [{ sender: "Mr. Vex", text: "Mine is real!!", color: "#d580ff" }] },
      note: "Up on the cliff edge, Mr. Vex boasts 'mine's real!' and leaps confidently off the ledge.",
      stage: (t) => {
        const realAt = wordAt("6.karma", "real");
        const leap = ease(ramp(t, Math.max(0.5, realAt), realAt + 0.75));
        const arcY = 20.0 + Math.sin(leap * Math.PI) * 0.9 - leap * leap * 4.6;
        return (
          <MrVex
            position={at(C, 8.0, arcY, -7.2 + leap * 3.8)}
            rotationY={0}
            animation={leap > 0.25 ? "fall" : "cheer"}
            blendTo="cheer"
            blend={Math.min(1, leap * 2.2)}
            face={leap > 0.5 ? "surprised" : "smug"}
            time={t}
          >
            <TotemOfUndying position={[0, 0.04, 0.24]} scale={1.0} mode="gold" />
          </MrVex>
        );
      },
    },
    {
      cue: "6.pig",
      ...cam.sweep({ on: at(C, 8.0, 1.75, 2.5), dist: 6.8, distTo: 5.8, fromYaw: -22, toYaw: 18, pitch: 12, fov: 44 , ease: "outCubic"}),
      zone: "canyon",
      look: "overworld-golden",
      impacts: [{ at: 0.58, amp: 0.08, dur: 0.35 }],
      note: "Mr. Vex plummets flailing upright and slams face-first into the muddy pig pen.",
      stage: (t) => {
        const fall = ease(ramp(t, 0, 0.58));
        const splatK = ease(ramp(t, 0.55, 0.78));
        return (
          <MrVex
            position={at(C, 8.0, 8.2 * (1 - fall) + 0.08, 2.5)}
            rotationY={mixAngle(0, 0.25, splatK)}
            animation={fall >= 0.92 ? "lie" : "fall"}
            blendTo="fall"
            blend={fall >= 0.92 ? splatK : 1}
            face="ouch"
            time={t}
          />
        );
      },
    },
    {
      cue: "6.bin",
      ...cam.front({ actor: at(C, 8.0, 0, 2.5), height: 0.75, dist: 2.8, to: 2.25, fov: 42, screenOffset: [0, 0.08] , ease: "linear"}),
      zone: "canyon",
      look: "overworld-golden",
      note: "Push-in on Mr. Vex sprawled flat in the mud beside a plain wooden Totem from his own fifty-emerald bin.",
      stage: (t) => (
        <>
          <MrVex position={at(C, 8.0, 0.08, 2.5)} rotationY={0.25} animation="lie" face="dizzy" time={t} />
          <TotemOfUndying position={at(C, 7.15, 0.16, 3.25)} rotationY={0.7 + Math.sin(t * 2) * 0.08} scale={1.15} mode="wood" />
        </>
      ),
    },
  ],
});
