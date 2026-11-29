import {
  Dad,
  GlassJarWing,
  Leo,
  PLACE,
  Player,
  SubscribeSign,
  TotemBurst,
  Vox,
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

const H = PLACE.home;
const S = PLACE.shop;
const V = PLACE.village;

export const scene6 = storyScene(timing, {
  id: "scene6",
  title: "Dad's Secret & Water Bucket Town",
  shots: [
    {
      cue: "7.sunset",
      ...cam.twoShot({ a: at(H, -1.15, 0, 1.95), b: at(H, 1.85, 0, 0.85), dist: 3.2, to: 2.7, height: 1.5, fov: 42 }),
      zone: "home",
      look: "overworld-sunset",
      note: "Quiet golden sunset inside home as Dad walks from the shelf carrying the glass jar and sets it on the table in front of Leo.",
      stage: (t) => {
        const jarAt = wordAt("7.sunset", "jar");
        const w = moveBetween(at(H, -1.0, 0, -1.5), at(H, -1.15, 0, 1.95), t, 0, Math.max(0.65, jarAt));
        const setK = ease(ramp(t, jarAt - 0.1, jarAt + 0.3));
        return (
          <>
            <Dad
              position={w.position}
              rotationY={mixAngle(w.rotationY, 1.15, setK)}
              animation={w.moving ? "walk" : "reach"}
              blendTo="hold"
              blend={w.moving ? 1 : setK}
              animDistance={w.animDistance}
              lookAt={at(H, 2.0, 1.15, 0.85)}
              face="smile"
              time={t}
            />
            <Leo
              position={at(H, 1.85, 0, 0.85)}
              rotationY={-1.15}
              animation="idle"
              lookAt={at(H, -1.0, 1.0, 0.8)}
              face="uneasy"
              time={t}
            />
            <GlassJarWing
              scale={0.85}
              position={
                t < jarAt
                  ? [w.position[0] + 0.42, 0.98, w.position[2] + 0.3]
                  : at(H, 0.1, 0.98, 0.6)
              }
            />
          </>
        );
      },
    },
    {
      cue: "7.band",
      ...cam.front({ actor: at(H, -1.15, 0, 1.95), dist: 3.4, to: 2.75, fov: 38, screenOffset: [0, 0.06] , ease: "outCubic"}),
      zone: "home",
      look: "overworld-sunset",
      note: "Emotional push-in as Dad slowly raises his bandaged left hand and turns warmly toward Leo.",
      stage: (t) => {
        const handAt = wordAt("7.band", "hand");
        const liftK = ease(ramp(t, Math.max(0.15, handAt - 0.25), handAt + 0.25));
        return (
          <Dad
            position={at(H, -1.15, 0, 1.95)}
            rotationY={mixAngle(0.05, 0.42, liftK)}
            animation="reach"
            blendTo="idle"
            blend={liftK}
            lookAt={at(H, 1.9, 1.2, 1.9)}
            face="smile"
            time={t}
          />
        );
      },
    },
    {
      cue: "7.two",
      ...cam.twoShot({ a: at(H, -1.15, 0, 1.95), b: at(H, 1.85, 0, 0.85), dist: 3.2, to: 2.7, height: 1.4, fov: 42 }),
      zone: "home",
      look: "overworld-sunset",
      note: "Dad speaks gently while Leo gasps and hops back on 'zero', eyes wide.",
      stage: (t) => {
        const zeroAt = wordAt("7.two", "zero");
        const gaspK = ease(ramp(t, Math.max(0.2, zeroAt - 0.1), zeroAt + 0.25));
        return (
          <>
            <Dad
              position={at(H, -1.15, 0, 1.95)}
              rotationY={1.2}
              animation="talk"
              lookAt={at(H, 2.0, 1.15, 0.85)}
              face="smile"
              time={t}
            />
            <Leo
              position={at(H, 1.85 + gaspK * 0.25, hop(t, zeroAt, 0.22, 0.26), 0.85)}
              rotationY={-1.2}
              animation="scared"
              blendTo="idle"
              blend={gaspK}
              lookAt={at(H, -1.55, 1.55, 0.85)}
              face={t > zeroAt ? "wow" : "uneasy"}
              time={t}
            />
            <GlassJarWing position={at(H, 0.1, 0.92, 0.6)} />
          </>
        );
      },
    },
    {
      cue: "7.slip",
      ...cam.sweep({ on: at(H, 0, 1.05, 2.1), dist: 4.7, distTo: 3.9, fromYaw: -18, toYaw: 18, pitch: 11, fov: 42 , ease: "inOutCubic"}),
      zone: "home",
      look: "overworld-sunset",
      hud: { filter: "sepia", banner: { text: "AGE 2", color: "#ffdd57" } },
      note: "Sepia flashback: tiny 2-year-old Leo slips forward and Dad lunges in to catch him tight.",
      stage: (t) => {
        const slipAt = wordAt("7.slip", "slipped");
        const catchK = ease(ramp(t, Math.max(0.15, slipAt), slipAt + 0.55));
        return (
          <>
            <Dad
              position={at(H, -1.45 + catchK * 0.7, 0, 2.1)}
              rotationY={0.85}
              animation="hug"
              blendTo="reach"
              blend={catchK}
              lookAt={at(H, 0.5, 0.6, 2.1)}
              face="surprised"
              time={t}
            />
            <Leo
              scale={0.55}
              position={at(H, 0.85 - catchK * 0.3, hop(t, slipAt, 0.35, 0.35), 2.1)}
              rotationY={-0.85}
              animation={catchK < 0.6 ? "fall" : "hug"}
              blendTo="fall"
              blend={catchK}
              face="sad"
              time={t}
            />
          </>
        );
      },
    },
    {
      cue: "7.held",
      ...cam.front({ actor: at(H, 0, 0, 2.1), dist: 4.4, to: 3.6, fov: 40, screenOffset: [0, 0.06] , ease: "inOutCubic"}),
      zone: "home",
      look: "overworld-sunset",
      note: "Golden Totem sparks bloom around Dad's hand right on 'popped' as Dad and Leo embrace.",
      stage: (t) => {
        const popAt = wordAt("7.held", "popped");
        const p = ramp(t, Math.max(0.1, popAt - 0.1), popAt + 1.0);
        const hugK = ease(ramp(t, 0.1, 0.6));
        return (
          <>
            <Dad
              position={at(H, -1.15 + hugK * 0.18, 0, 2.1)}
              rotationY={1.05}
              animation="hug"
              blendTo="idle"
              blend={hugK}
              lookAt={at(H, 0.5, 1.1, 2.1)}
              face="smile"
              time={t}
            />
            <Leo
              position={at(H, 1.05 - hugK * 0.18, 0, 2.1)}
              rotationY={-1.05}
              animation="hug"
              blendTo="idle"
              blend={hugK}
              lookAt={at(H, -0.5, 1.5, 2.1)}
              face="smile"
              time={t}
            />
            <TotemBurst position={at(H, -0.1, 1.05, 2.2)} progress={p} />
          </>
        );
      },
    },
    {
      cue: "7.board",
      ...cam.sweep({ on: at(S, 0, 1.5, -1.6), dist: 6.4, distTo: 5.2, fromYaw: -20, toYaw: 20, pitch: 3, fov: 44 , ease: "inOutSine"}),
      zone: "shop",
      look: "overworld-day",
      hud: { stamp: { text: "CLOSED", color: "#ff3b30", at: 0.25, angle: -10 } },
      note: "Next morning: Mr. Vex's Totem shop is boarded up and stamped CLOSED while a villager walks past shaking his head.",
      stage: (t) => {
        const w = moveBetween(at(S, -3.2, 0, 1.6), at(S, 2.8, 0, 1.6), t, 0, 1.6);
        return (
          <>
            <Vox kind="planks" position={at(S, 0, 1.6, -1.55)} rotation={[0, 0, 0.14]} size={[3.0, 0.24, 0.12]} />
            <Vox kind="planks" position={at(S, 0, 1.1, -1.55)} rotation={[0, 0, -0.14]} size={[3.0, 0.24, 0.12]} />
            <Player
              who={4}
              scale={0.92}
              position={w.position}
              rotationY={w.rotationY}
              animation={w.moving ? "walk" : "talk"}
              blendTo="idle"
              blend={w.moving ? 1 : ease(ramp(t, 1.7, 2.0))}
              animDistance={w.animDistance}
              lookAt={at(S, 0, 1.4, -1.6)}
              face="smile"
              time={t}
            />
          </>
        );
      },
    },
    {
      cue: "7.porch",
      ...cam.streetOverview({
        from: at(V, 0, 0, 12.2),
        to: at(V, 0, 0, 6.2),
        on: at(V, 0, 1.4, 1.5),
        height: 4.5,
        fov: 46,
      }),
      zone: "village",
      look: "overworld-day",
      note: "Callback: kids sprint and leap off into the sunny village street clutching bright blue Water Buckets.",
      stage: (t) => {
        const s = ease(ramp(t, 0, 1.3));
        return (
          <>
            {[-3.2, -1.6, 0, 1.6, 3.2].map((kx, i) => (
              <Player
                key={i}
                who={[1, 3, 4, 5, 6][i % 5]}
                scale={0.82}
                position={at(V, kx, hop(t, 0.15 + (i % 3) * 0.22, 1.35, 0.6), 0.2 + s * 2.2 + (i % 2) * 0.8)}
                rotationY={0}
                animation={s < 0.92 ? "run" : "talk"}
                animDistance={1.9 + (i % 2) * 0.5}
                blendTo="talk"
                blend={0.55}
                face="grin"
                time={t + i * 0.18}
              >
                <WaterBucket position={[0, -0.04, 0.24]} scale={1.05} />
              </Player>
            ))}
          </>
        );
      },
    },
    {
      cue: "7.trust",
      ...cam.twoShot({ a: at(V, -0.9, 0, 3.2), b: at(V, 1.0, 0, 3.2), dist: 5.2, to: 4.2, height: 1.5, fov: 42 }),
      zone: "village",
      look: "overworld-day",
      note: "Leo and Dad walk forward together grinning, Leo raising his Water Bucket proudly on 'emeralds'.",
      stage: (t) => {
        const w1 = moveBetween(at(V, -0.9, 0, 1.6), at(V, -0.9, 0, 3.3), t, 0, 1.05);
        const w2 = moveBetween(at(V, 1.0, 0, 1.6), at(V, 1.0, 0, 3.3), t, 0, 1.05);
        const liftK = ease(ramp(t, 0.95, 1.3));
        return (
          <>
            <Leo
              position={w1.position}
              rotationY={0}
              animation={w1.moving ? "walk" : "cheer"}
              blendTo="walk"
              blend={w1.moving ? 1 : liftK}
              animDistance={w1.animDistance}
              lookAt={at(V, 1.0, 1.5, 3.3)}
              face="grin"
              time={t}
            >
              <WaterBucket position={[0, -0.04, 0.24]} scale={1.08} />
            </Leo>
            <Dad
              position={w2.position}
              rotationY={0}
              animation={w2.moving ? "walk" : "wave"}
              blendTo="walk"
              blend={w2.moving ? 1 : liftK}
              animDistance={w2.animDistance}
              lookAt={at(V, -0.9, 1.2, 3.3)}
              face="grin"
              time={t + 0.15}
            />
          </>
        );
      },
    },
    {
      cue: "7.sub",
      ...cam.front({ actor: at(V, 0, 0, 1.9), dist: 4.4, to: 3.6, fov: 42, screenOffset: [0, 0.08] , ease: "inOutSine"}),
      zone: "village",
      look: "overworld-day",
      hud: { subscribe: true },
      note: "Story-locked CTA: Leo and Dad hop in sync waving beside a SubscribeSign right on 'Subscribe'.",
      stage: (t) => {
        const subAt = wordAt("7.sub", "Subscribe");
        const lift = ease(ramp(t, 0, 0.45));
        return (
          <>
            <SubscribeSign position={at(V, 0, 3.0 + lift * 0.28, 0.7)} />
            <Leo
              position={at(V, -0.95, hop(t, subAt, 0.35, 0.35), 1.9)}
              rotationY={0.12}
              animation="wave"
              blendTo="cheer"
              blend={ease(ramp(t, subAt, subAt + 0.35))}
              lookAt={at(V, 0, 1.4, 8.0)}
              face="grin"
              time={t}
            >
              <WaterBucket position={[0, -0.04, 0.24]} scale={1.08} />
            </Leo>
            <Dad
              position={at(V, 0.95, hop(t, subAt + 0.08, 0.28, 0.34), 1.9)}
              rotationY={-0.12}
              animation="wave"
              lookAt={at(V, 0, 1.4, 8.0)}
              face="grin"
              time={t + 0.2}
            />
          </>
        );
      },
    },
  ],
});
