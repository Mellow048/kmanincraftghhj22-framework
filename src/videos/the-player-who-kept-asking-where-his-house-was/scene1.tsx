import {
  BlueRoofCottage,
  PLACE,
  ServerPlayer,
  TrailSign,
  at,
  cam,
  moveBetween,
  storyScene,
  timing,
  ease,
  ramp,
  hop,
} from "./kit";

const S = PLACE.smp;
const I = PLACE.irl;

export const scene1 = storyScene(timing, {
  id: "scene1",
  title: "40th Time Asking, Trail Signs & IRL Truth",
  shots: [
    {
      cue: "1.ask",
      ...cam.front({ actor: at(S, 0, 0, 2.2), dist: 2.8, to: 2.25, fov: 44, screenOffset: [0, 0.06] , ease: "inOutCubic"}),
      zone: "smp",
      hud: {
        banner: { text: "40TH TIME", color: "#ff4f42" },
        chat: [{ sender: "Arthur", text: "hey guys... which house is mine?", color: "#ffffff" }],
        typing: true,
      },
      note: "Hook: Silver-haired Arthur turns confused 10 blocks from his blue-roofed cottage while chat types.",
      stage: (t) => (
        <>
          <BlueRoofCottage position={at(S, 0, 0, 10.5)} roofMode="blue" />
          <ServerPlayer role="friendA" hair="#d6dbe2" shirtColor="#4a6fa5" nameTag="Arthur" position={at(S, 0, 0, 2.2)} rotationY={0} animation="lookAround" face="worried" badge="?" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
        </>
      ),
    },
    {
      cue: "1.close",
      ...cam.sweep({ on: at(S, 0, 1.6, 2.2), dist: 5.8, distTo: 4.8, fromYaw: -26, toYaw: 26, pitch: 8, fov: 46 , ease: "inOutCubic"}),
      zone: "smp",
      note: "Wide parallax showing Arthur standing just ten blocks from his bright blue wool roof.",
      stage: (t) => (
        <>
          <BlueRoofCottage position={at(S, 0, 0, 10.5)} roofMode="blue" />
          <ServerPlayer role="friendA" hair="#d6dbe2" shirtColor="#4a6fa5" nameTag="Arthur" position={at(S, 0, 0, 2.2)} rotationY={0} animation="shrug" blendTo="idle" blend={ease(ramp(t, 0.15, 0.6))} face="worried" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
        </>
      ),
    },
    {
      cue: "1.mock",
      ...cam.twoShot({ a: at(S, -1.3, 0, 1.8), b: at(S, 1.3, 0, 1.8), dist: 5.2, to: 4.42, height: 1.5, fov: 44, side: -1 }),
      zone: "smp",
      hud: {
        chat: [
          { sender: "Rex", text: "fake noob lol", color: "#ff6b6b" },
          { sender: "Rex", text: "open your eyes bro", color: "#ff6b6b" },
        ],
      },
      note: "Rex and players point and laugh in chat calling Arthur a fake-noob troll.",
      stage: (t) => (
        <>
          <BlueRoofCottage position={at(S, 0, 0, 10.5)} roofMode="blue" />
          <ServerPlayer role="bully" nameTag="Rex" position={at(S, -1.3, hop(t, 0.32, 0.24, 0.34), 1.8)} rotationY={0.4} animation="laugh" blendTo="idle" blend={ease(ramp(t, 0.1, 0.5))} face="laugh" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
          <ServerPlayer role="friendA" position={at(S, 1.3, 0, 1.8)} rotationY={-0.4} animation="point" blendTo="idle" blend={ease(ramp(t, 0.12, 0.52))} face="grin" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
        </>
      ),
    },
    {
      cue: "1.tease",
      ...cam.front({ actor: at(S, 0, 0, -2.0), dist: 3.4, to: 2.75, fov: 42, screenOffset: [0, 0.06] , ease: "inOutSine"}),
      zone: "smp",
      note: "Open loop tease: Server Owner watches thoughtfully from Spawn.",
      stage: (t) => (
        <ServerPlayer role="owner" nameTag="Owner" crown position={at(S, 0, 0, -2.0)} rotationY={0} animation="idle" blendTo="lookAround" blend={ease(ramp(t, 0.2, 0.9))} face="calm" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
      ),
    },
    {
      cue: "2.signs",
      ...cam.track({ from: at(S, 0, 0, -1.0), to: at(S, 0, 0, 5.0), sideDist: 4.6, lead: 1.0, height: 2.1, fov: 44 }),
      zone: "smp",
      note: "Arthur walks carefully placing clumsy oak trail signs every five blocks from Spawn — each sign pops into the ground right behind him as he passes it.",
      stage: (t) => {
        const w = moveBetween(at(S, 0, 0, -1.0), at(S, 0, 0, 5.0), t, 0, 1.4);
        const placed = [0.5, 2.6, 4.7].filter((z) => w.position[2] > z + 0.15).length;
        const reachK = ease(ramp(t, Math.max(0.1, (w.position[2] - 0.2) * 0.28), Math.max(0.3, (w.position[2] - 0.2) * 0.28 + 0.2)));
        return (
          <>
            <BlueRoofCottage position={at(S, 0, 0, 10.5)} roofMode="blue" />
            {placed >= 1 && <TrailSign position={at(S, 1.6, 0, 0.5)} title="MY HOUSE ->" />}
            {placed >= 2 && <TrailSign position={at(S, 1.6, 0, 2.6)} title="MY HOUSE ->" />}
            {placed >= 3 && <TrailSign position={at(S, 1.6, 0, 4.7)} title="BLUE ROOF" />}
            <ServerPlayer role="friendA" hair="#d6dbe2" shirtColor="#4a6fa5" nameTag="Arthur" position={w.position} rotationY={w.rotationY} animation={w.moving ? "walk" : "idle"} animDistance={w.animDistance} blendTo={placed > 0 && w.position[2] < 4.4 ? "reach" : "idle"} blend={placed > 0 && w.position[2] < 4.4 ? reachK * 0.5 : 0} face="calm" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
          </>
        );
      },
    },
    {
      cue: "2.blue",
      ...cam.heroLow({ on: at(S, 0, 4.8, 10.5), dist: 7.0, yaw: 168, fov: 44 }),
      zone: "smp",
      note: "Bright daylight hero angle up at Arthur's unmistakable bright blue wool roof.",
      stage: (t) => (
        <>
          <BlueRoofCottage position={at(S, 0, 0, 10.5)} roofMode="blue" />
          <TrailSign position={at(S, 2.2, 0, 7.2)} title="BLUE ROOF" />
        </>
      ),
    },
    {
      cue: "2.past",
      ...cam.track({ from: at(S, -2.5, 0, 7.0), to: at(S, 2.8, 0, 7.0), sideDist: 5.4, lead: 0.9, height: 1.6, fov: 44, side: -1 }),
      zone: "smp",
      note: "Arthur accidentally walks right past his own front door while players snicker behind him.",
      stage: (t) => {
        const w = moveBetween(at(S, -2.5, 0, 7.0), at(S, 2.8, 0, 7.0), t, 0, 1.4);
        return (
          <>
            <BlueRoofCottage position={at(S, 0, 0, 10.5)} roofMode="blue" />
            <ServerPlayer role="friendA" hair="#d6dbe2" shirtColor="#4a6fa5" nameTag="Arthur" position={w.position} rotationY={w.rotationY} animation={w.moving ? "walk" : "idle"} blendTo="idle" blend={ease(ramp(t, 1.5, 1.75))} animDistance={w.animDistance} face="worried" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
          </>
        );
      },
    },
    {
      cue: "2.rex",
      ...cam.twoShot({ a: at(S, -0.8, 0, 6.4), b: at(S, 1.1, 0, 6.4), dist: 5.0, to: 4.25, height: 1.5, fov: 42, side: -1 }),
      zone: "smp",
      note: "Bully Rex follows Arthur around mocking every single step.",
      stage: (t) => {
        const w = moveBetween(at(S, -3.2, 0, 8.0), at(S, -0.9, 0, 6.4), t, 0.1, 1.3);
        return (
          <>
            <BlueRoofCottage position={at(S, 0, 0, 10.5)} roofMode="blue" />
            <ServerPlayer role="friendA" hair="#d6dbe2" shirtColor="#4a6fa5" nameTag="Arthur" position={at(S, 1.1, 0, 6.4)} rotationY={0.4} animation="idle" blendTo="lookAround" blend={ease(ramp(t, 0.2, 0.9))} face="sad" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
            <ServerPlayer role="bully" nameTag="Rex" position={w.position} rotationY={w.rotationY} animation={w.moving ? "walk" : "point"} animDistance={w.animDistance} blendTo="idle" blend={ease(ramp(t, 1.4, 1.8))} face="laugh" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
          </>
        );
      },
    },
    {
      cue: "3.desk",
      ...cam.sweep({ on: at(I, 0, 1.2, -1.9), dist: 3.0, distTo: 2.58, fromYaw: -52, toYaw: -34, pitch: 8, fov: 40 , ease: "inOutSine"}),
      zone: "irl",
      look: "warm-room",
      note: "OTS POV over Arthur's shoulder: 72-year-old Arthur sits quietly at his warm lamp-lit IRL computer desk.",
      stage: (t) => (
        <ServerPlayer role="friendA" hair="#d6dbe2" shirtColor="#4a6fa5" position={at(I, 0, 0, -1.6)} rotationY={Math.PI} animation="sit" face="calm" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
      ),
    },
    {
      cue: "3.note",
      ...cam.sweep({ on: at(I, 0.45, 1.52, -2.56), dist: 2.6, distTo: 2.24, fromYaw: -16, toYaw: 16, pitch: 4, fov: 36 , ease: "linear"}),
      zone: "irl",
      look: "warm-room",
      hud: { banner: { text: "FIND THE BLUE ROOF", color: "#ffe066" } },
      note: "OTS POV close sweep on the yellow sticky note taped to Arthur's monitor: FIND THE BLUE ROOF.",
      stage: (t) => (
        <ServerPlayer role="friendA" hair="#d6dbe2" shirtColor="#4a6fa5" position={at(I, 0, 0, -1.6)} rotationY={Math.PI} animation="sit" face="calm" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
      ),
    },
    {
      cue: "3.sam",
      ...cam.twoShot({ a: at(S, -1.1, 0, 7.2), b: at(S, 1.1, 0, 7.2), dist: 5.2, to: 4.42, height: 1.5, fov: 44, side: -1 }),
      zone: "smp",
      look: "overworld-golden",
      hud: { filter: "sepia", banner: { text: "BEFORE COLLEGE", color: "#ffdd57" } },
      note: "Warm sepia flashback: grandson Sam smiling beside Arthur as they place the last blocks of the blue-roofed cottage together.",
      stage: (t) => (
        <>
          <BlueRoofCottage position={at(S, 0, 0, 10.5)} roofMode="blue" />
          <ServerPlayer role="friendA" hair="#d6dbe2" shirtColor="#4a6fa5" nameTag="Arthur" position={at(S, -1.1, hop(t, 0.32, 0.24, 0.34), 7.2)} rotationY={0.4} animation="reach" blendTo="idle" blend={ease(ramp(t, 0.08, 0.5))} face="grin" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
          <ServerPlayer role="hero" nameTag="Sam" position={at(S, 1.1, 0, 7.2)} rotationY={-0.4} animation="wave" blendTo="idle" blend={ease(ramp(t, 0.1, 0.5))} face="grin" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
        </>
      ),
    },
    {
      cue: "3.place",
      ...cam.front({ actor: at(S, 0, 0, 7.2), facing: Math.PI, dist: 4.6, to: 3.9, fov: 42, screenOffset: [0, 0.06] , ease: "linear"}),
      zone: "smp",
      look: "overworld-golden",
      hud: { filter: "sepia" },
      note: "Arthur and Sam hug outside their blue-roofed cottage—the one place they could always meet.",
      stage: (t) => (
        <>
          <BlueRoofCottage position={at(S, 0, 0, 10.5)} roofMode="blue" />
          <ServerPlayer role="friendA" hair="#d6dbe2" shirtColor="#4a6fa5" nameTag="Arthur" position={at(S, -0.65, 0, 7.2)} rotationY={1.0} animation="hug" blendTo="idle" blend={ease(ramp(t, 0.12, 0.6))} face="smile" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
          <ServerPlayer role="hero" nameTag="Sam" position={at(S, 0.65, 0, 7.2)} rotationY={-1.0} animation="hug" blendTo="idle" blend={ease(ramp(t, 0.12, 0.6))} face="smile" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
        </>
      ),
    },
  ],
});
