import {
  BadgePop,
  CherryCabinMap,
  Clock3AM,
  FloatingHeart,
  HouseLivingRoomMap,
  ServerCrowd,
  ServerPlayer,
  cam,
  ease,
  ramp,
  storyScene,
  wordClock,
} from "../../../Topics/ServerLore";
import { Block, Sign, Vox, moveBetween } from "../../engine";
import type { Timing, Vec3 } from "../../engine";
import timingJson from "./timing.json";

export {
  BadgePop,
  Block,
  CherryCabinMap,
  Clock3AM,
  FloatingHeart,
  HouseLivingRoomMap,
  ServerCrowd,
  ServerPlayer,
  Sign,
  Vox,
  cam,
  ease,
  moveBetween,
  ramp,
  storyScene,
};

export { PhantomMob, DiamondSword, MinecraftBed, FiftyBedsHall } from "./parts";

export const timing = timingJson as unknown as Timing;
export const wordAt = wordClock(timing);

export const PLACE = {
  /** Cherry Blossom SMP Cabin where Big Brother guards Little Brother from Phantoms all night. */
  cabin: [0, 0, 0] as Vec3,
  /** Warm IRL House Living Room showing the little brother afraid of the dark. */
  irl: [72, 0, 0] as Vec3,
  /** Grand 50-Bed Server Sleep Hall built by the whole SMP community. */
  hall: [0, 0, 72] as Vec3,
};

export const at = (base: Vec3, x: number, y: number, z: number): Vec3 => [base[0] + x, base[1] + y, base[2] + z];

/** Smooth single-arc hop height starting at `atSec`, lasting `dur` seconds, peaking at `height` meters. */
export const hop = (t: number, atSec: number, height = 0.36, dur = 0.32): number => {
  const k = Math.max(0, Math.min(1, (t - atSec) / dur));
  return k <= 0 || k >= 1 ? 0 : Math.sin(k * Math.PI) * height;
};

/** Shortest-path angle interpolation from `a` to `b` by factor `k` in 0..1. */
export const mixAngle = (a: number, b: number, k: number): number => {
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return a + d * Math.max(0, Math.min(1, k));
};
