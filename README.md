# IdleWright

A 2D single-player idle/incremental game inspired by classic idle RPG gameplay.

**Legal notice:** IdleWright is an independent, non-commercial project. Not affiliated with or endorsed by Jagex Ltd.

Built as a single self-contained HTML file — open it in a browser and play, no build step required.

## Origin

IdleWright started as a spare-time project built entirely through vibe coding — I'm not a programmer, just someone who kept throwing ideas at an AI and seeing what stuck. I was taking work courses in my downtime and needed something to tinker with between sessions.

The game itself is rooted in years of RuneScape and idle game obsession. I wanted something that felt like those games — skills, grinding, progression — but was mine to shape. One HTML file, no frameworks, no build step. If it runs in a browser, that's enough.

## How to play

Open `idle-game.html` in any modern browser. That's it.

Progress is saved automatically every 10 seconds to `localStorage`. Offline gains are applied when you reopen the file (capped at 12 hours).

Up to 5 named characters are supported. Use the **👤 Characters** button to switch slots, rename, or delete characters. **Export** copies a character to your clipboard (or downloads a `.json` file) for backup or transfer to another device; **Import** accepts that same text or file to create a new slot.

When creating a new character, choose between **Normal** (death restores HP and resets combat — no penalty) or **Hardcore** (one life only — if HP hits 0, the character is permanently dead and cannot be played again). Dead Hardcore characters remain in the list as a tombstone showing their final total level.

## Current state

**All 27 skills implemented.** The game is actively in development.

### Implemented skills

#### Gathering

| Skill | Max Lv | Actions | Notes |
|---|---|---|---|
| Woodcutting | 110 | 11 trees (Tree → Starbark, lv 105) | Tool upgrades (bronze axe → T100); bird's nest bonus drops |
| Mining | 110 | 13 rocks (Copper → Worldcore + Rune essence) | Tool upgrades (bronze pickaxe → T100); geode bonus drops |
| Fishing | 99 | 16 fish (Shrimps → Sailfish) | Tool upgrades (rod → Abyssal Rod); Kraken's Beak (capped at 1; blocked once Dragon Rod built) + Map to the Deep rare drops |
| Farming | 120 | 7 herb seeds + 6 tree seeds | Background skill — two independent patches (herb + tree); herb patch grows in 5 min, harvest 3–15 herbs; tree patch grows in 1–12 hours (acorn → elder, Farming lv 15–90 required), harvest 3–15 logs; auto-replant and auto-harvest toggles on both patches (auto-harvest fires one full growth cycle after the patch is ready, so timing is always consistent); XP = seed tier × qty harvested; speed up herb patch with Herb Patch upgrade |
| Hunter | 99 | 17 actions | Bird Snare (raw bird meat), Deadfall (swifttail fur → Hunter Leather via Crafting), Box Trap (chinchompas), Net Trap (salamander weapons), Pitfall (panther pelt / jaguar fur / phantom pelt / apex pelt); **passive impling spawns** (1% per trap action, tier scales with hunter level — Baby lv17, Earth lv36, Eclectic lv50, Nature lv62, Dragon lv83, Kingly lv91); all 6 jar types openable for loot; **Sabre jaguar tooth** (1/1000 from Sabre jaguar pitfall); **Phantom Wolf** (lv90) and **Apex Phantom** (lv97) — new high-level pitfalls dropping phantom/apex pelts for lv84-96 Crafting armor; **Phantom claw** (1/500 from phantom wolf — fast 3-tick melee weapon, lv80 req); **Phantom fang** (1/1000 from apex phantom — crafted into **Phantom hunter's cape** at lv94 Crafting: range+10, +3% drop rate, Natural Predator passive: 3% chance per combat kill to spawn an impling jar) |
| Divination | 99 | 10 wisps + 54 transmutations + 14 magic weapons | Gathers energy; transmutes logs/ores/fish/gems up one tier; 10% breakdown chance → divine dust; **channel energy into logs** to craft magic weapons — 7 wands (1H, 3-tick, lv1–80) + 7 staffs (2H, 4-tick, lv1–80); top tier magic_wand (+42 mage, 8% bonus hit) and magic_staff (+55 mage, 5% bonus hit) |

#### Artisan

| Skill | Max Lv | Actions | Notes |
|---|---|---|---|
| Smithing | 110 | 11 bar types (Bronze → Worldcore) + generated armour/weapons + 6 arrowhead tiers + 10 crossbow brace tiers | Consumes ores; bars feed tool upgrades, arrowhead smithing (1 bar → 15 arrowheads, Bronze–Rune), and crossbow brace smithing (2 bars → 1 brace, Bronze–Elder rune); batch crafting |
| Firemaking | 110 | 11 log tiers (up to Starbark, lv 105) | Consumes logs for XP only; 15% fire spirit QTE event — catch it for an openable spirit with herb seeds, fire runes, and the rare **Boots of Ash** (feet slot, 3% chance to save a log per burn); burning elder/eternal logs has a 1/300 chance to find a **Phoenix ember** — quest item for Rise of the Phoenix |
| Cooking | 99 | 16 fish | Burn chance 20% → 0% over 10 levels above req; halved by Cooking Range upgrade |
| Fletching | 110 | 78 actions | 10 individual headless arrow actions (Logs → Eternal magic; 15–120 arrows per log; Make 1/5/X/All batch support), unstrung short/long bows, crossbow stocks (each requires a matching crossbow brace smithed from 2 bars), arrow assembly (Bronze–Dragon + **Phoenix arrows** lv80, 15 per phoenix feather), stringing (10 shortbow + 10 longbow tiers), crossbow stringing (10 tiers; all require bowstring from shop); splinter mechanic (20% → 0%); dragon arrowheads drop from drakes |
| Crafting | 110 | 73 actions | Gem cutting (7), jewellery (11 rings + 11 amulets + 2 silver slayer rings), Leather Armour (cowhide from Cows; 1× per piece, 3× body, 2× chaps), Hunter Leather (kebbit + kyatt), Dragonhide (5 tiers), Mage Armour (3 tiers — cloth lv20, splitbark lv55, lunar lv65; materials buyable from Shop); batch crafting; all jewelry has sell prices and unique perks (see tooltips); **Tungsten jewelry** (lv 100–107) — 3 rings + 3 amulets requiring tungsten ingots (+ onyx/hydrix for amulets) with unique combat and skilling perks |
| Herblore | 120 | 22 actions | 6 potion types × 3 tiers (Lesser / Normal / Supreme) + **Master combat potion** (lv 97) + **skilling potions**: Gatherer's draught (lv 102, +10% gathering speed), Artisan's tonic (lv 110, +10% artisan XP), Elixir of Mastery (lv 118, +5% all XP); herbs from Farming; drink from inventory — attack/defence/ranging/magic potions give +5/10/15% combat boost for 5 min; prayer potions restore 25/50/100% of prayer points; summoning potions extend familiar by 2/5/10 min; master combat potion requires 1× each supreme combat potion + burnt food + divine dust + wood pulp — grants +20% all combat stats for 10 min |
| Runecrafting | 110 | 11 rune altars (Air → Soul) + 5 infusions (lv90–110) | Agility bonus speeds up crafting; infuse endgame magic weapons: Stormwing staff (lv90, mage+45, 10% bonus hit) → Venomous staff (lv95, mage+55, venom DoT) → Tremor wand (lv100, mage+65, 20% lifesteal) → Venomous scythe (lv105, mage+72/atk+20, two-handed) → Sovereign wand (lv110, mage+88, 15% bonus hit) |
| Construction | 99 | 10 plank types + 8 furniture actions + 16 permanent upgrades | **Plank-making** (lv1–95, logs → planks); **Furniture** (lv1–97, consumes planks for better XP + sellable items: oak chair → eternal throne); all shop upgrades are level-gated. Upgrades: Sawmill (WC +10%), Cooking Range (halve burn), Furnace (Smithing +10%), Fishing Pier (20% bonus fish), Herb Patch (farm +25%), Altar (2.5× Prayer XP), Study (RC +15%), Workshop (Fletching +10%), Hunting Lodge (2× impling rate), **Dungeon Room** lv70 (+15% Slayer points), Alchemist's Lab (potions last 25% longer), Manor (+5% all XP), **Relic Chamber** lv78 (20% chance for bonus archaeology artifact per dig), **Training Ground** lv85 (combat kills grant 40 Agility XP), Trophy Room (+10% drop rate), **Menagerie** lv92 (10% chance per action for a random charm) |

#### Combat

| Skill | Max Lv | Notes |
|---|---|---|
| Melee | 120 | Primary combat style; trains Attack + Constitution; weapon type matters — lightsword (3-tick, 0.7×, 8% bonus hit), broadsword (4-tick, 1.0×, baseline), 2H sword (5-tick, 1.4×, 10% crushing stun); **unique monster drops**: Makeshift Spear (goblins, 2H, 3-tick 1.0×), Bone Maul (hill giants, 2H, 5-tick 1.65×, 20% stun), Vampiric Edge (vampires, 1H, 4-tick 1.0×, 15% lifesteal); various tier-matched smithed weapons also drop from lower-tier mobs |
| Ranged | 120 | Trains Ranged + Constitution; requires ammo in Ammo slot — arrows (Bronze–Dragon, +1–20 range bonus, 1 consumed per attack) or chinchompas (lv45/55/65, bleed on hit — refreshes, does not stack); shortbow (3-tick, fast) vs longbow (4-tick, 1.2× damage) vs crossbow (4-tick, 1-handed, 15% armour pierce) |
| Magic | 120 | Trains Magic + Constitution; requires a rune loaded in the Ammo slot — each rune defines a spell school with a unique effect: Air (5% bonus hit), Water (5% mob atk reduction), Earth (15% mob dmg reduction), Fire (burn DoT), Mind (20% mob dmg reduction), Cosmic (25% crit ×2), Chaos (40% miss + ×2.5 on hit), Nature (25% root), Law (15% reflect), Death (5% execute at <25% HP), Blood (25% lifesteal), Soul (+20% mob combat stats as flat dmg); Magic cape saves 85% of rune casts |
| Defence | 120 | Gains XP in Defensive mode |
| Constitution | 99 | Starts at lv 10; gains XP on every kill (50% of action XP) |
| Prayer | 99 | Bury bones / use altar (×2.5 or ×3.5 XP), best bone first (Void bones 110 XP → Bones); **Meditate** trains without bones; 16 active prayers across 4 tiers; drain system; protect prayers reduce damage 50% |

**Mobs:** 13 standard + 10 slayer-locked (Scuttling Claw → Void Stalker) + 11 bosses (Goblin King, The Burrower, Void Dragon, Leviathan Kings, Ancient Lich, Commander Solara, General Karg, Void Herald, The Harbinger, **Phoenix**, **Tungsten Titan**)

**Boss special attacks** — each boss has a unique periodic mechanic that fires during the fight: big hit (direct damage spike), prayer drain (strips prayer points), heal (recovers a portion of max HP), or phase transition (heals on reaching an HP threshold and becomes more aggressive). The special attack interval or threshold is defined per-boss.

**Drakes:** Emerald (lv55, green hide), Azure (lv65, blue hide), Crimson (lv72, red hide), Obsidian (lv80, black hide), Gilded (lv87, royal hide) — all drop dragon bones and dragon arrowheads

**Combat level requirements** are recommendations only — all mobs are attackable at any level; a yellow ⚠ Rec. Lv hint appears when below the suggested level. Slayer level requirements still hard-lock slayer monsters.

**Quests (11 total):** All quests are tracked in the dedicated **Quests tab** in the right panel (filter: All / Completed / Not Started).

- **Goblin Diplomacy** — collect a Goblin Diplomatic Note from goblins (1/100, guaranteed at 1000kc), defeat the Goblin King quest boss (one-time) to unlock the Goblin King as a repeatable boss. Track progress in Combat → Quests.
- **Discovering the Lost City** — pickpocket elves (lv 85 Thieving) for a 1/300 chance at a Crystal map fragment; complete via the Quests tab with Agility 70 and Thieving 85 (the fragment is handed in). Reward: unlocks the Crystal Agility Course and crystal tool seed drops.
- **Echoes of the Deep** — collect the Leviathan fang (1/250 from Leviathan Kings) and Solar shard (1/250 from Commander Solara), then defeat the Void Herald quest boss (lv 95, one-time). Reward: unlocks the Void Herald as a farmable lv 90 boss. Void Herald drops the **Herald's amulet** (tri-stat +10 all combat, +3% drop rate) and **Dragonstone charms** for the Void drake pouch (lv 95 Summoning, +15% all XP). Track item progress in Combat → Quests.
- **Rise of the Phoenix** — burn elder or eternal logs (lv 90 Firemaking) for a 1/300 chance at a **Phoenix ember**; defeat the Phoenix quest boss (one-time, lv 70 recommended). Reward: unlocks the Phoenix as a farmable lv 70 boss. Phoenix drops **phoenix feathers** (always, 1–3) used to fletch phoenix arrows, the rare **Phoenix bow** (1/125, range 72, lv 82 req, 1.12× damage), and the **Phoenix Chick** pet (1/500). Track item progress in Combat → Quests.
- **Heart of the Deep** — requires Combat lv 90 and Crafting lv 85; defeat the Tungsten Titan quest boss (one-time). Reward: unlocks the Tungsten Titan as a farmable lv 90 boss which drops **tungsten ingots** (~5% chance); enables crafting of all 6 tungsten jewelry pieces (lv 100–107). Track progress in Combat → Quests.
- **The Smuggler's Ledger** — Thieving 45, Agility 40; hand in 25,000 coins. Reward: Smuggler pickpocket target (Thieving 50, uncut gems) and permanent +5% Thieving XP.
- **Roots of the Old Grove** — Farming 55, Woodcutting 50, Herblore 45; hand in 30 Goldbloom and 50 Maple logs. Reward: permanent +10% crop growth speed and 5 Crimsonherb seeds.
- **The Cold Forge** — Smithing 70, Mining 70, Firemaking 60; hand in 25 Adamant bars, 200 Coal and 50 Yew logs. Reward: permanent +5% Smithing and Mining speed.
- **Song of the Deep Water** — Fishing 80, Cooking 80, Summoning 60; hand in 50 Cooked sharks and 25 Raw great white sharks. Reward: Abyssal Trench (Fishing 95) and Abyssal eels (Cooking 96, heal 80 — best food).
- **The Starbound Expedition** — Archaeology 105, Woodcutting 105, Divination 90; hand in 20 Starbark logs and 100 Incandescent energy. Reward: the **Astral Warden** boss (lv 100), which drops the Astral sigil (1/400; +18/18/18/22, +0.5% Legacy Shard chance).
- 🎄 **A Frostbitten Christmas** — Woodcutting 15, Cooking 25, Crafting 20; hand in 25 Oak logs, 10 Cooked salmon and 5 Gold rings. Reward: Santa hat, 5 Christmas crackers, 25 Mince pies, and **Krampus** — a repeatable lv 40 boss that always drops a Christmas cracker (plus rare Krampus horns and the Snowling pet). Crackers contain one of five coloured party hats, a rare Snow-white party hat or a very rare Golden party hat — and a joke.

#### Support

| Skill | Max Lv | Actions | Notes |
|---|---|---|---|
| Agility | 99 | 7 courses (Verdant Trail → Crystal) | Scaled XP; Danger Trail drops PK coins; Crystal course requires quest + 70 Thieving; bonuses to Thieving pick/lock and Runecrafting speed |
| Thieving | 99 | 27 actions | Pickpocket (15 NPCs: melee, ranged, and mage-themed, catch/stun mechanic) + Locks (6 chests); combat items, seeds, gems, bars, runes, arrows, food, and potions from drops; agility gives extra loot chance; 📋 drop table viewer on all NPCs and chests |
| Slayer | 120 | 6 masters (Aldric → Duroc) | Task assignment system; 2–30 pts/task; kill-tracking per mob; task completion bonus XP; Points Shop in Store menu (6 unlocks: boss tasks, XP boost, **Auto-Task** 350pts, extended tasks, point mastery, skip task); Auto-Task automatically assigns from your chosen master on completion and **auto-switches your active combat target** to the new task mob |
| Dungeoneering | 120 | 3 floor types | Time-based floors; earns tokens; token shop: **17 items** — permanent upgrades (Swift Passage, Token Surplus, Sage's Tome, Bonecrusher, Auto-Eat, Charming Imp, Scroll of Life, Auto-Harvest, Bone Grinder, Lucky Break, Abyssal Focus, Token Mastery, Ring of Kinship) + repeatable consumables (Charm Cask, Dungeon Supply Cache, Mysterious Geode) |
| Archaeology | 120 | 7 dig sites, 21 artefacts (Sunken Observatory, lv 110: offline cap, Legacy Shard and pet-chance perks) | Each tick has a chance to find an artefact early (chance increases at higher-level sites); artefacts grant XP on discovery (1,200–22,000 depending on tier); collecting the full set of an artefact unlocks a permanent passive perk (up to 3 active); perks include XP%, speed%, stat boosts, HP regen |
| Cartomancy | 99 | 8 actions + 29 cards | **New skill.** Press blank cards from planks, then Inscribe them with Divination energy to draw cards; any action in any skill also has a 1-in-1,000 chance to drop that skill's card. One card per skill (speed, XP, damage, regen and more) plus 3 specials (The Fool, The Wild Card, The Star). Combine 3 of a rank into the next (I → II → III). Deck of 5–12 slots (+1 with the cape); set bonuses for 4 cards of a skill type or one of each. Pet: Paper Crane |

#### Combat (continued)

| Skill | Max Lv | Actions | Notes |
|---|---|---|---|
| Summoning | 99 | 20 pouches | Craft pouches from charms (gold/green/crimson/blue) + secondary; charms drop from all combat mobs; 10-min familiar timer; **auto-renew toggle** in the Summoning HUD — when ON, automatically re-summons from inventory when the familiar expires; passive effects: speed, XP, attack accuracy, drop rate, HP regen; Undead Familiars (lv 80–99) replace Necromancy content; **Void drake pouch** (lv 95) requires a Dragonstone charm dropped by the Void Herald boss — grants +15% XP to all skills |

### Engine features

**Core**
- 0.6s game tick
- XP curve: level 2 = 83 XP, level 99 ≈ 13M, level 120 supported
- Training rates scale steeply: ~30–60k XP/hr at level 1, ~200k at level 50, ~600k at level 90+, ~700–900k at level 99–110; applies across all 27 skills including combat (per combat style), summoning, construction, and archaeology
- Autosave every 10 seconds (localStorage + in-memory fallback for sandboxed environments)
- Offline progress — calculates up to 12h of gains on load; "while you were away" popup
- **Drop table viewer** — click 📋 on any combat mob/boss or thieving NPC/chest to see its full drop table (item, quantity range, raw % chance)

**Crafting / production**
- Ingredient system — actions consume items from inventory
- Batch crafting — Make 1 / Make 5 / Make X / Make All buttons on all ingredient-consuming actions (including headless arrows); batch counter shown in progress bar
- Failure mechanics — cooking burns, fletching splinters (both scale 20%→0% over 10 levels); Divination transmutation 10% flat breakdown
- Multi-output actions — single tick can produce varied quantities (e.g. headless arrows)

**Combat**
- HP / Constitution system with per-mob HP values
- 3 combat styles (Melee / Ranged / Magic) + Defensive mode (splits XP with Defence)
- Food queue with configurable auto-eat threshold (unlocked via DG shop); exhausted foods are automatically removed from the queue
- **Auto-drink potions** toggle — when ON, re-drinks the best available matching potion when a combat boost expires
- Active prayer drain system (per-tick drain based on equipped prayers)
- Slayer task kill-tracking with bonus XP on completion

**Progression**
- **Virtual levels** — all skills can accumulate XP up to virtual level 150 (sidebar displays e.g. `130/99`); virtual levels are cosmetic only and do not boost stats or gameplay
- **Skillcapes** — 27 skill-specific capes (level 99 required, 99,000 coins each) with passive perks: gathering/artisan capes give +10% speed or +15% XP; combat capes give damage/defence/regen bonuses; Ranged cape gives 85% chance to save ammo; Magic cape gives 85% chance to save runes; support capes give thematic bonuses (prayer drain reduction, stun reduction, token gain, etc.)
- **Max Cape** — requires level 99 in all 27 skills, costs 10M coins; contains every skillcape perk simultaneously
- **Completionist Cape** — requires virtual level 150 in all implemented skills + all 79 achievements completed; costs 10B coins; contains all skillcape perks + BiS combat stats (ATK/RNG/MAG 80, DEF 120)
- **Pets** — 36 equippable pets (26 from skilling at 1/5000, 10 from bosses at 1/500–1/1000); each has a unique skill-specific mechanic — examples: Beaver (5% double logs), Rock Golem (5% double ore), Gecko (0.5%/action universal impling scouting), Memory Wisp (3% replay last skill's XP), Crafting Imp (8% free craft), Robin (10% double fletching output), Chef Mouse (cooks always yield a burnt food side; burns give double), Fire Sprite (Warm Aura: 2% faster all skills), Herb Frog (3% supreme potion proc), Nimble Cat (30 Constitution XP per Agility lap), Raccoon (10% double pickpocket), Imp (double Slayer task points), Dig Sprite (10% cross-site artifact), Deep Spawn (boss; +10% damage on Slayer task), Phoenix Chick (boss; Phoenix Blessing: 1% chance to bulk-burn up to 50 logs for 90% XP); only one active at a time; tracked in Collection Log
- Tool upgrade shop, Construction upgrades, Dungeoneering token shop — all consolidated inside the 🏪 Shop overlay
- Slayer points shop — 5 permanent unlocks
- Archaeology perk system — up to 3 active perks from artefact restoration
- **Jewelry perk system** — all 24 craftable rings and amulets have unique passive perks (XP boosts, rune save, farm speed, HP regen, prayer drain, dodge, bone XP, slayer kill modifiers); two silver slayer rings (Ring of Haste: 25% double-kill, Ring of Endurance: 25% zero-kill); **tungsten jewelry** (lv 100–107) adds combat perks: counter-strike retaliation, slag curse, ore tier upgrade, incoming damage cap, smithing double, crafting/fletching/runecrafting/divination double

**UI / QoL**
- Mobile-first layout: header collapses to title row + utility buttons + pane switcher; larger touch targets; equipment grid single-column on mobile
- **Mobile app layout** — hamburger (☰) slides in the skills list as a drawer; pane switcher row (▶ Play / ⚔️ Status / 🌿 Activities / 🎒 Items / 📜 Quests) swaps the main content area without scrolling; game log always pinned at top of content area; Activities pane gives direct access to Farming, Summoning, Clues, and Slayer
- **Right panel tab system** — Log pinned to the top of the right panel (always visible); remaining sections grouped into four tabs: Status (Equipment + Prayer), Activities (Farming, Slayer, Summoning, Clues), Items (Inventory), **Quests**; tab choice persists across saves
- Inventory grouped by category — Openable, Equipment, Pets, Food & Potions, Seeds & Herbs, Summoning Pouches, Summoning, Ores & Bars, Logs, Fish, Gems & Hides, Runes & Energy, Ammo, Hunter, Currency, Other
- Equipment panel with 12 slots (Head, Weapon, Offhand, Ammo, Neck, Cape, Ring, Body, Gloves, Legs, Feet, Pet) and live stat totals
- **Item tooltips** — hover any inventory item or equipped slot to see stats, perks, spell school, heal amount, and equip requirements; summoning pouches show effect, familiar duration, activation XP cost, and level requirement; mobile long-press (500ms) triggers the same tooltip
- Prayer HUD in Activities tab
- Settings menu — 10 colour themes (Christmas — the default, with falling snow — plus Dark, Light, Ocean, Dusk, Lavender, Crimson, Midnight, Sunset, Slate), Compact mode, Hide locked actions, **Hide unaffordable** (hides crafting/smithing/herblore/etc. actions where you lack ingredients), configurable log size (up to 200 lines), Replay Tutorial, Debug Tools access; game log persists across reloads
- **What's new screen** — shown once on the first launch after each update, listing everything that changed; reopen any time from Settings → What's new
- **Character avatar** — a layered vector character on the Status tab that wears your equipped gear and shows your pet; every one of the 320 equippable items has a distinct look and all 41 pets have their own vector sprite (shape + material colour + tier detail), it only redraws when your equipment changes, and it can be turned off in Settings → Show character avatar
- **Collapsible inventory categories** — click a category header in the Items tab to fold it (or Collapse all / Expand all); remembered per character
- **Tutorial** — opt-in at character creation (checkbox, on by default); 5-step overlay covering skills, actions, inventory, and next steps; skippable at any time; "First Steps" achievement fires on first completion or skip; replayable from Settings
- Stop button always visible next to action progress bar
- **Achievement system** — 87 achievements across Skills, Total Level, Combat, Slayer, and Special categories; filter by All / Hide Completed / Hide Locked; locked achievements require prerequisites (slayer unlocks, quest completion, etc.); select achievements grant permanent passive bonuses (XP% per skill, speed boosts) shown as green badges on the achievement card
- **Quest log** — dedicated Quests tab listing all quests with lore, skill/item requirements (✅/❌ per requirement), rewards text, and inline "Complete Quest" buttons where applicable; filters: All / Completed / Not Completed
- **Skill icons** — emoji icon prefixed on every skill row in the sidebar
- **Collection Log** — 34 drop sources across 6 categories (Woodcutting, Mining, Fishing, Agility, Hunter, Combat, Bosses, Pets, Clue Scrolls); tracks per-item obtain counts; unobtained items shown greyed; global and per-source progress counters; kill count shown per boss/mob source, opened count per geode/jar/spirit source, completion count per clue tier
- **Smithing tab** grouped into 4 broad sections (Bars / Armour / Weapons / Other) instead of a separate header per metal tier
- **Combat style/subtab buttons** (Melee / Range / Mage, Mobs / Slayer / Bosses / Quests) now styled consistently with the rest of the UI — active state highlighted in green
- **Skill sub-tabs** — multi-category skills (Smithing, Crafting, Fletching, Divination, Hunter, Herblore, Thieving, Runecrafting) now show a tab bar at the top of the action list; clicking a tab shows only that category's actions instead of one long scrollable list
- **Mobile log position** — on mobile (▶ Play pane), the activity log always appears above the active skill panel

**Bonus drops**
- Woodcutting: bird's nests (1%, 4 variants)
- Mining: geodes (5%, 3 tiers up to metamorphic with 1-in-99k hydrix); most common drop is rune essence (25–50 / 50–150 / 150–500 per tier)
- Fishing: Kraken's Beak (1% lv60+), Map to the Deep (1-in-100k lv85+)
- Firemaking: fire spirit QTE event (15% per burn); spirit is openable for herb seeds, fire runes ×15, coins, or rare Boots of Ash (~1 in 100)
- Hunter: passive impling jar (1% per trap action, tier by hunter level; 6 tiers from Baby to Kingly)
- All skills: respective skilling pet (1/5000 per action)
- All bosses: respective boss pet (1/500–1/1000 per kill)
- Drakes (Emerald/Azure/Obsidian): dragon arrowheads (30–50% chance, 3–15 qty; used for dragon arrow assembly in Fletching)

**Deferred mechanics:** PWA manifest + service worker for mobile install

**Bug fixes:**
- Clue scroll drops now correctly fire for all skills — thieving, agility, archaeology, prayer, fletching (headless arrows), and farming previously bypassed the bonus drop check due to early returns in the action completion path.
- Enemy HP bar now correctly depletes as the mob takes damage (was previously filling up instead).
- XP is now correctly granted for all gathering and artisan skills — an undeclared variable in `completeAction` caused a silent crash before `grantXp` could run for any skill that produces an item. Also fixes the Gatherer's Band ring's 10% double-yield perk which was silently non-functional.
- "Hide Completed" filter in the Achievements overlay now works correctly — achievements are checked for completion the moment the overlay opens, so earned achievements are immediately marked and the filter has accurate state to act on.
- All metal-tier equipment (bronze through worldcore) now has sell prices and can be sold from the inventory — prices are generated programmatically from bar prices so they stay consistent as new tiers are added.
- Summoning pouches now craft correctly — three separate code paths that routed summoning through combat logic have been fixed.
- Constitution skill row no longer highlights when training summoning (crafting pouches); only skills that actually receive XP during an action are highlighted.
- Auto-harvest (herb and tree patches) no longer fires immediately on replant — the timer now starts fresh from the moment the new crop is planted.

## Tech stack

Plain HTML + CSS + JavaScript. Single file (~10,000 lines), no dependencies, no build step.

Cross-platform target: PWA first (PC/iOS/Android from browser), then Capacitor for app stores if needed.
