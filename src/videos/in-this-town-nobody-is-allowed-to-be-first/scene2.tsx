import {
  Elder,
  PLACE,
  Player,
  Sam,
  Teller,
  at,
  cam,
  moveBetween,
  storyScene,
  timing,
  ease,
  ramp,
} from "./kit";

const V = PLACE.village;
const B = PLACE.bridge;

export const scene2 = storyScene(timing, {
  id: "scene2",
  title: "Town Rule Tour & Elder's Warning",
  shots: [
    {
      cue: "      cue: "2.house",
      ...cam.twoShot({ a: at(V, -1.1, 0, -0.8), b: at(V, 1.1, 0, -0.8), dist: 5.0, to: 4.25, height: 1.5, fov: 44 }),
      zone: "village",
      note: "Two neighbors politely wave each other ahead at a doorway—neither willing to enter first.",
      stage: (t) => (
        <>
          <Player who={1} scale={0.9} position={at(V, -1.1, 0, -0.8)} rotationY={0.8} animation="wave" blendTo="idle" blend={ease(ramp(t, 0.1, 0.5))} face="uneasy" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
          <Player who={4} scale={0.9} position={at(V, 1.1, 0, -0.8)} rotationY={-0.8} animation="wave" blendTo="idle" blend={ease(ramp(t, 0.1, 0.5))} face="uneasy" time={t + 0.3} headYaw={Math.sin(t * 2.0) * 0.14} />
        </>
      ),
    },
    {
      cue: "      cue: "2.table",
      ...cam.sweep({ on: at(V, -5.2, 1.2, 2.2), dist: 5.2, distTo: 4.47, fromYaw: -20, toYaw: 20, pitch: -4, fov: 44 , ease: "inOutSine"}),
      zone: "village",
      note: "Three villagers hover awkwardly beside the dinner table, nobody sitting down first. Framed from behind on purpose (OTS/POV).",
      stage: (t) => (
        <>
          <Player who={3} scale={0.88} position={at(V, -6.2, 0, 3.2)} rotationY={Math.PI} animation="shrug" blendTo="idle" blend={ease(ramp(t, 0.15, 0.6))} face="uneasy" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
          <Player who={5} scale={0.88} position={at(V, -4.2, 0, 3.2)} rotationY={Math.PI} animation="idle" blendTo="lookAround" blend={ease(ramp(t, 0.2, 0.9))} face="worried" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
        </>
      ),
    },
    {
      cue: "      cue: "2.bridge",
      ...cam.sweep({ on: at(B, 0, 1.2, 0), dist: 7.4, distTo: 6.36, fromYaw: -22, toYaw: 20, pitch: 14, fov: 46 , ease: "linear"}),
      zone: "bridge",
      note: "At the wooden river bridge between two grass islands, villagers stop dead at the first plank.",
      stage: (t) => (
        <>
          <Player who={1} scale={0.88} position={at(B, -5.4, 0, 0)} rotationY={Math.PI / 2} animation="idle" blendTo="lookAround" blend={ease(ramp(t, 0.2, 0.9))} face="worried" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
          <Player who={3} scale={0.88} position={at(B, -6.6, 0, 0.8)} rotationY={Math.PI / 2} animation="shrug" blendTo="idle" blend={ease(ramp(t, 0.15, 0.6))} face="uneasy" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
        </>
      ),
    },
    {
      cue: "      cue: "2.last",
      ...cam.track({ from: at(V, -3.5, 0, 3.5), to: at(V, 0.5, 0, 3.5), sideDist: 5.2, lead: 0.9, height: 1.6, fov: 42 }),
      zone: "village",
      note: "The Oldest Man strolls calmly behind everyone else, always going dead last.",
      stage: (t) => {
        const w = moveBetween(at(V, -3.5, 0, 3.5), at(V, 0.5, 0, 3.5), t, 0, 1.5);
        return <Elder position={w.position} rotationY={w.rotationY} animation={w.moving ? "walk" : "idle"} blendTo="idle" blend={ease(ramp(t, 1.55, 1.8))} animDistance={w.animDistance} time={t} headYaw={Math.sin(t * 2.0) * 0.14} />;
      },
    },
    {
      cue: "      cue: "2.itch",
      ...cam.front({ actor: at(V, 0, 0, -4.5), dist: 2.8, to: 2.25, fov: 42, screenOffset: [0, 0.06] , ease: "linear"}),
      zone: "village",
      note: "Teller walks toward the edge of the trees, staring curiously toward the hills.",
      stage: (t) => {
        const w = moveBetween(at(V, 0, 0, -3.2), at(V, 0, 0, -4.8), t, 0, 1.2);
        return <Teller position={w.position} rotationY={0.25} animation={w.moving ? "walk" : "idle"} blendTo="idle" blend={ease(ramp(t, 1.55, 1.8))} animDistance={w.animDistance} face="uneasy" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />;
      },
    },
    {
      cue: "      cue: "2.cave",
      ...cam.heroLow({ on: at(V, 0, 2.0, -12.0), dist: 6.4, yaw: -16, fov: 44 }),
      zone: "village",
      note: "Low dramatic tilt up at the dark timber-framed cave mouth beyond the trees.",
      stage: (t) => <Teller position={at(V, -1.2, 0, -8.5)} rotationY={Math.PI} animation="idle" blendTo="lookAround" blend={ease(ramp(t, 0.2, 0.9))} face="surprised" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />,
    },
    {
      cue: "      cue: "2.warn",
      ...cam.twoShot({ a: at(V, -1.0, 0, -8.2), b: at(V, 0.9, 0, -8.2), dist: 4.8, to: 4.08, height: 1.5, fov: 42 }),
      zone: "village",
      hud: { chat: [{ sender: "Elder", text: "Never go first.", color: "#ffdd57" }] },
      note: "The Oldest Man steps up beside Teller and whispers a stark warning.",
      stage: (t) => (
        <>
          <Teller position={at(V, -1.0, 0, -8.2)} rotationY={1.0} animation="idle" blendTo="lookAround" blend={ease(ramp(t, 0.2, 0.9))} face="surprised" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
          <Elder position={at(V, 0.9, 0, -8.2)} rotationY={-1.0} animation="point" blendTo="idle" blend={ease(ramp(t, 0.12, 0.52))} time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
        </>
      ),
    },
    {
      cue: "      cue: "2.walk",
      ...cam.track({ from: at(V, 0.9, 0, -8.2), to: at(V, 3.8, 0, -6.2), sideDist: 5.0, lead: 0.9, height: 1.6, fov: 42 }),
      zone: "village",
      note: "Giving zero explanation, the Oldest Man turns and walks quietly away.",
      stage: (t) => {
        const w = moveBetween(at(V, 0.9, 0, -8.2), at(V, 3.8, 0, -6.2), t, 0, 1.4);
        return (
          <>
            <Teller position={at(V, -1.0, 0, -8.2)} rotationY={0.8} animation="idle" blendTo="lookAround" blend={ease(ramp(t, 0.2, 0.9))} face="uneasy" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
            <Elder position={w.position} rotationY={w.rotationY} animation={w.moving ? "walk" : "idle"} blendTo="idle" blend={ease(ramp(t, 1.55, 1.8))} animDistance={w.animDistance} time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
          </>
        );
      },
    },
    {
      cue: "      cue: "2.decide",
      ...cam.front({ actor: at(V, -1.0, 0, -8.2), dist: 3.4, to: 2.75, fov: 40, screenOffset: [0, 0.06] , ease: "outCubic"}),
      zone: "village",
      shake: 0.022,
      note: "Teller clenches his fists with brave resolve—he decides to find out why everyone is scared.",
      stage: (t) => (
        <>
          <Teller position={at(V, -1.0, 0, -8.2)} rotationY={0} animation="point" blendTo="idle" blend={ease(ramp(t, 0.12, 0.52))} face="brave" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
          <Sam position={at(V, -2.3, 0, -7.2)} rotationY={0.5} animation="idle" blendTo="lookAround" blend={ease(ramp(t, 0.2, 0.9))} face="worried" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
        </>
      ),
    },
  ],
});
