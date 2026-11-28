import type React from "react";
import { Dust, EmeraldPyramid, Glow, GodRay, LightPool, Tree, Zone } from "../../engine";
import {
  Block,
  ClockTower,
  GlassJarWing,
  LavaFountain,
  MuddyPigPen,
  PLACE,
  PlainsVillageMap,
  Room,
  ShopStand,
  Sign,
  TotemOfUndying,
  Vox,
  Water,
} from "./kit";

/**
 * 4-Zone World for "In This Town, Everyone Got One Extra Life — Except Me":
 * - `village`: Sunlit Plains Village + Clocktower + clear south-plaza Lava Fountain + clear meadow 2-story Schoolhouse
 * - `home`: Warm indoor Room with wooden staircase & Glass Jar shelf placed cleanly LEFT of the window (zero glare)
 * - `shop`: Mr. Vex's shiny Totem Shop + 3D stepped Emerald Block Pyramid vault + back shed puddle
 * - `canyon`: 40-block Cliff Jump ridge with overhead arch sign (never blocks faces) + stepped canyon ledges + Muddy Pig Pen
 */
export const World: React.FC = () => (
  <>
    {/* ZONE 1: SUNLIT PLAINS VILLAGE + CLOCKTOWER + LAVA FOUNTAIN + SCHOOLHOUSE */}
    <Zone name="village">
      <group position={PLACE.village}>
        <PlainsVillageMap position={[0, 0, 0]} />
        <ClockTower position={[0, 0, -10.5]} />
        {/* Lava Fountain in wide-open south plaza (clear of all PlainsVillageMap huts) */}
        <LavaFountain position={[0, 0, 15.0]} />
        <GodRay position={[0, 5.5, -4.0]} width={3.6} height={11} color="#fff2c8" opacity={0.11} />
        <LightPool position={[0, 0.02, 1.5]} width={7} depth={7} color="#ffeab3" opacity={0.14} />
        <Glow position={[0, 1.0, 15.0]} size={1.6} color="#ff7a29" opacity={0.26} />
        <Dust count={48} position={[0, 2.5, 0]} area={[16, 5, 16]} color="#fff3d6" opacity={0.35} />
        {/* 2nd-story Brick Schoolhouse in completely open SE meadow [16.5, 0, 14.5] facing +Z */}
        <group position={[16.5, 0, 14.5]}>
          <Vox kind="bricks" position={[0, 3.0, 0]} size={[6.4, 6.0, 4.6]} />
          <Vox kind="darkPlanks" position={[0, 6.25, 0]} size={[7.0, 0.5, 5.2]} />
          {/* 2nd-story open window with sill */}
          <Block position={[0, 4.1, 2.34]} size={[1.9, 1.7, 0.12]} color="#1b2433" />
          <Vox kind="planks" position={[0, 3.22, 2.42]} size={[2.2, 0.16, 0.24]} />
          {/* Ground-floor wooden double door */}
          <Vox kind="darkPlanks" position={[0, 1.15, 2.34]} size={[1.5, 2.3, 0.12]} />
          <Sign title="SCHOOL" position={[0, 5.45, 2.38]} width={2.8} height={0.62} />
          {/* Wooden outdoor stairs descending along the right side */}
          {[0, 1, 2, 3, 4].map((s) => (
            <Vox key={s} kind="planks" position={[3.8, 0.25 + s * 0.5, 2.2 - s * 0.72]} size={[1.25, 0.5, 0.74]} />
          ))}
        </group>
      </group>
    </Zone>

    {/* ZONE 2: WARM HOME INTERIOR WITH STAIRS & GLASS JAR SHELF (LEFT OF WINDOW, ZERO GLARE) */}
    <Zone name="home">
      <group position={PLACE.home}>
        <Room at={[0, 0, 0]} night={false} />
        {/* Wooden staircase along left wall */}
        {[0, 1, 2, 3, 4].map((s) => (
          <Vox key={s} kind="planks" position={[-2.0, 0.25 + s * 0.5, 1.4 - s * 0.75]} size={[1.1, 0.5, 0.75]} />
        ))}
        {/* Oak shelf mounted on back wall cleanly LEFT of window (x = -0.85, z = -2.18) */}
        <Vox kind="darkPlanks" position={[-0.85, 1.65, -2.18]} size={[1.8, 0.14, 0.56]} />
        <GlassJarWing position={[-0.85, 1.72, -2.18]} scale={1.15} />
        <Glow position={[-0.85, 1.98, -2.18]} size={0.65} color="#ffd859" opacity={0.22} />
        <LightPool position={[0.4, 0.02, 0.6]} width={4.2} depth={4.2} color="#ffdfb0" opacity={0.16} />
        {/* Dining table */}
        <Vox kind="planks" position={[0.4, 0.45, 0.6]} size={[2.2, 0.9, 1.2]} />
      </group>
    </Zone>

    {/* ZONE 3: MR. VEX'S TOTEM SHOP + 3D STEPPED EMERALD PYRAMID VAULT + BACK SHED PUDDLE */}
    <Zone name="shop">
      <group position={PLACE.shop}>
        <Vox kind="grass" position={[0, -0.25, 0]} size={[48, 0.5, 48]} />
        <Block position={[0, 0.02, 2.0]} size={[16.0, 0.04, 12.0]} color="#c9ba8e" />
        {/* Main Totem Shop Stand */}
        <ShopStand position={[0, 0, -2.2]} title="TOTEMS 50E" awningColor="#6b2896" itemColor="#f2c636" />
        <TotemOfUndying position={[-0.75, 1.12, -2.2]} scale={0.95} mode="gold" />
        <TotemOfUndying position={[0.75, 1.12, -2.2]} scale={0.95} mode="gold" />
        {/* 3D Stepped Emerald Block Pyramid Vault (matches reference wealth display!) */}
        <group position={[5.8, 0, -2.8]}>
          <EmeraldPyramid position={[0, 0, 0]} layers={4} blockSize={0.86} />
          <Sign title="6,000 EMERALDS" position={[0, 4.15, 0]} width={3.6} height={0.68} />
        </group>
        {/* Back shed + puddle where Leo discovers carved oak wood under the paint */}
        <group position={[-7.6, 0, -3.0]}>
          <Vox kind="darkPlanks" position={[0, 1.6, 0]} size={[4.6, 3.2, 3.8]} />
          <Vox kind="planks" position={[0, 3.35, 0]} size={[5.0, 0.3, 4.2]} />
          <Block position={[0, 1.1, 1.95]} size={[1.4, 2.2, 0.1]} color="#291d14" />
          {/* Shallow rain puddle clearly outside shed door */}
          <Water position={[0.2, 0.04, 3.4]} size={[3.2, 0.06, 2.4]} />
        </group>
        <Tree position={[-12.5, 0, -7.0]} height={5.2} />
        <Tree position={[12.0, 0, -7.5]} height={4.9} />
      </group>
    </Zone>

    {/* ZONE 4: 40-BLOCK CANYON CLIFF + STEPPED LEDGES + OVERHEAD ARCH SIGN + MUDDY PIG PEN */}
    <Zone name="canyon">
      <group position={PLACE.canyon}>
        {/* Deep canyon stone floor (top y = 0.0) */}
        <Vox kind="stone" position={[0, -0.4, 0]} size={[56, 0.8, 56]} />
        {/* Towering 20m cliff wall rising cleanly on the -Z side (z from -18 to -6, top y = 20.0) */}
        <Vox kind="stone" position={[0, 9.75, -12.0]} size={[34.0, 19.5, 12.0]} />
        {/* Stepped rock strata & ledges on cliff face for real Minecraft canyon depth */}
        <Vox kind="cobble" position={[-9.5, 14.0, -5.6]} size={[7.0, 3.0, 1.0]} />
        <Vox kind="cobble" position={[10.5, 9.5, -5.6]} size={[6.5, 3.5, 1.0]} />
        <Vox kind="stoneBrick" position={[-12.0, 5.0, -5.4]} size={[5.5, 4.0, 1.2]} />
        {/* Grass cliff top cap (bottom y = 19.5, top y = 20.0) */}
        <Vox kind="grass" position={[0, 19.75, -12.0]} size={[34.0, 0.5, 12.0]} />
        {/* Cliff-top trees framing the horizon */}
        <Tree position={[-12.5, 20.0, -11.5]} height={4.8} />
        <Tree position={[12.5, 20.0, -11.5]} height={5.0} />
        {/* Side canyon walls & boulders framing depth */}
        <Vox kind="stone" position={[-20.5, 8.0, 2.0]} size={[6.0, 16.0, 34.0]} />
        <Vox kind="stone" position={[20.5, 8.0, 2.0]} size={[6.0, 16.0, 34.0]} />
        <Vox kind="cobble" position={[-11.0, 1.2, 5.5]} size={[3.2, 2.4, 2.8]} />
        <Vox kind="cobble" position={[13.5, 1.0, -2.5]} size={[2.8, 2.0, 2.6]} />
        {/* Tall overhead wooden arch for CLIFF JUMP sign (y = 24.1, posts at x = ±5.6 — NEVER blocks a single kid's face!) */}
        <Vox kind="darkPlanks" position={[-5.6, 22.1, -6.5]} size={[0.32, 4.2, 0.32]} />
        <Vox kind="darkPlanks" position={[5.6, 22.1, -6.5]} size={[0.32, 4.2, 0.32]} />
        <Vox kind="darkPlanks" position={[0, 24.1, -6.5]} size={[11.6, 0.3, 0.32]} />
        <Sign title="CLIFF JUMP" position={[0, 24.1, -6.32]} width={4.2} height={0.82} />
        {/* Muddy Pig Pen on the canyon floor to the right for Mr. Vex's karma */}
        <MuddyPigPen position={[8.0, 0, 2.5]} />
      </group>
    </Zone>
  </>
);
