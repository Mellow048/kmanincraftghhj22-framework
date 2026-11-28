import React from "react";
import { Block, Vox, Water } from "../../engine";
import type { Vec3 } from "../../engine";

/**
 * Detailed Minecraft Totem of Undying (gold, carved oak wood, or peeling paint).
 * Built with authentic stepped head, brow, emerald eyes, terraced wings, and waist band.
 */
export const TotemOfUndying: React.FC<{
  position?: Vec3;
  rotationY?: number;
  scale?: number;
  mode?: "gold" | "wood" | "peeling";
}> = ({ position = [0, 0, 0], rotationY = 0, scale = 1, mode = "gold" }) => {
  const goldMain = "#f4c834";
  const goldBright = "#ffe26a";
  const goldShade = "#cfa01e";
  const woodMain = "#9e7242";
  const woodDark = "#78512a";

  const headCol = mode === "wood" ? woodMain : goldMain;
  const torsoCol = mode === "wood" || mode === "peeling" ? woodMain : goldMain;
  const wingCol = mode === "gold" ? goldBright : woodDark;
  const trimCol = mode === "wood" ? woodDark : goldShade;
  const eyeCol = mode === "wood" ? "#3d2712" : "#2be866";
  const glow = mode === "gold" ? 0.24 : 0;

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Crown & head block */}
      <Block position={[0, 0.36, 0]} size={[0.18, 0.06, 0.1]} color={trimCol} />
      <Block position={[0, 0.25, 0]} size={[0.26, 0.18, 0.11]} color={headCol} emissive={headCol} emissiveIntensity={glow} />
      {/* Brow ridge & nose */}
      <Block position={[0, 0.31, 0.058]} size={[0.22, 0.035, 0.02]} color={trimCol} />
      <Block position={[0, 0.21, 0.06]} size={[0.055, 0.07, 0.025]} color={trimCol} />
      {/* Emerald eyes */}
      <Block position={[-0.065, 0.26, 0.058]} size={[0.05, 0.045, 0.015]} color={eyeCol} emissive={eyeCol} emissiveIntensity={mode === "gold" ? 0.65 : 0} />
      <Block position={[0.065, 0.26, 0.058]} size={[0.05, 0.045, 0.015]} color={eyeCol} emissive={eyeCol} emissiveIntensity={mode === "gold" ? 0.65 : 0} />
      {/* Torso & crossed robe arms */}
      <Block position={[0, 0.05, 0]} size={[0.19, 0.22, 0.1]} color={torsoCol} emissive={mode === "gold" ? goldMain : undefined} emissiveIntensity={glow * 0.6} />
      <Block position={[0, 0.09, 0.054]} size={[0.16, 0.05, 0.02]} color={trimCol} />
      <Block position={[0, -0.06, 0]} size={[0.13, 0.07, 0.09]} color={trimCol} />
      {/* Terraced outstretched wings */}
      <Block position={[-0.17, 0.14, 0]} size={[0.15, 0.09, 0.075]} color={wingCol} emissive={mode === "gold" ? wingCol : undefined} emissiveIntensity={glow * 0.5} />
      <Block position={[-0.22, 0.18, 0]} size={[0.08, 0.06, 0.065]} color={trimCol} />
      <Block position={[0.17, 0.14, 0]} size={[0.15, 0.09, 0.075]} color={wingCol} emissive={mode === "gold" ? wingCol : undefined} emissiveIntensity={glow * 0.5} />
      <Block position={[0.22, 0.18, 0]} size={[0.08, 0.06, 0.065]} color={trimCol} />
    </group>
  );
};

/** Green-and-gold Totem of Undying pop particle burst. */
export const TotemBurst: React.FC<{ position: Vec3; progress: number }> = ({ position, progress }) => {
  if (progress <= 0 || progress >= 1) return null;
  const p = progress;
  const spread = 0.4 + p * 2.4;
  const fade = Math.max(0, 1 - p);
  const dirs: Vec3[] = [
    [1, 0.9, 0.4], [-1, 1.1, 0.3], [0.5, 1.4, -0.9], [-0.6, 0.7, -1],
    [0.9, 0.3, -0.7], [-0.9, 1.3, 0.8], [0, 1.7, 0.5], [0.4, 0.5, 1.1],
    [-0.4, 1.5, -0.4], [1.1, 1.1, -0.2], [-1.2, 0.6, -0.5], [0.7, 1.6, 0.7],
  ];
  return (
    <group position={position}>
      {dirs.map((d, i) => (
        <Block
          key={i}
          position={[d[0] * spread, d[1] * spread + 0.35, d[2] * spread]}
          size={[0.18 * fade + 0.04, 0.18 * fade + 0.04, 0.18 * fade + 0.04]}
          color={i % 2 === 0 ? "#4be86b" : "#ffdb4d"}
          emissive={i % 2 === 0 ? "#35d455" : "#ffca28"}
          emissiveIntensity={0.45 * fade}
          castShadow={false}
        />
      ))}
    </group>
  );
};

/** Detailed 3D voxel Iron Water Bucket with tapered walls, dark iron rim bands, arched handle, and bright blue water. */
export const WaterBucket: React.FC<{
  position?: Vec3;
  rotationY?: number;
  scale?: number;
}> = ({ position = [0, 0, 0], rotationY = 0, scale = 1 }) => (
  <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
    {/* Tapered iron base + body */}
    <Block position={[0, 0.05, 0]} size={[0.24, 0.1, 0.24]} color="#8f98a3" metalness={0.4} roughness={0.45} />
    <Block position={[0, 0.17, 0]} size={[0.3, 0.16, 0.3]} color="#c4ccd6" metalness={0.35} roughness={0.4} />
    {/* Dark iron reinforcing rim */}
    <Block position={[0, 0.27, 0]} size={[0.33, 0.045, 0.33]} color="#7a8490" metalness={0.45} roughness={0.4} />
    {/* Bright blue water filling the open top */}
    <Block position={[0, 0.296, 0]} size={[0.25, 0.022, 0.25]} color="#2da4ff" emissive="#1a7ee0" emissiveIntensity={0.28} />
    <Block position={[-0.04, 0.308, 0.03]} size={[0.08, 0.008, 0.06]} color="#9be0ff" castShadow={false} />
    {/* Arched iron handle (left post, right post, top bar) */}
    <Block position={[-0.17, 0.34, 0]} size={[0.03, 0.14, 0.03]} color="#6b7480" />
    <Block position={[0.17, 0.34, 0]} size={[0.03, 0.14, 0.03]} color="#6b7480" />
    <Block position={[0, 0.41, 0]} size={[0.37, 0.035, 0.035]} color="#9aa4b0" />
  </group>
);

/** Expanding MLG Water Bucket splash pool + spray droplets. */
export const WaterSplashPool: React.FC<{
  position?: Vec3;
  progress: number;
  maxRadius?: number;
}> = ({ position = [0, 0, 0], progress, maxRadius = 6.5 }) => {
  if (progress <= 0) return null;
  const r = Math.min(maxRadius, 0.8 + progress * (maxRadius - 0.8));
  const sprayP = Math.min(1, progress * 1.4);
  const sprayFade = Math.max(0, 1 - sprayP);
  return (
    <group position={position}>
      <Water position={[0, 0.04, 0]} size={[r * 2, 0.06, r * 2]} />
      {sprayFade > 0.05
        ? [-1.8, -1.0, 0.9, 1.8, -1.3, 1.3, 0, -0.5].map((dx, i) => (
            <Block
              key={i}
              position={[
                dx * (0.6 + sprayP * 1.8),
                0.35 + Math.sin(sprayP * Math.PI) * (2.1 + (i % 3) * 0.55),
                (i % 2 === 0 ? 1 : -1) * (0.5 + sprayP * 1.6),
              ]}
              size={[0.24, 0.24, 0.24]}
              color={i % 2 === 0 ? "#6ec6ff" : "#e8f7ff"}
              opacity={0.88 * sprayFade}
              transparent
              castShadow={false}
            />
          ))
        : null}
    </group>
  );
};

/** Glass jar on the home shelf holding Dad's cracked gold Totem wing. */
export const GlassJarWing: React.FC<{ position?: Vec3; scale?: number }> = ({
  position = [0, 0, 0],
  scale = 1,
}) => (
  <group position={position} scale={scale}>
    <Vox kind="darkPlanks" position={[0, 0.03, 0]} size={[0.4, 0.06, 0.4]} />
    <Vox kind="planks" position={[0, 0.48, 0]} size={[0.32, 0.08, 0.32]} />
    <Block position={[0, 0.26, 0]} size={[0.36, 0.4, 0.36]} color="#d8f0ff" opacity={0.32} transparent castShadow={false} />
    {/* Cracked gold Totem wing clearly visible inside */}
    <Block position={[0, 0.23, 0]} rotation={[0.1, 0.25, 0.26]} size={[0.24, 0.14, 0.08]} color="#f4c834" emissive="#e0a81e" emissiveIntensity={0.28} />
    <Block position={[0.03, 0.24, 0.045]} rotation={[0.1, 0.25, -0.4]} size={[0.028, 0.13, 0.012]} color="#2b2012" />
  </group>
);

/** Crisp white bandage wrapped around Dad's left hand/forearm. */
export const Bandage: React.FC<{ position?: Vec3 }> = ({ position = [0, 0, 0] }) => (
  <Block position={position} size={[0.24, 0.28, 0.24]} color="#f0efe9" />
);

/** Blocky pink Minecraft Pig for Mr. Vex's muddy pig pen karma. */
export const PigProp: React.FC<{ position?: Vec3; rotationY?: number }> = ({
  position = [0, 0, 0],
  rotationY = 0,
}) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    {[-0.2, 0.2].map((lx) =>
      [-0.32, 0.32].map((lz) => (
        <Block key={`${lx}_${lz}`} position={[lx, 0.18, lz]} size={[0.18, 0.36, 0.18]} color="#e898a8" />
      )),
    )}
    <Block position={[0, 0.56, 0]} size={[0.62, 0.46, 0.96]} color="#f2a8b8" />
    <Block position={[0, 0.68, 0.62]} size={[0.48, 0.46, 0.44]} color="#f4b2c0" />
    <Block position={[0, 0.6, 0.86]} size={[0.24, 0.16, 0.08]} color="#e0889c" />
    <Block position={[-0.14, 0.74, 0.845]} size={[0.08, 0.08, 0.01]} color="#1b1b1b" />
    <Block position={[0.14, 0.74, 0.845]} size={[0.08, 0.08, 0.01]} color="#1b1b1b" />
  </group>
);

/** Grounded 14-block Stone-Brick Clocktower with open front parapet for the bright daylight Hook. */
export const ClockTower: React.FC<{ position?: Vec3 }> = ({ position = [0, 0, 0] }) => (
  <group position={position}>
    {/* Stone base (bottom 0.0, top 11.0) */}
    <Vox kind="stoneBrick" position={[0, 5.5, 0]} size={[4.0, 11.0, 4.0]} />
    {/* Timber belfry posts (bottom 11.0, top 13.6) */}
    {[-1.7, 1.7].map((x) =>
      [-1.7, 1.7].map((z) => (
        <Vox key={`${x}_${z}`} kind="darkPlanks" position={[x, 12.3, z]} size={[0.45, 2.6, 0.45]} />
      )),
    )}
    {/* Hanging golden bell */}
    <Block position={[0, 12.4, 0]} size={[0.9, 1.0, 0.9]} color="#f2c438" emissive="#d9a01c" emissiveIntensity={0.18} />
    {/* Stepped dark-oak roof cap */}
    <Vox kind="darkPlanks" position={[0, 13.9, 0]} size={[4.6, 0.6, 4.6]} />
    <Vox kind="darkPlanks" position={[0, 14.5, 0]} size={[2.8, 0.6, 2.8]} />
    {/* Clock face mounted flush on front wall (z = 2.0) */}
    <Block position={[0, 8.8, 2.05]} size={[1.9, 1.9, 0.1]} color="#e8e2d0" />
    <Block position={[0, 9.08, 2.11]} size={[0.12, 0.68, 0.02]} color="#1c1c1e" />
    <Block position={[0.28, 8.8, 2.11]} size={[0.58, 0.12, 0.02]} color="#1c1c1e" />
  </group>
);

/** Stone-brick Lava Fountain for the Mailman shortcut gag. */
export const LavaFountain: React.FC<{ position?: Vec3 }> = ({ position = [0, 0, 0] }) => (
  <group position={position}>
    <Vox kind="stoneBrick" position={[0, 0.35, -1.3]} size={[3.0, 0.7, 0.4]} />
    <Vox kind="stoneBrick" position={[0, 0.35, 1.3]} size={[3.0, 0.7, 0.4]} />
    <Vox kind="stoneBrick" position={[-1.3, 0.35, 0]} size={[0.4, 0.7, 2.2]} />
    <Vox kind="stoneBrick" position={[1.3, 0.35, 0]} size={[0.4, 0.7, 2.2]} />
    <Vox kind="lava" position={[0, 0.28, 0]} size={[2.2, 0.54, 2.2]} emissive="#ff5a14" emissiveIntensity={0.55} />
  </group>
);

/** Fenced Muddy Pig Pen at the canyon base for Mr. Vex's instant karma. */
export const MuddyPigPen: React.FC<{ position?: Vec3 }> = ({ position = [0, 0, 0] }) => (
  <group position={position}>
    <Block position={[0, 0.04, 0]} size={[5.4, 0.08, 4.6]} color="#543c26" />
    <Vox kind="planks" position={[0, 0.5, -2.35]} size={[5.6, 0.9, 0.2]} />
    <Vox kind="planks" position={[0, 0.5, 2.35]} size={[5.6, 0.9, 0.2]} />
    <Vox kind="planks" position={[-2.75, 0.5, 0]} size={[0.2, 0.9, 4.5]} />
    <Vox kind="planks" position={[2.75, 0.5, 0]} size={[0.2, 0.9, 4.5]} />
    <PigProp position={[-1.2, 0.08, -0.6]} rotationY={0.5} />
    <PigProp position={[1.3, 0.08, 0.4]} rotationY={-0.8} />
    <PigProp position={[-0.2, 0.08, 1.1]} rotationY={2.4} />
  </group>
);
