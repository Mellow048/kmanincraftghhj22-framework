import {
  CitizenLead,
  EliteLead,
  ExplainerCrowd,
  Griefer,
  LOOP_CAM,
  PLACE,
  RuleBoard,
  SpawnChest,
  at,
  cam,
  moveBetween,
  storyScene,
  timing,
  ease,
  ramp,
  hop,
} from "./kit";

const S = PLACE.spawn;

export const scene1 = storyScene(timing, {
  id: "scene1",
  title: "RuleBoard Hook, 100 Players & Spawn Chest Smash",
  shots: [
    {
      cue: "      cue: "1.hook",
      ...LOOP_CAM,
      zone: "spawn",
      hud: { banner: { text: "RULE #1: PLAY NICE", color: "#55ff55" } },
      note: "Exact Frame-0 LOOP_CAM sweeping across the clean wooden RuleBoard at Server Spawn.",
      stage: (t) => (
        <>
          <RuleBoard position={at(S, 0, 1.8, -2.6)} mode="order" width={2.8} height={1.4} />
          <CitizenLead variant="leo" nameTag="Felint" position={at(S, -1.8, 0, -1.2)} rotationY={0.4} animation="wave" blendTo="idle" blend={ease(ramp(t, 0.1, 0.5))} face="grin" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
          <EliteLead variant="pres" nameTag="Mod" position={at(S, 1.8, 0, -1.2)} rotationY={-0.4} animation="wave" face="smile" time={t} />
        </>
      ),
    },
    {
      cue: "      cue: "1.board",
      ...cam.front({ actor: at(S, 0, 0, -2.0), dist: 3.6, to: 3.0, fov: 42, screenOffset: [0, 0.06] , ease: "inOutCubic"}),
      zone: "spawn",
      note: "Clean front look at the single-rule board standing beside the shared wooden spawn chest.",
      stage: (t) => (
        <>
          <RuleBoard position={at(S, 0, 1.8, -2.6)} mode="order" width={2.8} height={1.4} />
          <SpawnChest position={at(S, 0, 0.04, -0.4)} />
        </>
      ),
    },
    {
      cue: "      cue: "1.server",
      ...cam.streetOverview({ from: at(S, 0, 0, 10.5), to: at(S, 0, 0, 5.2), on: at(S, 0, 1.2, 0), height: 4.5, fov: 46 }),
      zone: "spawn",
      hud: { counter: { label: "ONLINE NOW", from: 1, to: 100, startAt: 0.05, dur: 1.1, color: "#55ff55" } },
      note: "Wide crane over the bright Server Spawn filled with friendly players waving.",
      stage: (t) => (
        <>
          <SpawnChest position={at(S, 0, 0.04, -0.4)} />
          <CitizenLead variant="leo" nameTag="Felint" position={at(S, -1.6, hop(t, 0.32, 0.24, 0.34), 1.2)} rotationY={0.2} animation="cheer" blendTo="idle" blend={ease(ramp(t, 0.08, 0.5))} face="grin" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
          <ExplainerCrowd
            positions={[at(S, -3.2, 0, 2.2), at(S, 1.6, 0, 1.4), at(S, 3.2, 0, 2.0), at(S, 0, 0, 2.8)]}
            rotationY={0}
            animation="cheer"
            face="grin"
            time={t}
          />
        </>
      ),
    },
    {
      cue: "      cue: "1.griefer",
      ...cam.track({ from: at(S, -4.5, 0, 2.0), to: at(S, -1.2, 0, 0.2), sideDist: 4.8, lead: 0.9, height: 1.6, fov: 42 }),
      zone: "spawn",
      hud: { chat: [{ text: "Griefer joined the game", color: "#ffdd57" }] },
      impacts: [{ at: 0.28, amp: 0.06, dur: 0.3 }],
      note: "Griefer struts into Server Spawn with a sly grin staring straight at the shared chest.",
      stage: (t) => {
        const w = moveBetween(at(S, -4.5, 0, 2.0), at(S, -1.2, 0, 0.2), t, 0, 1.35);
        return (
          <>
            <SpawnChest position={at(S, 0, 0.04, -0.4)} />
            <Griefer position={w.position} rotationY={w.rotationY} animation={w.moving ? "walk" : "idle"} blendTo="idle" blend={ease(ramp(t, 1.55, 1.8))} animDistance={w.animDistance} face="smug" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
          </>
        );
      },
    },
    {
      cue: "      cue: "1.break",
      ...cam.front({ actor: at(S, -1.1, 0, 0.2), dist: 3.4, to: 2.75, fov: 40, screenOffset: [0, 0.06] , ease: "inOutSine"}),
      zone: "spawn",
      impacts: [{ at: 0.28, amp: 0.06, dur: 0.3 }],
      note: "Close front shot on Griefer cracking his knuckles with mischievous intent.",
      stage: (t) => (
        <>
          <SpawnChest position={at(S, 0, 0.04, -0.4)} />
          <Griefer position={at(S, -1.1, 0, 0.2)} rotationY={0.4} animation="press" face="smug" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
        </>
      ),
    },
    {
      cue: "      cue: "2.chest",
      ...cam.sweep({ on: at(S, 0, 0.9, -0.4), dist: 4.4, distTo: 3.78, fromYaw: -22, toYaw: 20, pitch: 8, fov: 42 , ease: "inOutCubic"}),
      zone: "spawn",
      look: "overworld-night",
      hud: { stamp: { text: "SMASHED!", color: "#ff3b30", at: 1.25, angle: -10 } },
      impacts: [{ at: 1.2, amp: 0.06, dur: 0.3 }],
      note: "Night one: Griefer creeps up to the shared spawn chest and smashes it wide open into scattered planks and diamond gear.",
      stage: (t) => {
        const w = moveBetween(at(S, -4.2, 0, 1.9), at(S, -1.1, 0, -0.2), t, 0.05, 1.15);
        return (
          <>
            <SpawnChest position={at(S, 0, 0.04, -0.4)} broken={t > 1.2} />
            <Griefer position={w.position} rotationY={w.rotationY} animation={w.moving ? "creep" : "push"} animDistance={w.animDistance} face="grin" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
          </>
        );
      },
    },
    {
      cue: "      cue: "2.lose",
      ...cam.twoShot({ a: at(S, -1.4, 0, 0.6), b: at(S, 1.4, 0, 0.6), dist: 5.2, to: 4.42, height: 1.5, fov: 44 }),
      zone: "spawn",
      look: "overworld-day",
      note: "Ninety-nine players log back on and gasp over the shattered empty spawn chest.",
      stage: (t) => (
        <>
          <SpawnChest position={at(S, 0, 0.04, -0.4)} broken />
          <CitizenLead variant="leo" nameTag="Felint" position={at(S, -1.4, hop(t, 0.32, 0.24, 0.34), 0.6)} rotationY={0.8} animation="panic" blendTo="idle" blend={ease(ramp(t, 0.12, 0.5))} face="surprised" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
          <ExplainerCrowd positions={[at(S, 1.4, 0, 0.6), at(S, 2.5, 0, 1.4)]} rotationY={-0.8} animation="panic" face="sad" time={t} />
        </>
      ),
    },
    {
      cue: "      cue: "2.same",
      ...cam.front({ actor: at(S, -1.4, 0, 0.6), dist: 2.8, to: 2.25, fov: 42, screenOffset: [0, 0.06] , ease: "linear"}),
      zone: "spawn",
      note: "Felint shrugs at the lens: same server, same chest—so what just happened?",
      stage: (t) => (
        <>
          <SpawnChest position={at(S, 0, 0.04, -0.4)} broken />
          <CitizenLead variant="leo" nameTag="Felint" position={at(S, -1.4, 0, 0.6)} rotationY={0} animation="shrug" blendTo="idle" blend={ease(ramp(t, 0.15, 0.6))} face="uneasy" time={t} headYaw={Math.sin(t * 2.0) * 0.14} />
        </>
      ),
    },
  ],
});
