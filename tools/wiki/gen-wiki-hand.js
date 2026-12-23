// Hand-written guide pages, filled with live counts from the game data
const fs = require('fs'), path = require('path');
const [, , GAME, OUT] = process.argv;
const LOADER = require('path').join(__dirname, 'load-game.js');
const ctx = require(LOADER)(GAME);
const D = ctx.__D;
const skills = D.SKILL_ROADMAP.filter(s => s.implemented);
const bosses = D.ACTIONS.combat.filter(m => m.category === 'Bosses').length;
const mobs = D.ACTIONS.combat.filter(m => m.category !== 'Bosses' && m.category !== 'Quest Bosses').length;
const PLAY = 'https://uselesstechsupport.github.io/idle-skiller/idle-game.html';
const W = (n, b) => fs.writeFileSync(path.join(OUT, n.replace(/ /g, '-') + '.md'), b.trim() + '\n');

W('Home', `# IdleWright Wiki

IdleWright is a free idle RPG that runs in your browser. Train **${skills.length} skills**, fight **${mobs} monsters** and **${bosses} bosses**, finish **${D.QUEST_DATA.length} quests**, collect pets, cards and party hats — and keep progressing while you're away.

### ▶ [Play now in your browser](${PLAY})

> 🎄 **The Christmas Update is here!** Save Christmas from Krampus, pull crackers for party hats, and try the brand-new **Cartomancy** skill. See [[What's New|Whats New]] and the [[Christmas Event]].

---

## Start here

| Page | What's in it |
|---|---|
| [[Getting Started]] | Your first hour: characters, saving, offline progress, the interface |
| [[Skills]] | All ${skills.length} skills at a glance, with links to every skill page |
| [[Combat]] | Styles, food, and every monster with its drops |
| [[Bosses]] | All ${bosses} bosses: stats, special attacks and full drop tables |
| [[Quests]] | All ${D.QUEST_DATA.length} quests: requirements, hand-ins and rewards |
| [[Cartomancy]] | The new card-collecting skill |
| [[Pets]] · [[Skillcapes]] | Every pet and cape with its unique perk |
| [[Shops and Upgrades]] | Every shop, the Legacy Exchange and house upgrades |
| [[Progression]] | Long-term goals: capes, achievements, Legacy Shards, collection log |
| [[What's New|Whats New]] | Everything in the latest update |

---

## At a glance

- **${skills.length} skills** — Gathering, Artisan, Combat and Support
- **0.6-second ticks** — and online play now matches offline progress exactly
- **Offline progress** for up to 12 hours (more with upgrades)
- **Autosave** every 10 seconds; export and import your character any time
- **Normal** and **Hardcore** characters, up to 5 save slots
- **10 colour themes**, including the Christmas theme with falling snow
- Every item has a hover tooltip
- A **character avatar** that wears your gear, with a hand-drawn sprite for every pet

_Numbers on this wiki come straight from the game's data. XP rates are base values before bonuses._
`);

W('Getting Started', `# Getting Started

## Playing

Open the game in any modern browser: **[Play now](${PLAY})**. Nothing to install. You can also download \`idle-game.html\` from the [repository](https://github.com/UselessTechSupport/idle-skiller) and open it locally, or play the IdleWright app.

## Characters

You can have up to **5 character slots** (👤 Characters). When creating one, choose:

| Mode | When you die in combat |
|---|---|
| **Normal** | You retreat with full HP. No penalty. |
| **Hardcore** | The character dies permanently. (The Lich Familiar pet can save you once every 10 minutes.) |

## Your first hour

1. **Woodcutting** and **Mining** are the easiest starts — click a skill on the left, then an action.
2. Upgrade your **axe** and **pickaxe** on their skill pages as soon as you can.
3. Smelt ores into bars (**Smithing**), cook fish (**Cooking**), and keep some food for combat.
4. Try **Combat** on goblins and cows. Eat food to heal — or unlock auto-eat later.
5. Open the **Quests** tab. *A Frostbitten Christmas* only needs Woodcutting 15, Cooking 25 and Crafting 20!

## Saving and offline progress

- The game **autosaves every 10 seconds** and when you close the page.
- When you come back, you get up to **12 hours** of progress for whatever you were doing, plus a summary of what you earned. Pets and Cartomancy cards can drop offline too.
- **Export** your character (👤 Characters) to back it up or move it to another device; **Import** it there.

## The interface

| Area | What it does |
|---|---|
| **Left** | All ${skills.length} skills with levels. Click one to open it. |
| **Middle** | The selected skill: progress bar, actions, and skill-specific panels. Hover anything for a tooltip. |
| **Right** | Log, then tabs: **Status** (your character avatar, equipment, prayers), **Activities** (farming, Slayer, summoning, clues), **Items** (inventory — click a category header to collapse it), **Quests**. |
| **Top** | Shop, Characters, Achievements, Log and Settings. |

## Your character

The **Status** tab shows your character wearing everything you have equipped — every helmet, armour piece, weapon, cape, amulet, ring and ammo type has its own look, and higher tiers get fancier. Your equipped **pet** sits beside you, each with its own drawing. Don't want it? **Settings → Show character avatar**.

## Useful settings

- **Theme** — 10 themes; Christmas is the default this season.
- **Hide locked actions** / **Hide unaffordable** — shorten long action lists.
- **Hide outdated tiers** — hides gear recipes you've outgrown (Smithing goes from 128 to about 33 actions at 99).
- **Show character avatar** — turn the Status-tab character on or off.
- **Collapsible inventory** — click any category header in the Items tab, or use Collapse all / Expand all.
- **What's new** — reopen the latest update notes.
`);

W('Progression', `# Progression

## Levels

Skills cap at 99, 110 or 120. XP keeps counting up to **virtual level 150**, shown as e.g. \`130/99\`.

## Skillcapes

Level 99 in a skill unlocks its cape (99,000 coins) — each with a unique perk. The **Max cape** needs 99 in all ${skills.length} skills and combines every perk. See [[Skillcapes]].

## Quests

${D.QUEST_DATA.length} quests unlock bosses, new training methods and permanent bonuses — for example +10% crop growth (Roots of the Old Grove) or +5% Smithing and Mining speed (The Cold Forge). See [[Quests]].

## Pets

${D.PETS.length} pets, each with a unique perk. Skilling pets have a 1 in 5,000 chance per action; boss pets drop from bosses. See [[Pets]].

## Cartomancy

Collect a card for every skill, combine them up to rank III and build a deck of up to 12 passive bonuses with set bonuses. See [[Cartomancy]].

## Legacy Shards

From level 70 in a skill, every action can drop Legacy Shards. Spend them in the **Legacy Exchange** (Shop) on permanent XP, speed, drop-rate and offline upgrades — and on the T99/T100 tool charms. See [[Shops and Upgrades]].

## Archaeology perks

Completed artefact collections unlock perks such as +2% all XP, faster skills, or (Sunken Observatory) a longer offline cap and better pet odds. See [[Archaeology]].

## Achievements

${D.ACHIEVEMENTS.length} achievements across skills, total level, combat, Slayer and special goals. Some grant small permanent bonuses.

## Collection log

Every boss, openable, clue tier and pet group has a collection log page — including Christmas crackers and the Astral Warden.
`);

W('_Sidebar', `**[[Home]]** · **[▶ Play](${PLAY})**

**[[Getting Started]]**
**[[What's New|Whats New]]**
**[[🎄 Christmas Event|Christmas Event]]**

**Reference**
- [[Skills]]
- [[Combat]]
- [[Bosses]]
- [[Quests]]
- [[Pets]]
- [[Skillcapes]]
- [[Shops and Upgrades]]
- [[Progression]]

` + ['gathering', 'artisan', 'combat', 'support'].map(t => `**${D.TYPE_LABEL[t]}**\n` + skills.filter(s => s.type === t).map(s => `- [[${s.name}]]`).join('\n')).join('\n\n') + '\n');
console.log('hand-written pages written');
