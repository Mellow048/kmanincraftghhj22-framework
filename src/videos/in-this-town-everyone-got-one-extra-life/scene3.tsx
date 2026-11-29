import {
  Leo,
  MrVex,
  PLACE,
  Player,
  TotemBurst,
  TotemOfUndying,
  WaterBucket,
  WaterSplashPool,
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

const S = PLACE.shop;

export const scene3 = storyScene(timing, {
  id: "scene3",
  title: "Mr. Vex's Fake Totem Scam",
  shots: [
    {
      cue: "      cue: "4.once",
      ...cam.sweep({ on: at(S, -1.6, 1.25, 3.2), dist: 5.0, distTo: 4.2, fromYaw: -20, toYaw: 18, pitch: 11, fov: 42 , ease: "inOutCubic"}),
      zone: "shop",
      impacts: [{ at: 0.28, amp: 0.06, dur: 0.3 }],
      note: "A villager walks forward holding his birth Totem; on 'dust' it bursts and vanishes, leaving him staring at empty hands.",
      stage: (t) => {
        const dustAt = wordAt("4.once", "dust");
        const w = moveBetween(at(S, -2.5, 0, 3.8), at(S, -1.6, 0, 3.2), t, 0, Math.max(0.45, dustAt - 0.2));
        const p = ramp(t, Math.max(0.15, dustAt - 0.15), dustAt + 0.8);
        const reactK = ease(ramp(t, dustAt - 0.05, dustAt + 0.25));
        return (
          <>
            <Player
              who={4}
              scale={0.92}
              position={[w.position[0], hop(t, dustAt, 0.28, 0.28), w.position[2]]}
              rotationY={0.18}
              animation={w.moving ? "walk" : "shrug"}
              blendTo="hold"
              blend={w.moving ? 1 : reactK}
              animDistance={w.animDistance}
              face={t > dustAt ? "surprised" : "smile"}
              time={t}
            >
              {t < dustAt + 0.08 ? <TotemOfUndying position={[0, 0, 0.24]} scale={0.95} mode="gold" /> : null}
            </Player>
            <TotemBurst position={at(S, -1.6, 1.0, 3.4)} progress={p} />
          </>
        );
      },
    },
    {
      cue: "      cue: "4.shop",
      ...cam.streetOverview({ from: at(S, 0, 0, 9.8), to: at(S, 0, 0, 4.4), on: at(S, 0, 1.4, -1.5), height: 4.2, fov: 44 }),
      zone: "shop",
      note: "Crane push into Mr. Vex's purple-awning Totem shop as three kids eagerly jog up to buy fresh Totems.",
      stage: (t) => {
        const w1 = moveBetween(at(S, -2.8, 0, 5.0), at(S, -1.1, 0, 0.5), t, 0, 1.55);
        const w2 = moveBetween(at(S, 2.4, 0, 5.4), at(S, 1.1, 0, 0.8), t, 0, 1.55);
        const w3 = moveBetween(at(S, -0.4, 0, 6.2), at(S, 0.0, 0, 1.4), t, 0.15, 1.65);
        return (
          <>
            <MrVex
              position={at(S, 0, hop(t, 0.4, 0.18, 0.3), -1.1)}
              rotationY={0}
              animation="talk"
              blendTo="wave"
              blend={ease(ramp(t, 0.3, 0.9))}
              lookAt={at(S, 0, 1.1, 2.0)}
              face="grin"
              time={t}
            >
              <TotemOfUndying position={[0, 0.04, 0.24]} scale={1.0} mode="gold" />
            </MrVex>
            <Player who={1} scale={0.82} position={w1.position} rotationY={w1.rotationY} animation={w.moving ? "walk" : "talk"} animDistance={w1.animDistance} face="grin" time={t} />
            <Player who={3} scale={0.82} position={w2.position} rotationY={w2.rotationY} animation={w.moving ? "walk" : "talk"} animDistance={w2.animDistance} face="smile" time={t + 0.2} />
            <Player who={5} scale={0.82} position={w3.position} rotationY={w3.rotationY} animation={w.moving ? "walk" : "talk"} animDistance={w3.animDistance} face="grin" time={t + 0.35} />
          </>
        );
      },
    },
    {
      cue: "      cue: "4.price",
      ...cam.sweep({ on: at(S, 5.4, 2.0, -2.2), dist: 7.4, distTo: 6.2, fromYaw: 24, toYaw: -18, pitch: 11, fov: 44 , ease: "inOutSine"}),
      zone: "shop",
      impacts: [{ at: 0.28, amp: 0.06, dur: 0.3 }],
      note: "Sweep across Mr. Vex's 3D stepped Emerald Block Pyramid vault as Vex leaps proudly beside his 6,000 emeralds (zero HUD/sign overlap).",
      stage: (t) => {
        const vaultAt = wordAt("4.price", "vault");
        const w = moveBetween(at(S, 3.0, 0, 0.9), at(S, 3.8, 0, -0.2), t, 0, 0.85);
        return (
          <MrVex
            position={[w.position[0], hop(t, vaultAt, 0.36, 0.34), w.position[2]]}
            rotationY={w.moving ? w.rotationY : mixAngle(0.4, -0.28, ease(ramp(t, 0.4, 1.0)))}
            animation={w.moving ? "walk" : "cheer"}
            blendTo="walk"
            blend={w.moving ? 1 : ease(ramp(t, 0.75, 1.05))}
            animDistance={w.animDistance}
            lookAt={at(S, 5.8, 2.2, -2.8)}
            face="grin"
            time={t}
          />
        );
      },
    },
    {
      cue: "      cue: "4.shed",
      ...cam.orbit({
        on: at(S, -6.2, 1.15, 1.8),
        dist: 6.2,
        distTo: 5.2,
        yaw: 18,
        yawTo: -16,
        pitch: 10,
        fov: 44,
      }),
      zone: "shop",
      note: "Camera stays completely in the open south courtyard (never inside the shed wall) as Leo walks past Vex's back shed carrying his Water Bucket.",
      stage: (t) => {
        const w = moveBetween(at(S, -3.8, 0, 2.6), at(S, -6.4, 0, 1.5), t, 0, 1.45);
        return (
          <Leo
            position={w.position}
            rotationY={w.rotationY}
            animation={w.moving ? "walk" : "talk"}
            animDistance={w.animDistance}
            lookAt={at(S, -7.6, 1.1, -1.0)}
            face="neutral"
            time={t}
          >
            <WaterBucket position={[0, -0.05, 0.24]} scale={1.0} />
          </Leo>
        );
      },
    },
    {
      cue: "      cue: "4.drop",
      ...cam.sweep({ on: at(S, -7.4, 0.55, 0.4), dist: 4.6, distTo: 3.8, fromYaw: -20, toYaw: 18, pitch: 14, fov: 42 , ease: "linear"}),
      zone: "shop",
      impacts: [{ at: 0.28, amp: 0.06, dur: 0.3 }],
      note: "A shiny gold Totem rolls out of Vex's back shed door into the rain puddle as Leo hops back in surprise.",
      stage: (t) => {
        const pudAt = wordAt("4.drop", "puddle");
        const roll = ease(ramp(t, 0.08, Math.max(0.75, pudAt + 0.15)));
        return (
          <>
            <TotemOfUndying
              position={at(S, -7.4, 0.18 + hop(t, 0.15, 0.22, 0.35), -0.9 + roll * 1.35)}
              rotationY={roll * 5.6}
              scale={1.15}
              mode="gold"
            />
            <Leo
              position={at(S, -6.0, hop(t, pudAt, 0.22, 0.26), 1.35)}
              rotationY={-1.05}
              animation="scared"
              blendTo="idle"
              blend={ease(ramp(t, pudAt - 0.1, pudAt + 0.2))}
              lookAt={at(S, -7.4, 0.2, 0.4)}
              face={t > pudAt ? "surprised" : "neutral"}
              time={t}
            >
              <WaterBucket position={[0, -0.05, 0.24]} scale={1.0} />
            </Leo>
          </>
        );
      },
    },
    {
      cue: "      cue: "4.splash",
      ...cam.front({ actor: at(S, -7.0, 0, 0.7), height: 0.85, dist: 2.8, to: 2.25, fov: 42, screenOffset: [0, 0.06] , ease: "linear"}),
      zone: "shop",
      note: "Leo leans forward and tips his iron Water Bucket right on 'splashed', soaking the dropped Totem in a wide spray.",
      stage: (t) => {
        const spAt = wordAt("4.splash", "splashed");
        const sp = ramp(t, Math.max(0.15, spAt - 0.05), spAt + 0.95);
        const pourK = ease(ramp(t, spAt - 0.2, spAt + 0.15));
        return (
          <>
            <Leo
              position={at(S, -6.0, 0, 1.15)}
              rotationY={-1.15}
              animation="reach"
              blendTo="hold"
              blend={pourK}
              lookAt={at(S, -7.4, 0.2, 0.45)}
              face="neutral"
              time={t}
            >
              <WaterBucket position={[0, -0.02, 0.28]} scale={1.08} />
            </Leo>
            <TotemOfUndying position={at(S, -7.4, 0.16, 0.45)} scale={1.18} mode={t > spAt + 0.2 ? "peeling" : "gold"} />
            <WaterSplashPool position={at(S, -7.4, 0.04, 0.45)} progress={sp} maxRadius={2.2} />
          </>
        );
      },
    },
    {
      cue: "      cue: "4.wood",
      ...cam.sweep({ on: at(S, -7.4, 0.45, 0.45), dist: 2.59, distTo: 2.12, fromYaw: 24, toYaw: -22, pitch: 8, fov: 38 , ease: "outCubic"}),
      zone: "shop",
      note: "Close reveal: gold paint washes off exposing carved oak wood as Leo gasps and steps back.",
      stage: (t) => {
        const woodAt = wordAt("4.wood", "wood");
        const stepBack = ease(ramp(t, woodAt - 0.1, woodAt + 0.35));
        return (
          <>
            <TotemOfUndying position={at(S, -7.4, 0.28 + Math.sin(t * 3.5) * 0.03, 0.45)} rotationY={t * 1.6} scale={1.32} mode="wood" />
            <Leo
              position={at(S, -6.0 + stepBack * 0.5, hop(t, woodAt, 0.24, 0.28), 1.15 + stepBack * 0.35)}
              rotationY={-1.15}
              animation="scared"
              blendTo="idle"
              blend={stepBack}
              lookAt={at(S, -7.4, 0.3, 0.45)}
              face="surprised"
              time={t}
            />
          </>
        );
      },
    },
    {
      cue: "      cue: "4.scam",
      ...cam.front({ actor: at(S, 0, 0, -1.1), dist: 3.4, to: 2.75, fov: 42, screenOffset: [0, 0.08] , ease: "outCubic"}),
      zone: "shop",
      hud: { stamp: { text: "FAKE!", color: "#ff3b30", at: 0.25, angle: -11 } },
      note: "Push-in on Mr. Vex smugly holding a fake carved-wood Totem as the red FAKE! stamp slams in.",
      stage: (t) => {
        const fakeAt = wordAt("4.scam", "fake");
        return (
          <MrVex
            position={at(S, 0, hop(t, fakeAt, 0.22, 0.3), -1.0)}
            rotationY={mixAngle(-0.2, 0.2, ease(ramp(t, 0, 1.2)))}
            animation="talk"
            blendTo="wave"
            blend={ease(ramp(t, 0.2, 0.8))}
            lookAt={at(S, 0, 1.5, 4.0)}
            face="smug"
            time={t}
          >
            <TotemOfUndying position={[0, 0.04, 0.24]} scale={1.08} mode="wood" />
          </MrVex>
        );
      },
    },
  ],
});
