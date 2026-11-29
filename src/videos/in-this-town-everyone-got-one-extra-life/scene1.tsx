import {
  Creeper,
  Leo,
  PLACE,
  Player,
  TotemBurst,
  TotemOfUndying,
  Villager,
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
const SCH_X = 16.5;
const SCH_Z = 14.5;

export const scene1 = storyScene(timing, {
  id: "scene1",
  title: "Clocktower Hook & Totem Gags",
  shots: [
    {
      cue: "1.tower",
      ...cam.push({ on: at(V, 0, 9.5, -9.2), dist: 8.2, to: 6.9, yaw: 14, pitch: -16, fov: 44 }),
      zone: "village",
      shake: 0.022,
      note: "Dynamic push-in up toward the sunlit clocktower as three kids sprint to the front parapet holding golden Totems while villagers stroll below.",
      stage: (t) => {
        const s = ease(ramp(t, 0, 1.4));
        const lifeAt = wordAt("1.tower", "life");
        const lift = ease(ramp(t, Math.max(0.2, lifeAt - 0.15), lifeAt + 0.25));
        const bg1 = moveBetween(at(V, -1.6, 0, -1.7), at(V, -0.9, 0, -1.7), t, 0, 1.2);
        return (
          <>
            {[-1.15, 0, 1.15].map((kx, i) => (
              <Player
                key={i}
                who={[1, 3, 4][i]}
                scale={0.82}
                position={at(V, kx, 11.0 + hop(t, lifeAt + i * 0.08, 0.35, 0.28), -11.6 + s * 2.4)}
                rotationY={0}
                animation={s < 0.85 ? "run" : "cheer"}
                blendTo="run"
                blend={s < 0.85 ? 1 : lift}
                animDistance={s * 2.4}
                face="grin"
                time={t + i * 0.14}
              >
                <TotemOfUndying position={[0, -0.06, 0.24]} scale={0.95} mode="gold" />
              </Player>
            ))}
            <Villager position={bg1.position} rotationY={bg1.rotationY} walk={bg1.animDistance} lookAt={at(V, 0, 11.5, -9.0)} />
          </>
        );
      },
    },
    {
      cue: "1.burst",
      ...cam.track({
        from: at(V, 0, 10.6, -7.2),
        to: at(V, 0, 2.2, -3.6),
        sideDist: 8.2,
        lead: 0.9,
        height: 1.5,
        fov: 44,
      }),
      zone: "village",
      impacts: [{ at: 0.28, amp: 0.06, dur: 0.3 }],
      shake: 0.022,
      note: "Three laughing kids launch cleanly OUTWARD off the clocktower parapet (well clear of the stone wall) in parabolic dive arcs.",
      stage: (t) => {
        const fall = ease(ramp(t, 0, 1.35));
        // Parabolic launch clear of the clocktower front wall (wall ends at z = -8.5)
        const z = -8.1 + fall * 4.5;
        const arcY = 11.0 + Math.sin(fall * Math.PI) * 1.1 - fall * fall * 10.2;
        return (
          <>
            {[-1.35, 0, 1.35].map((kx, i) => (
              <Player
                key={i}
                who={[1, 3, 4][i]}
                scale={0.82}
                position={at(V, kx, Math.max(0.35, arcY + i * 0.35), z + i * 0.15)}
                rotationY={0}
                animation="fall"
                blendTo="cheer"
                blend={Math.min(1, fall * 1.4)}
                face="grin"
                time={t + i * 0.18}
              >
                <TotemOfUndying position={[0, 0.04, 0.24]} scale={1.0} mode="gold" />
              </Player>
            ))}
          </>
        );
      },
    },
    {
      cue: "1.pop",
      ...cam.sweep({ on: at(V, 0, 1.3, -3.6), dist: 6.4, distTo: 5.4, fromYaw: -22, toYaw: 20, pitch: 11, fov: 44 , ease: "inOutCubic"}),
      zone: "village",
      impacts: [{ at: Math.max(0.1, wordAt("1.pop", "burst")), amp: 0.06, dur: 0.3 }],
      note: "Golden Totems burst into green-and-gold sparks on 'burst' as all three kids rebound and high-five.",
      stage: (t) => {
        const popAt = wordAt("1.pop", "burst");
        const p = ramp(t, Math.max(0.05, popAt - 0.1), popAt + 0.95);
        const bounce = hop(t, Math.max(0.05, popAt - 0.05), 1.35, 0.65);
        const landBlend = ease(ramp(t, popAt + 0.2, popAt + 0.55));
        return (
          <>
            <TotemBurst position={at(V, -1.45, 0.6, -3.6)} progress={p} />
            <TotemBurst position={at(V, 0, 0.6, -3.4)} progress={p} />
            <TotemBurst position={at(V, 1.45, 0.6, -3.6)} progress={p} />
            {[-1.45, 0, 1.45].map((kx, i) => (
              <Player
                key={i}
                who={[1, 3, 4][i]}
                scale={0.82}
                position={at(V, kx, bounce, -3.6)}
                rotationY={kx < 0 ? 0.25 : kx > 0 ? -0.25 : 0}
                animation="cheer"
                blendTo="fall"
                blend={landBlend}
                lookAt={at(V, 0, 1.3, 2.0)}
                face="grin"
                time={t + i * 0.15}
              />
            ))}
          </>
        );
      },
    },
    {
      cue: "1.zero",
      ...cam.front({ actor: at(V, 0, 0, 2.2), dist: 4.4, to: 3.6, fov: 40, screenOffset: [0, 0.06] , ease: "inOutCubic"}),
      zone: "village",
      hud: { banner: { text: "0 EXTRA LIVES", color: "#ff4f42" } },
      note: "Push-in front shot on Leo stepping forward and shrugging with empty hands as 'zero' lands, while two kids walk past behind him.",
      stage: (t) => {
        const zeroAt = wordAt("1.zero", "zero");
        const w = moveBetween(at(V, 0, 0, 0.9), at(V, 0, 0, 2.2), t, 0, Math.max(0.5, zeroAt));
        const shrugK = ease(ramp(t, zeroAt - 0.1, zeroAt + 0.25));
        const bg = moveBetween(at(V, -1.8, 0, -1.5), at(V, 2.2, 0, -1.5), t, 0, 2.0);
        return (
          <>
            <Leo
              position={w.position}
              rotationY={0}
              animation={w.moving ? "walk" : "shrug"}
              blendTo="idle"
              blend={w.moving ? 1 : shrugK}
              animDistance={w.animDistance}
              face={t > zeroAt ? "sad" : "uneasy"}
              lookAt={at(V, 0, 1.4, 7.0)}
              time={t}
            />
            <Player
              who={3}
              scale={0.82}
              position={bg.position}
              rotationY={bg.rotationY}
              animation={bg.moving ? "walk" : "idle"} blendTo="idle" blend={ease(ramp(t, 1.55, 1.8))}
              animDistance={bg.animDistance}
              face="grin"
              time={t}
            />
          </>
        );
      },
    },
    {
      cue: "1.bucket",
      ...cam.sweep({ on: at(V, 0, 1.15, 2.2), dist: 3.26, distTo: 2.67, fromYaw: 18, toYaw: -18, pitch: 10, fov: 40 , ease: "inOutSine"}),
      zone: "village",
      note: "Leo turns slightly and lifts his detailed iron Water Bucket right on 'bucket' with a wry look.",
      stage: (t) => {
        const buckAt = wordAt("1.bucket", "bucket");
        const lift = ease(ramp(t, Math.max(0.1, buckAt - 0.2), buckAt + 0.2));
        return (
          <Leo
            position={at(V, 0, hop(t, buckAt, 0.16, 0.26), 2.2)}
            rotationY={mixAngle(-0.22, 0.18, lift)}
            animation="hold"
            blendTo="idle"
            blend={lift}
            face={t > buckAt ? "smile" : "neutral"}
            lookAt={at(V, 0, 1.25, 6.2)}
            time={t}
          >
            <WaterBucket position={[0, -0.04, 0.26]} scale={1.1} />
          </Leo>
        );
      },
    },
    {
      cue: "2.stairs",
      ...cam.sweep({
        on: at(V, SCH_X, 2.6, SCH_Z + 2.5),
        dist: 8.6,
        distTo: 7.4,
        fromYaw: -18,
        toYaw: 20,
        pitch: 8,
        fov: 44,
        ease: "linear"}),
      zone: "village",
      shake: 0.022,
      note: "Completely unobstructed view of the 2-story brick schoolhouse: a kid dives out the 2nd-story window and pops a Totem instead of using the wooden stairs.",
      stage: (t) => {
        const leapAt = wordAt("2.stairs", "stairs");
        const f = ease(ramp(t, 0.08, Math.max(0.75, leapAt)));
        const popP = ramp(t, Math.max(0.65, leapAt - 0.1), leapAt + 0.8);
        const y = 3.8 + Math.sin(f * Math.PI) * 0.9 - f * f * 3.8;
        const z = SCH_Z + 2.45 + f * 3.0;
        const landK = ease(ramp(t, leapAt, leapAt + 0.3));
        return (
          <>
            <Player
              who={4}
              scale={0.82}
              position={at(V, SCH_X, Math.max(0, y), z)}
              rotationY={0}
              animation={f < 0.92 ? "fall" : "cheer"}
              blendTo="fall"
              blend={f < 0.92 ? 1 : landK}
              face="grin"
              time={t}
            >
              {f < 0.9 ? <TotemOfUndying position={[0, 0, 0.24]} scale={0.95} mode="gold" /> : null}
            </Player>
            <TotemBurst position={at(V, SCH_X, 0.55, SCH_Z + 5.45)} progress={popP} />
          </>
        );
      },
    },
    {
      cue: "2.mail",
      ...cam.track({
        from: at(V, -3.2, 0, 15.0),
        to: at(V, 3.2, 0, 15.0),
        sideDist: 6.2,
        lead: 0.9,
        height: 2.1,
        fov: 44,
      }),
      zone: "village",
      impacts: [{ at: 0.28, amp: 0.06, dur: 0.3 }],
      note: "Wide-open south plaza: mailman casually strides right through the glowing Lava Fountain, hopping out on 'shortcuts' in a Totem burst.",
      stage: (t) => {
        const lavaAt = wordAt("2.mail", "lava");
        const w = moveBetween(at(V, -3.2, 0, 15.0), at(V, 3.2, 0, 15.0), t, 0, 1.55);
        const popP = ramp(t, Math.max(0.35, lavaAt - 0.1), lavaAt + 0.85);
        return (
          <>
            <Player
              who={5}
              scale={0.95}
              position={[w.position[0], w.position[1] + hop(t, lavaAt, 0.6, 0.4), w.position[2]]}
              rotationY={w.rotationY}
              animation={w.moving ? "walk" : "idle"} blendTo="idle" blend={ease(ramp(t, 1.55, 1.8))}
              animDistance={w.animDistance}
              face="grin"
              lookAt={at(V, 4.0, 1.4, 17.0)}
              time={t}
            />
            <TotemBurst position={at(V, 0, 0.95, 15.0)} progress={popP} />
          </>
        );
      },
    },
    {
      cue: "2.baker",
      ...cam.twoShot({ a: at(V, -2.0, 0, 6.5), b: at(V, 1.4, 0, 6.5), dist: 5.6, to: 4.8, height: 1.5, fov: 44 }),
      zone: "village",
      impacts: [{ at: Math.max(0.4, wordAt("2.baker", "Creeper")), amp: 0.06, dur: 0.28 }],
      note: "Baker marches up and pokes a Creeper right on 'Creeper', popping a green-gold Totem burst and bouncing backward grinning.",
      stage: (t) => {
        const pokeAt = wordAt("2.baker", "Creeper");
        const w = moveBetween(at(V, -2.2, 0, 6.5), at(V, 0.05, 0, 6.5), t, 0, Math.max(0.55, pokeAt - 0.15));
        const pokeK = ease(ramp(t, pokeAt - 0.15, pokeAt + 0.15));
        const popP = ramp(t, pokeAt, pokeAt + 0.85);
        const recoil = ease(ramp(t, pokeAt + 0.05, pokeAt + 0.45)) * 1.1;
        return (
          <>
            <Player
              who={6}
              scale={0.95}
              position={[w.position[0] - recoil, hop(t, pokeAt, 0.55, 0.36), w.position[2]]}
              rotationY={Math.PI / 2}
              animation={w.moving ? "walk" : t > pokeAt + 0.15 ? "cheer" : "point"}
              blendTo="walk"
              blend={w.moving ? 1 : pokeK}
              animDistance={w.animDistance}
              face="grin"
              lookAt={at(V, 1.35, 1.2, 6.5)}
              time={t}
            />
            <Creeper position={at(V, 1.35, hop(t, pokeAt, 0.25, 0.25), 6.5)} rotationY={-Math.PI / 2} />
            <TotemBurst position={at(V, 0.7, 0.75, 6.5)} progress={popP} />
          </>
        );
      },
    },
  ],
});
