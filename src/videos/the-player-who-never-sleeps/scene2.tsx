import {
  DiamondSword,
  MinecraftBed,
  PLACE,
  ServerCrowd,
  ServerPlayer,
  at,
  cam,
  moveBetween,
  storyScene,
  timing,
  ease,
  ramp,
  hop,
} from "./kit";

const C = PLACE.cabin;
const H = PLACE.hall;

export const scene2 = storyScene(timing, {
  id: "scene2",
  title: "Cruel Mockery, Owner DM & 50-Bed Server Rally",
  shots: [
    {
      cue: "4.bully",
      ...cam.twoShot({ a: at(C, -1.1, 0, 3.4), b: at(C, 1.1, 0, 3.4), dist: 5.0, to: 4.25, height: 1.5, fov: 42 }),
      zone: "cabin",
      look: "overworld-night",
      note: "Cruel turning point: bully Kyle walks right up to Marcus laughing in his face.",
      stage: (t) => {
        const w = moveBetween(at(C, -3.4, 0, 5.9), at(C, -1.1, 0, 3.4), t, 0.05, 1.15);
        return (
          <>
            <ServerPlayer role="bully" nameTag="Kyle" position={w.position} rotationY={w.rotationY} animation={w.moving ? "walk" : "laugh"} animDistance={w.animDistance} blendTo="idle" blend={ease(ramp(t, 1.25, 1.6))} face="laugh" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
            <ServerPlayer role="hero" nameTag="Marcus" position={at(C, 1.1, 0, 3.4)} rotationY={-1.1} animation="idle" blendTo="lookAround" blend={ease(ramp(t, 0.2, 0.9))} face="sad" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
          </>
        );
      },
    },
    {
      cue: "4.mock",
      ...cam.front({ actor: at(C, -1.1, 0, 3.4), dist: 3.4, to: 2.75, fov: 40, screenOffset: [0, 0.06] , ease: "outCubic"}),
      zone: "cabin",
      look: "overworld-night",
      hud: {
        chat: [{ sender: "Kyle", text: "you're just scared of monsters lol", color: "#ff6b6b" }],
        typing: true,
      },
      shake: 0.022,
      note: "Bully mocks Marcus in server chat.",
      stage: (t) => (
        <ServerPlayer role="bully" nameTag="Kyle" position={at(C, -1.1, 0, 3.4)} rotationY={0.2} animation="point" blendTo="idle" blend={ease(ramp(t, 0.12, 0.52))} face="laugh" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
      ),
    },
    {
      cue: "4.hurt",
      ...cam.front({ actor: at(C, 1.1, 0, 3.4), dist: 2.8, to: 2.25, fov: 40, screenOffset: [0, 0.06] , ease: "inOutCubic"}),
      zone: "cabin",
      look: "overworld-night",
      impacts: [{ at: 0.28, amp: 0.06, dur: 0.3 }],
      shake: 0.022,
      note: "Marcus lowers his diamond sword with TearDrops falling down his cheek.",
      stage: (t) => (
        <ServerPlayer role="hero" nameTag="Marcus" position={at(C, 1.1, 0, 3.4)} rotationY={0} animation="cower" blendTo="idle" blend={ease(ramp(t, 0.15, 0.55))} face="crying" tears={1} time={t} headYaw={Math.sin(t * 2.0) * 0.14}>
          <DiamondSword position={[0, -0.06, 0.2]} scale={1.0} />
        </ServerPlayer>
      ),
    },
    {
      cue: "4.left",
      ...cam.sweep({ on: at(C, 1.1, 1.2, 3.4), dist: 5.2, distTo: 4.47, fromYaw: -18, toYaw: 18, pitch: 10, fov: 44 , ease: "linear"}),
      zone: "cabin",
      look: "overworld-night",
      hud: { chat: [{ text: "Marcus left the game", color: "#ffdd57" }] },
      note: "Marcus logs off and walks away down the dark path, leaving the porch completely empty and silent.",
      stage: (t) => {
        const w = moveBetween(at(C, 1.1, 0, 3.4), at(C, 2.6, 0, 8.2), t, 0.1, 1.7);
        return (
          <>
            <MinecraftBed position={at(C, 2.2, 0, 3.2)} color="#e03131" />
            <ServerPlayer role="hero" nameTag="Marcus" position={w.position} rotationY={w.rotationY} animation={w.moving ? "walk" : "idle"} animDistance={w.animDistance} face="sad" time={t} />
          </>
        );
      },
    },
    {
      cue: "5.msg",
      ...cam.front({ actor: at(C, 0, 0, 3.0), dist: 3.4, to: 2.75, fov: 42, screenOffset: [0, 0.06] , ease: "inOutSine"}),
      zone: "cabin",
      look: "lantern-night",
      hud: {
        chat: [{ sender: "Owner", text: "Hey Marcus, are you okay?", color: "#55ff55", whisper: true }],
        typing: true,
      },
      note: "Emotional silence breath: Owner privately messages Marcus asking what happened.",
      stage: (t) => (
        <ServerPlayer role="owner" nameTag="Owner" crown position={at(C, 0, 0, 3.0)} rotationY={0} animation="press" face="worried" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
      ),
    },
    {
      cue: "5.tell",
      ...cam.front({ actor: at(C, 0, 0, 3.0), dist: 2.8, to: 2.25, fov: 40, screenOffset: [0, 0.06] , ease: "linear"}),
      zone: "cabin",
      look: "lantern-night",
      hud: {
        chat: [{ sender: "Marcus", text: "My little brother is scared of the dark...", color: "#ffffff", whisper: true }],
      },
      note: "Marcus opens up privately to the Owner about protecting his little brother.",
      stage: (t) => (
        <ServerPlayer role="owner" nameTag="Owner" crown position={at(C, 0, 0, 3.0)} rotationY={0} animation="idle" blendTo="lookAround" blend={ease(ramp(t, 0.2, 0.9))} face="surprised" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
      ),
    },
    {
      cue: "5.idea",
      ...cam.front({ actor: at(C, 0, 0, 3.0), dist: 3.4, to: 2.75, fov: 40, screenOffset: [0, 0.06] , ease: "outCubic"}),
      zone: "cabin",
      look: "lantern-night",
      note: "Overhead ! badge pops over Owner—he knows the exact vanilla Minecraft solution!",
      stage: (t) => (
        <ServerPlayer role="owner" nameTag="Owner" crown badge="!" badgePopStart={0.15} position={at(C, 0, 0, 3.0)} rotationY={0} animation="point" blendTo="idle" blend={ease(ramp(t, 0.12, 0.52))} face="brave" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
      ),
    },
    {
      cue: "6.one",
      ...cam.sweep({ on: at(H, 0, 0.8, 0), dist: 3.11, distTo: 2.55, fromYaw: -20, toYaw: 20, pitch: 14, fov: 42 , ease: "outCubic"}),
      zone: "hall",
      look: "warm-room",
      hud: { banner: { text: "1 BED SKIPS THE NIGHT", color: "#55ff55" } },
      impacts: [{ at: 0.28, amp: 0.06, dur: 0.3 }],
      note: "Owner walks up to a bed in the hall: sleeping skips the entire night so zero Phantoms spawn. Framed from behind on purpose (OTS/POV).",
      stage: (t) => {
        const w = moveBetween(at(H, 0, 0, 5.2), at(H, 0, 0, 1.8), t, 0.05, 1.2);
        return (
          <ServerPlayer role="owner" nameTag="Owner" crown position={w.position} rotationY={Math.PI} animation={w.moving ? "walk" : "point"} animDistance={w.animDistance} blendTo="idle" blend={ease(ramp(t, 1.3, 1.7))} face="grin" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
        );
      },
    },
    {
      cue: "6.ping",
      ...cam.front({ actor: at(H, 0, 0, 2.2), dist: 2.8, to: 2.25, fov: 42, screenOffset: [0, 0.06] , ease: "inOutCubic"}),
      zone: "hall",
      look: "warm-room",
      hud: { chat: [{ sender: "Owner", text: "@everyone BRING A BED TO SPAWN HALL!", color: "#55ff55" }] },
      note: "Owner rallies the entire server to bring wool and oak planks to the grand hall.",
      stage: (t) => (
        <ServerPlayer role="owner" nameTag="Owner" crown position={at(H, 0, hop(t, 0.32, 0.24, 0.34), 2.2)} rotationY={0} animation="cheer" blendTo="idle" blend={ease(ramp(t, 0.08, 0.5))} face="grin" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
      ),
    },
    {
      cue: "6.build",
      ...cam.track({ from: at(H, -4.0, 0, 4.5), to: at(H, 1.5, 0, 2.2), sideDist: 5.4, lead: 1.0, height: 1.8, fov: 46 }),
      zone: "hall",
      look: "warm-room",
      note: "Players rush into the grand wooden hall carrying colorful beds.",
      stage: (t) => {
        const w = moveBetween(at(H, -4.0, 0, 4.5), at(H, 1.5, 0, 2.2), t, 0, 1.4);
        return (
          <>
            <ServerPlayer role="owner" nameTag="Owner" crown position={at(H, 0, hop(t, 0.32, 0.24, 0.34), -0.5)} rotationY={0} animation="talk" blendTo="idle" blend={ease(ramp(t, 0.08, 0.5))} face="grin" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
            <ServerCrowd
              members={[
                { role: "friendA", position: w.position, rotationY: w.rotationY, animation: "run", animDistance: w.animDistance },
                { role: "mom", position: [w.position[0] - 1.4, 0, w.position[2] + 0.8], rotationY: w.rotationY, animation: "run", animDistance: w.animDistance },
              ]}
              time={t}
            />
          </>
        );
      },
    },
    {
      cue: "6.fifty",
      ...cam.streetOverview({ from: at(H, 0, 0, 10.5), to: at(H, 0, 0, 5.2), on: at(H, 0, 1.2, -1.0), height: 5.2, fov: 46 }),
      zone: "hall",
      look: "warm-room",
      hud: { counter: { label: "BEDS PLACED", from: 1, to: 50, startAt: 0.05, dur: 1.3, color: "#ffdd57" } },
      note: "Screenshot-worthy crane revealing 50 colorful beds lined up side by side across the hall!",
      stage: (t) => {
        const wk = moveBetween(at(H, -3.8, 0, 6.8), at(H, -2.0, 0, 5.0), t, 0, 1.4);
        return (
        <ServerCrowd
          members={[
            { role: "owner", position: at(H, 0, 0, 4.8), rotationY: Math.PI, animation: "cheer" },
            { role: "friendA", position: at(H, -2.5, 0, 4.6), rotationY: Math.PI, animation: "reach" },
            { role: "mom", position: at(H, 2.5, 0, 4.6), rotationY: Math.PI, animation: "reach" },
            { role: "friendB", position: wk.position, rotationY: wk.rotationY, animation: wk.moving ? "walk" : "idle", animDistance: wk.animDistance },
          ]}
          time={t}
        />
        );
      },
      ),
    },
  ],
});
