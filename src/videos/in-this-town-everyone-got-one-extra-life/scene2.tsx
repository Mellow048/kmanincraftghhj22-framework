import {
  Dad,
  Leo,
  PLACE,
  Player,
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

const V = PLACE.village;
const H = PLACE.home;
const SCH_X = 16.5;
const SCH_Z = 14.5;

export const scene2 = storyScene(timing, {
  id: "scene2",
  title: "Bucket Boy & Dad's Planted Clues",
  shots: [
    {
      cue: "3.mock",
      ...cam.twoShot({
        a: at(V, SCH_X - 2.2, 0, SCH_Z + 4.4),
        b: at(V, SCH_X + 1.4, 0, SCH_Z + 4.4),
        facing: 0,
        dist: 5.8,
        to: 4.9,
        height: 1.5,
        fov: 44,
      }),
      zone: "village",
      hud: { chat: [{ sender: "Bully", text: "Haha look, Bucket Boy!", color: "#ffdd57" }] },
      note: "Two school bullies step forward pointing and laughing on 'Bucket Boy' while Leo recoils clutching his iron Water Bucket.",
      stage: (t) => {
        const mockAt = wordAt("3.mock", "Bucket");
        const wBully = moveBetween(at(V, SCH_X - 2.6, 0, SCH_Z + 4.0), at(V, SCH_X - 1.1, 0, SCH_Z + 4.3), t, 0, 0.85);
        const pointK = ease(ramp(t, Math.max(0.3, mockAt - 0.2), mockAt + 0.2));
        const shrink = ease(ramp(t, mockAt - 0.1, mockAt + 0.35));
        return (
          <>
            <Leo
              position={at(V, SCH_X + 1.3 + shrink * 0.45, 0, SCH_Z + 4.4)}
              rotationY={mixAngle(-0.3, -1.0, shrink)}
              animation="cower"
              blendTo="hold"
              blend={shrink}
              face={t > mockAt ? "sad" : "uneasy"}
              lookAt={at(V, SCH_X - 1.1, 1.3, SCH_Z + 4.3)}
              time={t}
            >
              <WaterBucket position={[0, -0.05, 0.24]} scale={1.0} />
            </Leo>
            <Player
              who={1}
              scale={0.82}
              position={wBully.position}
              rotationY={1.15}
              animation={wBully.moving ? "walk" : "point"}
              blendTo="walk"
              blend={wBully.moving ? 1 : pointK}
              animDistance={wBully.animDistance}
              lookAt={at(V, SCH_X + 1.5, 1.2, SCH_Z + 4.4)}
              face="grin"
              time={t}
            />
            <Player
              who={3}
              scale={0.82}
              position={at(V, SCH_X - 2.5, hop(t, mockAt, 0.32, 0.3), SCH_Z + 4.8)}
              rotationY={0.95}
              animation="laugh"
              blendTo="idle"
              blend={pointK}
              lookAt={at(V, SCH_X + 1.5, 1.2, SCH_Z + 4.4)}
              face="grin"
              time={t + 0.25}
            />
          </>
        );
      },
    },
    {
      cue: "3.step",
      ...cam.track({
        from: at(V, SCH_X + 3.8, 2.5, SCH_Z - 0.6),
        to: at(V, SCH_X + 3.8, 0, SCH_Z + 2.6),
        sideDist: 5.4,
        side: -1,
        lead: 0.8,
        height: 1.5,
        fov: 44,
      }),
      zone: "village",
      note: "Leo walks carefully step-by-step down the wooden outdoor school stairs clutching his Water Bucket.",
      stage: (t) => {
        const s = ease(ramp(t, 0, 1.55));
        return (
          <Leo
            position={at(V, SCH_X + 3.8, 2.5 * (1 - s), SCH_Z - 0.6 + s * 3.2)}
            rotationY={0}
            animation={s < 0.9 ? "walk" : "idle"}
            blendTo="idle"
            blend={ease(ramp(t, 1.6, 1.9))}
            animDistance={s * 3.8}
            face="neutral"
            lookAt={at(V, SCH_X + 3.8, 0.3, SCH_Z + 4.0)}
            time={t}
          >
            <WaterBucket position={[0, -0.05, 0.24]} scale={1.0} />
          </Leo>
        );
      },
    },
    {
      cue: "3.dad",
      ...cam.push({ on: at(H, -1.75, 1.9, -0.55), dist: 4.4, to: 3.2, yaw: 115, pitch: 6, fov: 44 }),
      zone: "home",
      look: "warm-room",
      note: "Inside home, Dad walks down the wooden stairs right beside Leo, both glancing warmly at each other.",
      stage: (t) => {
        const s = ease(ramp(t, 0, 1.5));
        const lx = -1.9;
        const ly = 1.8 * (1 - s);
        const lz = -0.4 + s * 2.2;
        const dx = -0.5;
        const dy = 0.9 * (1 - s);
        const dz = 0.2 + s * 1.8;
        return (
          <>
            <Leo
              position={at(H, -1.05, 1.25, 0.15)}
              rotationY={0.22}
              animation={s < 0.9 ? "walk" : "idle"}
              blendTo="idle"
              blend={ease(ramp(t, 1.6, 1.9))}
              animDistance={s * 2.6}
              lookAt={at(H, dx, dy + 1.5, dz)}
              face="smile"
              time={t}
            />
            <Dad
              position={at(H, -1.85, 1.95, -0.5)}
              rotationY={-0.18}
              animation={s < 0.9 ? "walk" : "idle"}
              blendTo="idle"
              blend={ease(ramp(t, 1.6, 1.9))}
              animDistance={s * 2.1}
              lookAt={at(H, lx, ly + 1.1, lz)}
              face="smile"
              time={t + 0.2}
            />
          </>
        );
      },
    },
    {
      cue: "3.hand",
      ...cam.front({ actor: at(H, -1.2, 0, 1.8), dist: 3.4, to: 2.75, fov: 40, screenOffset: [0, 0.06] , ease: "inOutSine"}),
      zone: "home",
      look: "warm-room",
      note: "Planted Clue #1: Dad steps into the warm light and raises his white-bandaged left hand right on 'bandage'.",
      stage: (t) => {
        const bandAt = wordAt("3.hand", "bandage");
        const w = moveBetween(at(H, -1.6, 0, 1.1), at(H, -1.2, 0, 1.8), t, 0, Math.max(0.45, bandAt - 0.1));
        const liftK = ease(ramp(t, bandAt - 0.15, bandAt + 0.25));
        return (
          <Dad
            position={w.position}
            rotationY={mixAngle(0.05, 0.35, liftK)}
            animation={w.moving ? "walk" : "reach"}
            blendTo="idle"
            blend={w.moving ? 1 : liftK}
            animDistance={w.animDistance}
            lookAt={at(H, -0.4, 1.4, 5.0)}
            face="smile"
            time={t}
          />
        );
      },
    },
    {
      cue: "3.jar",
      ...cam.sweep({ on: at(H, -0.85, 1.92, -2.18), dist: 2.59, distTo: 2.12, fromYaw: -20, toYaw: 18, pitch: 8, fov: 38 , ease: "outCubic"}),
      zone: "home",
      look: "warm-room",
      note: "OTS POV over Leo's shoulder: crisp non-glare sweep onto the oak wall shelf holding the glass jar and cracked gold Totem wing.",
      stage: (t) => {
        const w = moveBetween(at(H, 0.2, 0, -0.1), at(H, -0.35, 0, -0.75), t, 0, 1.1);
        return (
          <Leo
            position={w.position}
            rotationY={mixAngle(Math.PI, Math.PI + 0.25, ease(ramp(t, 0.3, 1.1)))}
            animation={w.moving ? "walk" : "idle"}
            animDistance={w.animDistance}
            face="uneasy"
            lookAt={at(H, -0.85, 1.95, -2.18)}
            time={t}
          />
        );
      },
    },
    {
      cue: "3.never",
      ...cam.twoShot({ a: at(H, -1.3, 0, -0.4), b: at(H, 0.4, 0, -0.9), facing: 0, dist: 4.9, to: 4.2, height: 1.5, fov: 42 }),
      zone: "home",
      look: "warm-room",
      note: "Dad walks gently past Leo toward the hallway while Leo turns his head watching Dad go, still wondering about the jar.",
      stage: (t) => {
        const w = moveBetween(at(H, -1.8, 0, -1.1), at(H, -0.6, 0, 1.2), t, 0, 1.45);
        const turn = ease(ramp(t, 0.35, 1.25));
        return (
          <>
            <Leo
              position={at(H, 0.55, 0, -1.0)}
              rotationY={mixAngle(-1.1, -0.4, turn)}
              animation="idle"
              blendTo="shrug"
              blend={ease(ramp(t, 0.7, 1.2))}
              lookAt={at(H, w.position[0] - H[0], 1.55, w.position[2] - H[2])}
              face="uneasy"
              time={t}
            />
            <Dad
              position={w.position}
              rotationY={w.rotationY}
              animation={w.moving ? "walk" : "idle"} blendTo="idle" blend={ease(ramp(t, 1.55, 1.8))}
              animDistance={w.animDistance}
              lookAt={at(H, 0.55, 1.15, -1.0)}
              face="neutral"
              time={t}
            />
          </>
        );
      },
    },
  ],
});
