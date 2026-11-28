# Production Slate Queue (7 Shorts — Current Framework)

Build order: **ALL InThisTown → Explainer → ServerLore**, one short at a time. Hold the ALL-IN-ONE ZIP until all 7 are complete and verified.

1. **[DONE][CODE REMASTERED — AUDIO+TIMING PENDING GITHUB ACTIONS] `in-this-town-everyone-got-one-extra-life`** (`in-this-town`, short cut) — *"In This Town, Everyone Got One Extra Life — Except Me."*
   - Hook: Sunlit cliff town; 3 kids jump off 20-block clocktower → Totems of Undying burst gold/green; Leo has zero + blue Water Bucket.
   - Clues: Dad has bandaged left hand + cracked gold Totem wing in glass jar; Mr. Vex sells fake wooden Totems for 50 emeralds (gold paint washes off with Water Bucket).
   - Climax & Payoff: 30 kids jump off 40-block cliff → Leo MLG Water Bucket clutch saves all 30 → Mr. Vex jumps with his own fake into muddy pig pen → Dad reveals his Totem popped holding 2-year-old Leo → town switches to Water Buckets.
2. **[DONE][CODE REMASTERED — AUDIO+TIMING PENDING GITHUB ACTIONS] `in-this-town-nobody-eats-the-honey`** (`in-this-town`, short cut) — *"In This Town, Nobody Eats the Honey."*
   - Hook: Bee hovers between kid's spoon and 400 glowing named honey jars.
   - Clues & Mechanics: Bees follow poppies, campfire smoke calms harvest, classroom says "sorry" to a bee, sting poisons & kills the bee, honey cures poison.
   - Payoff: Kid swats bee, gets poisoned, mayor cures him with jar from his own bee's hive ("SPOON"), his bee doesn't fly home at dusk ("Mine didn't."), town plants 400 flowers and says "Sorry."
3. **[DONE][CODE REMASTERED — AUDIO+TIMING PENDING GITHUB ACTIONS] `in-this-town-nobody-is-allowed-to-be-first`** (`in-this-town`, short cut) — *"In This Town, Nobody Is Allowed To Be First."*
   - Hook: Teller at doorway, everyone standing behind him.
   - Payoff: Shy friend who always goes second wasn't shy—he was scared too; founder's skeleton in cave ("Don't go first") reveals the rule was 100 years of grief/fear.
4. **[DONE][CODE REMASTERED — AUDIO+TIMING PENDING GITHUB ACTIONS] `shrinkflation-explained-using-minecraft`** (`explainer`) — *"Shrinkflation, Explained Using Minecraft."*
   - Hook / Loop: Felint opens `SAME PRICE: 5 EMERALDS!` cake box at Sterling's Bakery → 1 tiny slice inside.
   - Beats: 7-slice cake for 5 emeralds → ingredient costs jump → 8 emeralds kills sales → Sterling drops back to 5 emeralds, shrinks cake 7→5→3→1 in a taller "NEW LOOK!" box → Balance scale + grocery bridge + debate-bait seamless Frame-0 loop.
5. **[DONE][CODE REMASTERED — AUDIO+TIMING PENDING GITHUB ACTIONS] `rules-explained-using-minecraft`** (`explainer`) — *"Rules, Explained Using Minecraft."*
   - Hook / Loop: RuleBoard with 1 rule; 100 players + Griefer breaks spawn chest → RuleBoard flips 1→2→3→100 rules → Balance scale (1 Griefer vs 99 chests) → teacher/classroom real-world bridge + debate-bait seamless Frame-0 loop.
6. **[DONE][CODE REMASTERED — AUDIO+TIMING PENDING GITHUB ACTIONS] `the-player-who-kept-asking-where-his-house-was`** (`server-lore`) — *"The Player Who Kept Asking Where His House Was"*
   - Hook: 72-year-old Arthur asks `<Arthur> hey guys... which house is mine?` (40th time); mocked as fake noob.
   - Payoff: IRL desk sticky note `FIND THE BLUE ROOF` (grandson Sam built it) → bully Rex covers roof in cobble → Owner finds OpenBookPage → 25 players build blue lantern road + Lodestone + 27 Enchanted Compasses named `HOME` → Sam joins the game.
7. **[DONE][CODE REMASTERED — AUDIO+TIMING PENDING GITHUB ACTIONS] `the-player-who-never-sleeps`** (`server-lore`) — *"The Player Who Never Sleeps"*
   - Hook: Never used a bed in 200 days; called "the vampire"; fights off phantoms every night so his little brother (scared of the dark) stays safe.
   - Payoff: Mocked & logs off → Owner rallies server → 50 beds in one room → `<Player> I'm not alone anymore.` → sleeps for the first time in 200 days.

## Production status (2026-11-28, verified by code audit — do not trust earlier [DONE] claims)

- **Framework fixes verified in code:** cam.ts distance floors lowered (close-ups 2.2–3.5 m legal), `handheld: 0.01` engine default, direction-report gates updated (<0.25 m dead-tripod threshold, pose caps cheer/wave/point ≤4), entry docs restored to MASTERPROMPT-first + reference-film apprenticeship, CRITIQUE-V4 + SMALL-MODEL-RENDER-GUIDE distance contradictions fixed, tts.yml duplicate-env YAML bug fixed.
- **7 shorts re-directed & gate-checked:** pose spam fixed in `the-player-who-never-sleeps` (cheer 7→2, wave 6→3, +3 motivated walks = 23% locomotion) and `the-player-who-kept-asking-where-his-house-was` (cheer 7→3); all 7 audio lines uncommented in film.tsx.
- **Remaining:** run `tts.yml` ×7 on GitHub (TTS + forced alignment + mix → artifact), commit artifacts, then `render.yml` ×7. Blocked only by GitHub account billing hold (Actions disabled account-wide; clear it at https://github.com/settings/billing, then dispatch).
