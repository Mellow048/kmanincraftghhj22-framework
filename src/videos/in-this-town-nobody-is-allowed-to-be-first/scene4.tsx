import {
  FounderCrest,
  HandTorch,
  PLACE,
  Teller,
  at,
  cam,
  moveBetween,
  storyScene,
  timing,
  ease,
  ramp,
  hop,
} from "./kit";

const V = PLACE.village;
const C = PLACE.cave;

export const scene4 = storyScene(timing, {
  id: "scene4",
  title: "The Founder's Cave & 100 Years of Fear",
  shots: [
    {
      cue: "      cue: "5.dusk",
      ...cam.front({ actor: at(V, 0, 0, -9.2), dist: 2.8, to: 2.25, fov: 42, screenOffset: [0, 0.06] , ease: "linear"}),
      zone: "village",
      look: "overworld-sunset",
      note: "At golden dusk, Teller lights an oak torch and faces the dark cave entrance alone.",
      stage: (t) => (
        <Teller position={at(V, 0, 0, -9.2)} rotationY={0} animation="point" blendTo="idle" blend={ease(ramp(t, 0.12, 0.52))} face="brave" time={t} headYaw={Math.sin(t * 2.0) * 0.14}>
          <HandTorch position={[0, 0.02, 0.24]} scale={1.1} />
        </Teller>
      ),
    },
    {
      cue: "      cue: "5.step",
      ...cam.track({ from: at(V, 0, 0, -9.2), to: at(V, 0, 0, -12.0), sideDist: 5.0, lead: 0.9, height: 1.6, fov: 42 }),
      zone: "village",
      look: "overworld-sunset",
      note: "Nobody stands ahead of him—Teller takes the brave first step straight into the cave mouth.",
      stage: (t) => {
        const w = moveBetween(at(V, 0, 0, -9.2), at(V, 0, 0, -12.0), t, 0, 1.4);
        return (
          <Teller position={w.position} rotationY={w.rotationY} animation={w.moving ? "walk" : "idle"} blendTo="idle" blend={ease(ramp(t, 1.55, 1.8))} animDistance={w.animDistance} face="brave" time={t} headYaw={Math.sin(t * 2.0) * 0.14}>
            <HandTorch position={[0, 0.02, 0.24]} scale={1.1} />
          </Teller>
        );
      },
    },
    {
      cue: "      cue: "5.dark",
      ...cam.track({ from: at(C, 0, 0, 4.5), to: at(C, 0, 0, -1.5), sideDist: 2.6, lead: 0.9, height: 1.5, fov: 44 }),
      zone: "cave",
      look: "lantern-night",
      note: "Inside the echoing stone tunnel, orange torchlight flickers along the damp walls.",
      stage: (t) => {
        const w = moveBetween(at(C, 0, 0, 4.5), at(C, 0, 0, -1.5), t, 0, 1.5);
        return (
          <Teller position={w.position} rotationY={w.rotationY} animation={w.moving ? "creep" : "idle"} blendTo="idle" blend={ease(ramp(t, 1.55, 1.8))} animDistance={w.animDistance} face="worried" time={t} headYaw={Math.sin(t * 2.0) * 0.14}>
            <HandTorch position={[0, 0.04, 0.26]} scale={1.1} />
          </Teller>
        );
      },
    },
    {
      cue: "      cue: "5.deep",
      ...cam.sweep({ on: at(C, 0, 1.1, -4.8), dist: 2.52, distTo: 2.07, fromYaw: -16, toYaw: 16, pitch: 8, fov: 42 , ease: "inOutSine"}),
      zone: "cave",
      look: "lantern-night",
      impacts: [{ at: 0.28, amp: 0.06, dur: 0.3 }],
      note: "Deep inside the chamber, Teller freezes as his boot bumps against old bones. Framed from behind on purpose (OTS/POV).",
      stage: (t) => (
        <Teller position={at(C, 0, hop(t, 0.32, 0.24, 0.34), -4.6)} rotationY={Math.PI} animation="scared" blendTo="idle" blend={ease(ramp(t, 0.12, 0.5))} face="surprised" time={t} headYaw={Math.sin(t * 2.0) * 0.14}>
          <HandTorch position={[0, 0.04, 0.26]} scale={1.1} />
        </Teller>
      ),
    },
    {
      cue: "      cue: "5.skel",
      ...cam.sweep({ on: at(C, 0, 0.9, -7.2), dist: 4.0, distTo: 3.44, fromYaw: -20, toYaw: 20, pitch: 8, fov: 40 , ease: "linear"}),
      zone: "cave",
      look: "lantern-night",
      note: "Picture-first reveal: the dusty seated skeleton of the founder slumped beside a rusted pickaxe. Framed from behind on purpose (OTS/POV).",
      stage: (t) => (
        <Teller position={at(C, -1.4, 0, -5.2)} rotationY={Math.PI + 0.4} animation="idle" blendTo="lookAround" blend={ease(ramp(t, 0.2, 0.9))} face="surprised" time={t} headYaw={Math.sin(t * 2.0) * 0.14}>
          <HandTorch position={[0, 0.04, 0.26]} scale={1.1} />
        </Teller>
      ),
    },
    {
      cue: "      cue: "5.carve",
      ...cam.sweep({ on: at(C, 0, 2.2, -8.3), dist: 2.66, distTo: 2.18, fromYaw: 18, toYaw: -18, pitch: 4, fov: 38 , ease: "outCubic"}),
      zone: "cave",
      look: "lantern-night",
      hud: { banner: { text: "DON'T GO FIRST", color: "#ffdd57" } },
      note: "Carved deep into the back stone wall above the skeleton: DON'T GO FIRST.",
      stage: (t) => (
        <Teller position={at(C, -1.2, 0, -5.8)} rotationY={Math.PI + 0.25} animation="reach" blendTo="idle" blend={ease(ramp(t, 0.12, 0.52))} face="worried" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
      ),
    },
    {
      cue: "      cue: "5.banner",
      ...cam.front({ actor: at(C, 0, 0, -6.4), dist: 3.4, to: 2.89, fov: 38, screenOffset: [0, 0.06] }),
      zone: "cave",
      look: "lantern-night",
      note: "Teller lifts the faded golden Founder Crest gleaming in the torchlight.",
      stage: (t) => (
        <Teller position={at(C, 0, 0, -5.8)} rotationY={0} animation="reach" blendTo="idle" blend={ease(ramp(t, 0.1, 0.52))} face="surprised" time={t} headYaw={Math.sin(t * 2.0) * 0.14}>
          <FounderCrest position={[0, 0.04, 0.26]} scale={1.2} />
        </Teller>
      ),
    },
    {
      cue: "      cue: "5.truth",
      ...cam.sweep({ on: at(C, 0, 1.1, -6.8), dist: 4.4, distTo: 3.78, fromYaw: -18, toYaw: 18, pitch: 10, fov: 42 , ease: "inOutCubic"}),
      zone: "cave",
      look: "lantern-night",
      hud: { filter: "sepia", banner: { text: "100 YEARS AGO", color: "#ffdd57" } },
      note: "Sepia flashback: the town's founder had walked into this cave first a century ago. Framed from behind on purpose (OTS/POV).",
      stage: (t) => (
        <Teller position={at(C, -1.2, 0, -5.4)} rotationY={Math.PI + 0.3} animation="idle" blendTo="lookAround" blend={ease(ramp(t, 0.2, 0.9))} face="sad" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
      ),
    },
    {
      cue: "      cue: "5.never",
      ...cam.heroLow({ on: at(C, 0, 1.2, -7.2), dist: 4.2, yaw: 14, fov: 42 }),
      zone: "cave",
      look: "lantern-night",
      hud: { filter: "sepia" },
      impacts: [{ at: 0.28, amp: 0.06, dur: 0.3 }],
      note: "Collapsed boulders trapped the founder inside so he never returned to the village. Framed from behind on purpose (OTS/POV).",
      stage: (t) => (
        <Teller position={at(C, 1.2, 0, -5.2)} rotationY={Math.PI - 0.3} animation="idle" blendTo="lookAround" blend={ease(ramp(t, 0.2, 0.9))} face="sad" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
      ),
    },
    {
      cue: "      cue: "5.fear",
      ...cam.front({ actor: at(C, 0, 0, -5.4), dist: 2.8, to: 2.25, fov: 40, screenOffset: [0, 0.06] , ease: "inOutCubic"}),
      zone: "cave",
      look: "lantern-night",
      hud: { counter: { label: "PASSED DOWN", from: 1, to: 100, suffix: " YEARS", startAt: 0.08, dur: 1.25, color: "#ffdd57" } },
      note: "The rule was never a law—just a hundred years of grief and fear passed down.",
      stage: (t) => (
        <Teller position={at(C, 0, 0, -5.4)} rotationY={0} animation="idle" blendTo="lookAround" blend={ease(ramp(t, 0.2, 0.9))} face="brave" time={t} headYaw={Math.sin(t * 2.0) * 0.14}>
          <FounderCrest position={[0, 0.04, 0.26]} scale={1.15} />
        </Teller>
      ),
    },
  ],
});
