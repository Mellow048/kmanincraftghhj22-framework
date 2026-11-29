import {
  DiamondSword,
  MinecraftBed,
  PLACE,
  PhantomMob,
  ServerPlayer,
  at,
  cam,
  ease,
  moveBetween,
  ramp,
  storyScene,
  timing,
  hop,
} from "./kit";

const C = PLACE.cabin;
const I = PLACE.irl;

export const scene1 = storyScene(timing, {
  id: "scene1",
  title: "200 Days Awake, Phantoms & Little Brother Truth",
  shots: [
    {
      cue: "      cue: "1.never",
      ...cam.front({ actor: at(C, 0, 0, 3.2), dist: 2.8, to: 2.25, fov: 44, screenOffset: [0, 0.06] , ease: "inOutCubic"}),
      zone: "cabin",
      look: "lantern-night",
      hud: {
        clock: "DAY 200 · 3:00 AM",
        counter: { label: "DAYS AWAKE", from: 1, to: 200, startAt: 0.05, dur: 1.2, color: "#ffdd57" },
      },
      note: "Hook: Big brother stands awake outside the cherry cabin beside an untouched bed as the 200-day counter rolls up.",
      stage: (t) => (
        <>
          <MinecraftBed position={at(C, 1.8, 0, 3.0)} color="#e03131" />
          <ServerPlayer role="hero" nameTag="Marcus" position={at(C, 0, 0, 3.2)} rotationY={0} animation="guard" face="brave" time={t} headYaw={Math.sin(t * 2.0) * 0.14}>
            <DiamondSword position={[0, 0.04, 0.24]} scale={1.1} />
          </ServerPlayer>
        </>
      ),
    },
    {
      cue: "      cue: "1.vamp",
      ...cam.twoShot({ a: at(C, -1.4, 0, 4.2), b: at(C, 1.4, 0, 4.2), dist: 5.2, to: 4.42, height: 1.5, fov: 44 }),
      zone: "cabin",
      look: "lantern-night",
      hud: {
        chat: [
          { sender: "Bully", text: "bro never sleeps lol", color: "#ff6b6b" },
          { sender: "Bully", text: "literal vampire", color: "#ff6b6b" },
        ],
      },
      note: "Wrong label: players point and laugh calling him 'the vampire' with a ? badge popping.",
      stage: (t) => (
        <>
          <ServerPlayer role="bully" nameTag="Kyle" position={at(C, -1.4, hop(t, 0.32, 0.24, 0.34), 4.2)} rotationY={0.5} animation="laugh" blendTo="idle" blend={ease(ramp(t, 0.1, 0.5))} face="laugh" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
          <ServerPlayer role="hero" nameTag="Marcus" badge="?" position={at(C, 1.4, 0, 4.2)} rotationY={-0.5} animation="idle" blendTo="lookAround" blend={ease(ramp(t, 0.2, 0.9))} face="uneasy" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
        </>
      ),
    },
    {
      cue: "      cue: "1.open",
      ...cam.front({ actor: at(C, 0, 0, 3.2), dist: 3.4, to: 2.75, fov: 42, screenOffset: [0, 0.06] , ease: "inOutSine"}),
      zone: "cabin",
      look: "lantern-night",
      note: "Open loop: Server Owner walks out from the edge of the cherry trees to watch Marcus closely.",
      stage: (t) => {
        const w = moveBetween(at(C, -4.6, 0, 6.6), at(C, -1.2, 0, 4.3), t, 0.05, 1.6);
        return (
          <ServerPlayer role="owner" nameTag="Owner" crown position={w.position} rotationY={w.rotationY} animation={w.moving ? "walk" : "idle"} animDistance={w.animDistance} blendTo="lookAround" blend={ease(ramp(t, 1.7, 2.2))} face="calm" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
        );
      },
    },
    {
      cue: "      cue: "2.three",
      ...cam.heroLow({ on: at(C, 0, 3.2, 2.5), dist: 7.2, yaw: -16, fov: 46 }),
      zone: "cabin",
      look: "overworld-night",
      hud: { banner: { text: "3 DAYS NO SLEEP", color: "#55ff55" } },
      impacts: [{ at: 0.28, amp: 0.06, dur: 0.3 }],
      shake: 0.022,
      note: "Glowing green-eyed Phantoms circle high in the midnight sky over the cherry cabin.",
      stage: (t) => {
        const f = ease(ramp(t, 0, 1.4));
        return (
          <>
            <PhantomMob position={at(C, -2.5 + f * 3.8, 4.6 - f * 0.8, 1.5)} rotationY={0.8} scale={1.15} time={t} />
            <PhantomMob position={at(C, 2.6 - f * 3.2, 5.2 - f * 0.9, 2.8)} rotationY={-0.9} scale={1.1} time={t + 0.4} />
          </>
        );
      },
    },
    {
      cue: "      cue: "2.sky",
      ...cam.sweep({ on: at(C, 0, 2.8, 2.8), dist: 6.2, distTo: 5.33, fromYaw: -20, toYaw: 20, pitch: 10, fov: 44 , ease: "inOutCubic"}),
      zone: "cabin",
      look: "overworld-night",
      impacts: [{ at: 0.28, amp: 0.06, dur: 0.3 }],
      shake: 0.022,
      note: "Phantoms swoop down out of the midnight sky straight toward the cabin porch. Framed from behind on purpose (OTS/POV).",
      stage: (t) => {
        const d = ease(ramp(t, 0, 1.35));
        return (
          <>
            <PhantomMob position={at(C, -1.2 + d * 1.4, 4.4 - d * 2.2, 2.2 + d * 1.2)} rotationY={0.3} scale={1.15} time={t} />
            <ServerPlayer role="hero" nameTag="Marcus" position={at(C, 0, 0, 3.4)} rotationY={Math.PI} animation="guard" face="brave" time={t} headYaw={Math.sin(t * 2.0) * 0.14}>
              <DiamondSword position={[0, 0.04, 0.24]} scale={1.1} />
            </ServerPlayer>
          </>
        );
      },
    },
    {
      cue: "      cue: "2.fight",
      ...cam.front({ actor: at(C, 0, 0, 3.4), dist: 2.8, to: 2.25, fov: 42, screenOffset: [0, 0.06] , ease: "linear"}),
      zone: "cabin",
      look: "overworld-night",
      hud: { clock: "3:00 AM" },
      impacts: [{ at: 0.28, amp: 0.06, dur: 0.3 }],
      shake: 0.022,
      note: "At 3:00 AM every night, Marcus swings his diamond sword fighting Phantoms off alone.",
      stage: (t) => (
        <>
          <ServerPlayer role="hero" nameTag="Marcus" position={at(C, 0, 0, 3.4)} rotationY={0} animation="push" face="brave" time={t} headYaw={Math.sin(t * 2.0) * 0.14}>
            <DiamondSword position={[0, 0.06, 0.28]} scale={1.15} />
          </ServerPlayer>
          <PhantomMob position={at(C, 1.4, 2.4, 2.8)} rotationY={-0.7} scale={1.05} time={t} />
        </>
      ),
    },
    {
      cue: "      cue: "2.roof",
      ...cam.sweep({ on: at(C, 0, 1.6, 2.8), dist: 6.0, distTo: 5.16, fromYaw: 20, toYaw: -20, pitch: -4, fov: 44 , ease: "inOutSine"}),
      zone: "cabin",
      look: "overworld-night",
      note: "Marcus stands lone guard outside the warm glowing cherry cabin door.",
      stage: (t) => (
        <ServerPlayer role="hero" nameTag="Marcus" position={at(C, 0, 0, 3.0)} rotationY={0} animation="guard" face="brave" time={t} headYaw={Math.sin(t * 2.0) * 0.14}>
          <DiamondSword position={[0, 0.04, 0.24]} scale={1.1} />
        </ServerPlayer>
      ),
    },
    {
      cue: "      cue: "3.not",
      ...cam.front({ actor: at(C, 0, 0, 3.2), dist: 3.4, to: 2.75, fov: 40, screenOffset: [0, 0.06] , ease: "outCubic"}),
      zone: "cabin",
      look: "lantern-night",
      note: "Human truth: Marcus lowers his sword—he was never a vampire or tryhard.",
      stage: (t) => (
        <ServerPlayer role="hero" nameTag="Marcus" position={at(C, 0, 0, 3.2)} rotationY={0} animation="idle" blendTo="lookAround" blend={ease(ramp(t, 0.2, 0.9))} face="calm" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
      ),
    },
    {
      cue: "      cue: "3.bro",
      ...cam.twoShot({ a: at(C, -0.8, 0, 3.2), b: at(C, 0.8, 0, 3.2), dist: 4.8, to: 4.08, height: 1.4, fov: 42 }),
      zone: "cabin",
      look: "lantern-night",
      note: "He was a big brother standing watch over his little brother Leo inside.",
      stage: (t) => (
        <>
          <ServerPlayer role="hero" nameTag="Marcus" position={at(C, -0.8, 0, 3.2)} rotationY={0.5} animation="wave" blendTo="idle" blend={ease(ramp(t, 0.1, 0.5))} face="smile" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
          <ServerPlayer role="friendA" nameTag="Little Bro" scale={0.78} position={at(C, 0.8, 0, 3.2)} rotationY={-0.5} animation="talk" blendTo="idle" blend={ease(ramp(t, 0.1, 0.5))} face="smile" time={t + 0.2} headYaw={Math.sin(t * 2.0) * 0.14} />
        </>
      ),
    },
    {
      cue: "      cue: "3.irl",
      ...cam.front({ actor: at(I, 0, 0.4, -2.8), dist: 2.8, to: 2.25, fov: 42, screenOffset: [0, 0.06] , ease: "inOutCubic"}),
      zone: "irl",
      look: "warm-room",
      note: "IRL house cutaway: his little brother hugs his knees on the couch, afraid of the dark.",
      stage: (t) => (
        <ServerPlayer role="friendA" scale={0.78} position={at(I, 0, 0.42, -2.8)} rotationY={0} animation="cower" blendTo="idle" blend={ease(ramp(t, 0.15, 0.55))} face="scared" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
      ),
    },
    {
      cue: "      cue: "3.awake",
      ...cam.front({ actor: at(C, 0, 0, 3.2), dist: 3.4, to: 2.75, fov: 42, screenOffset: [0, 0.06] , ease: "inOutSine"}),
      zone: "cabin",
      look: "overworld-night",
      note: "Every night Marcus stayed awake outside keeping every monster away from his brother's roof.",
      stage: (t) => (
        <>
          <ServerPlayer role="hero" nameTag="Marcus" position={at(C, 0, 0, 3.2)} rotationY={0} animation="guard" face="brave" time={t} headYaw={Math.sin(t * 2.0) * 0.14}>
            <DiamondSword position={[0, 0.04, 0.24]} scale={1.1} />
          </ServerPlayer>
          <PhantomMob position={at(C, -1.6, 2.8, 2.0)} rotationY={0.6} scale={1.0} time={t} />
        </>
      ),
    },
    {
      cue: "      cue: "3.safe",
      ...cam.front({ actor: at(I, 0, 0.4, -2.8), dist: 2.8, to: 2.25, fov: 42, screenOffset: [0, 0.06] , ease: "linear"}),
      zone: "irl",
      look: "warm-room",
      note: "Inside the warm lamp-lit house, his little brother hops around playing safe.",
      stage: (t) => (
        <ServerPlayer role="friendA" scale={0.78} position={at(I, 0, 0.42, -2.8)} rotationY={0} animation="jump" blendTo="idle" blend={ease(ramp(t, 0.08, 0.5))} face="grin" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
      ),
    },
  ],
});
