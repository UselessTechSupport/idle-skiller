// Generates the IdleWright GitHub wiki from the game's own data.
// Usage: node gen-wiki.js <idle-game.html> <out-dir>   (see tools/wiki/README.md)
const fs = require('fs'), path = require('path');
const [, , GAME, OUT] = process.argv;
const LOADER = require('path').join(__dirname, 'load-game.js');
const ctx = require(LOADER)(GAME);
const D = ctx.__D;
const PLAY = 'https://uselesstechsupport.github.io/idle-skiller/idle-game.html';
const REPO = 'https://github.com/UselessTechSupport/idle-skiller';

/* ---------- helpers ---------- */
const N = n => Number(n).toLocaleString('en-US');
const secs = t => (t * 0.6).toFixed(1) + 's';
const xphr = (xp, t) => (xp && t) ? N(Math.round(xp * 3600 / (t * 0.6))) : '—';
const pct = v => (Math.round(v * 1000) / 10) + '%';
const odds = c => c >= 1 ? 'Always' : c >= 0.1 ? pct(c) : `1 in ${N(Math.round(1 / c))}`;
const table = (head, rows) => rows.length ? `| ${head.join(' | ')} |\n|${head.map(() => '---').join('|')}|\n` + rows.map(r => `| ${r.map(c => String(c ?? '—').replace(/\|/g, '/').replace(/\n/g, ' ')).join(' | ')} |`).join('\n') + '\n' : '_None._\n';
const pageFile = name => name.replace(/ /g, '-') + '.md';
const link = (name, label) => `[[${label ? label + '|' : ''}${name}]]`;
const pages = {};
const write = (name, body) => { pages[name] = body.trim() + '\n'; };

// item names from every data source
const NAMES = {};
const put = (id, n) => { if (id && n && !NAMES[id]) NAMES[id] = n; };
for (const arr of Object.values(D.ACTIONS)) for (const a of arr){ put(a.item, a.itemName); for (const d of a.drops || []) put(d.item, d.itemName); for (const i of a.ingredients || []) put(i.item, i.name); }
for (const o of Object.values(D.OPENABLE_ITEMS)) for (const r of o.rewards || []) put(r.id, r.name);
for (const arr of Object.values(D.CLUE_REWARDS)) for (const r of arr) put(r.id, r.name);
for (const x of [...D.SKILLCAPES, ...D.PETS, ...D.SHOP_BUY_ITEMS]) put(x.id, x.name);
for (const s of D.COLLECTION_LOG_SOURCES) for (const i of s.items) put(i.id, i.name);
const name = id => NAMES[id] || id.replace(/_/g, ' ').replace(/^./, c => c.toUpperCase());
const ings = a => (a.ingredients || []).map(i => `${i.count}× ${name(i.item)}`).join(', ') || '—';
const out = a => a.item ? `${a.count > 1 ? a.count + '× ' : ''}${name(a.item)}` : '—';
const skillName = id => D.SKILL_BY_ID[id]?.name || id;

const capeOf  = sk => D.SKILLCAPES.find(c => c.skillId === sk);
const petsOf  = sk => D.PETS.filter(p => p.skillId === sk);
const cardOf  = sk => D.CARDS.find(c => c.skillId === sk);

/* ---------- per-skill blurbs ---------- */
const BLURB = {
  woodcutting:'Chop trees for logs — the raw material for Firemaking, Fletching, Construction and Cartomancy.',
  mining:'Mine ores and rune essence. Ores are smelted into bars in Smithing; essence feeds Runecrafting.',
  fishing:'Catch fish to cook into food for combat. Higher-tier fish heal far more.',
  farming:'Plant herb and tree seeds that grow in real time — even while you are away.',
  hunter:'Track and trap creatures for meat, furs and ranged ammunition.',
  divination:'Gather energy from wisps, transmute materials into higher tiers and craft magic weapons.',
  crafting:'Cut gems, make jewellery and craft leather, dragonhide and mage armour.',
  fletching:'Make arrows, bows and crossbows for Ranged.',
  smithing:'Smelt ores into bars, then smith armour, weapons, arrowheads and crossbow braces.',
  cooking:'Cook raw fish into food. Better fish heal more and burn less as you level.',
  firemaking:'Burn logs for XP. Fires sometimes release a fire spirit to catch.',
  runecrafting:'Craft runes from essence and infuse powerful magic weapons.',
  construction:'Turn logs into planks, build furniture and buy permanent house upgrades.',
  herblore:'Brew combat potions, restoratives and — from level 102 — skilling potions.',
  melee:'Fight up close with swords. Trained by fighting monsters with the Melee style.',
  defence:'Reduces the damage you take. Trained with the defensive combat option.',
  constitution:'Your health. Max HP is Constitution level × 10. Trained by all combat.',
  ranged:'Fight from range with bows, crossbows and chinchompas. Needs ammunition.',
  magic:'Cast spells using the rune in your Ammo slot. Each rune school has its own effect.',
  prayer:'Bury or offer bones for XP and use prayers for combat boosts and protection.',
  summoning:'Craft pouches from charms and summon familiars for 10-minute boosts.',
  agility:'Run courses for XP and coins. Agility also speeds up Thieving and Runecrafting.',
  thieving:'Pickpocket people and crack locks for coins, gems and gear.',
  slayer:'Complete monster assignments from Slayer masters for points and access to slayer monsters.',
  dungeoneering:'Clear dungeon floors for big XP and tokens to spend in the Dungeoneering shop.',
  archaeology:'Excavate dig sites to restore artefacts. Completed collections unlock perks.',
  cartomancy:'Collect a card for every skill and build a deck of passive bonuses. New in the Christmas update!',
};

/* ---------- skill page sections ---------- */
function actionTable(acts, extra){
  const head = ['Action', 'Level', 'XP', 'Time', 'XP/hr', 'Needs', 'Makes'];
  if (extra) head.push(extra.head);
  return table(head, acts.map(a => {
    const row = [a.name + (a.questReq ? ` 🔒 _${D.QUEST_NAMES[a.questReq] || a.questReq}_` : ''), a.levelReq, a.xp ? N(a.xp) : '—', secs(a.ticks), xphr(a.xp, a.ticks), ings(a), out(a)];
    if (extra) row.push(extra.cell(a));
    return row;
  }));
}
function byCategory(acts, extra){
  const cats = [...new Set(acts.map(a => a.category || 'Actions'))];
  return cats.map(c => `### ${c}\n\n${actionTable(acts.filter(a => (a.category || 'Actions') === c), extra)}`).join('\n');
}
function dropSummary(drops, max = 6){
  return (drops || []).filter(d => d.item !== 'coins').sort((a, b) => (b.notable ? 1 : 0) - (a.notable ? 1 : 0) || a.chance - b.chance).slice(0, max)
    .map(d => `${name(d.item)} (${odds(d.chance)})`).join(', ') || '—';
}
function toolTable(sk){
  const t = D.TOOLS[sk]; if (!t) return '';
  return `## Tools\n\nUpgrade your tool from the skill page. Faster tools shorten every action.\n\n` + table(['Tool', 'Level', 'Speed', 'Cost'], t.map(x => [x.name, x.reqLevel, `${Math.round((1 - x.speedMult) * 100)}% faster`, x.cost.map(c => `${c.count}× ${c.name}`).join(', ') || 'Free']));
}
function cardEffects(c){
  return ['I', 'II', 'III'].map((r, i) => {
    const v = pct(c.vals[i]); const sk = skillName(c.skillId);
    return r + ': ' + ({speed_pct:`+${v} ${sk} speed`, xp_pct:`+${v} ${sk} XP`, farm_speed:`crops ${v} faster`, dmg_pct:`+${v} ${sk} damage`, dmg_taken:`−${v} damage taken`, hp_regen:`+${v} HP regen`, prayer_drain:`−${v} prayer drain`, familiar_duration:`familiars last ${v} longer`, dg_tokens:`+${v} tokens`, card_drop:`+${v} card drops`, wild:`copies left card at ${v}`, all_xp:`+${v} all XP`})[c.type];
  }).join(' / ');
}
function rewardsBlock(sk){
  const lines = [];
  const cape = capeOf(sk); if (cape) lines.push(`- **Skillcape** (level 99, ${N(cape.cost)} coins): ${cape.perkLabel}`);
  for (const p of petsOf(sk)) lines.push(`- **Pet — ${p.name}** ${p.icon}: ${p.perkLabel}`);
  const card = cardOf(sk); if (card) lines.push(`- **Cartomancy card — ${card.name}** ${card.icon}: ${cardEffects(card)} (see ${link('Cartomancy')})`);
  return lines.length ? `## Rewards\n\n${lines.join('\n')}\n` : '';
}

function skillPage(s){
  const sk = s.id, acts = D.ACTIONS[sk] || [];
  let body = `# ${s.name}\n\n**Type:** ${D.TYPE_LABEL[s.type]} · **Max level:** ${s.maxLevel}\n\n${BLURB[sk] || ''}\n\n`;
  body += `> XP rates and times below are **base values** — tools, capes, pets, familiars, potions, cards and upgrades make you faster.\n\n`;
  switch (sk){
    case 'smithing': {
      body += `## Bars\n\n` + actionTable(acts.filter(a => a.category === 'Bars'));
      body += `\n## Armour and weapons\n\nEvery metal tier can be smithed into the same set of pieces. Bars needed per piece: ` +
        [...D.ARMOUR_PIECES, ...D.WEAPON_PIECES].map(p => `${p.name} ${p.bars}`).join(', ') + '.\n\n';
      body += table(['Metal', 'Bar', 'Level'], D.METAL_TIERS.map(t => [t.name, t.barName, t.levelReq]));
      body += `\n## Arrowheads and crossbow braces\n\n` + actionTable(acts.filter(a => a.category === 'Other'));
      break; }
    case 'cooking':
      body += `## Recipes\n\n` + actionTable(acts, {head:'Heals', cell:a => D.FOOD_HEALS[a.item] ?? '—'}); break;
    case 'herblore':
      body += byCategory(acts, {head:'Effect', cell:a => D.POTION_EFFECTS[a.item]?.label || (D.POTION_EFFECTS[a.item]?.type === 'prayer' ? 'Restores prayer' : D.POTION_EFFECTS[a.item]?.type === 'summoning' ? 'Extends familiar' : '—')});
      body += `\n**Skilling potions** (Gatherer's draught, Artisan's tonic, Elixir of Mastery) last 20–30 minutes and stack with everything else. Drink them from your inventory.\n`;
      break;
    case 'summoning':
      body += `## Pouches\n\nCraft a pouch, then summon it from the Summoning panel. Familiars last 10 minutes.\n\n` +
        table(['Pouch', 'Level', 'XP', 'Needs', 'Effect'], acts.map(a => [`${a.icon || ''} ${a.name}`, a.levelReq, N(a.xp), ings(a), a.effectLabel])); break;
    case 'prayer':
      body += `## Training\n\nPrayer actions use your **best bones first**.\n\n` + table(['Method', 'XP multiplier', 'Notes'], acts.map(a => [a.name, a.meditate ? '—' : `×${a.altarMult || 1}`, a.meditate ? 'No bones needed — XP scales with your Prayer level (5 + 0.45 per level)' : a.altarReq ? 'Needs the Personal Altar (Construction)' : a.wilderness ? 'Risky: PKers may attack' : 'Basic']));
      body += `\n### Bones\n\n` + table(['Bone', 'Base XP'], D.BONE_TIERS.map(b => [b.name, b.xpBase]));
      body += `\n## Prayers\n\n` + table(['Prayer', 'Level', 'Drain', 'Effect'], D.PRAYERS.map(p => [p.name, p.levelReq, p.drain, p.type.startsWith('protect_') ? `Halves ${p.type.replace('protect_', '')} damage` : `+${pct(p.boost)} ${p.type}`])); break;
    case 'farming':
      body += `## Herbs\n\nHerbs grow in the herb patch (Activities tab) in real time.\n\n` + table(['Seed', 'Herb', 'XP'], D.SEEDS.map(x => [x.name, x.herbName, x.xp]));
      body += `\n## Trees\n\n` + table(['Seed', 'Level', 'Logs', 'Grow time', 'XP'], D.TREE_SEEDS.map(x => [x.name, x.levelReq, x.treeName, `${x.growMs / 3600000}h`, x.xp])); break;
    case 'divination': case 'crafting': case 'fletching': case 'hunter': case 'construction':
      body += byCategory(acts);
      if (sk === 'construction') body += `\n## House upgrades\n\nBought with planks from the Construction shop tab. Permanent.\n\n` + table(['Upgrade', 'Level', 'Cost', 'Effect'], D.CONSTRUCTION_SHOP.map(u => [u.name, u.levelReq, `${u.cost}× ${u.plankName}`, u.desc]));
      break;
    case 'thieving':
      body += `## Pickpocketing\n\nYou can be caught and stunned — the chance falls to zero 10 levels above the target's requirement. Agility gives bonus loot and speed.\n\n` +
        table(['Target', 'Level', 'XP', 'Time', 'Notable loot'], acts.filter(a => !a.lock).map(a => [a.name + (a.questReq ? ` 🔒 _${D.QUEST_NAMES[a.questReq]}_` : ''), a.levelReq, N(a.xp), secs(a.ticks), dropSummary(a.drops)]));
      body += `\n## Locks\n\nCrack chests with a lockpick. Better lockpicks are faster and slip less.\n\n` + table(['Chest', 'Level', 'XP', 'Time', 'Notable loot'], acts.filter(a => a.lock).map(a => [a.name, a.levelReq, N(a.xp), secs(a.ticks), dropSummary(a.drops)]));
      body += '\n' + toolTable('thieving'); break;
    case 'archaeology':
      body += `## Dig sites\n\nEach dig takes up to 10 minutes but can finish early every tick. Complete an artefact collection to unlock its perk, then activate it (3 perk slots; the Archaeology cape adds one).\n\n`;
      for (const site of D.ARCH_SITES){
        body += `### ${site.name} (level ${site.levelReq})\n\n` + table(['Artefact', 'Pieces', 'XP each', 'Perk'], D.ARCH_ARTIFACTS.filter(a => a.siteId === site.id).map(a => [a.name, a.needed, N(a.xp), `**${a.perkName}** — ${a.perkDesc}`])) + '\n';
      }
      break;
    case 'dungeoneering':
      body += `## Floors\n\nFloors are long single actions. Your **total level in other skills** shortens them (down to the minimum). Each floor gives tokens based on your Dungeoneering level.\n\n` +
        table(['Floor', 'Level', 'XP', 'Longest', 'Shortest', 'Token multiplier', 'Pet chance'], acts.map(a => [a.name, a.levelReq, N(a.xp), `${a.baseMaxSecs / 60} min`, `${a.baseMinSecs / 60} min`, `×${a.tokenMult}`, odds(D.DG_PET_CHANCE[a.id])]));
      body += `\n## Dungeoneering shop\n\n` + table(['Item', 'Tokens', 'Effect'], D.DG_SHOP.map(x => [x.name, N(x.cost), x.desc])); break;
    case 'slayer':
      body += `## Slayer masters\n\n` + table(['Master', 'Slayer level', 'Points per task', 'Task size', 'Assigns'], D.SLAYER_MASTERS.map(m => [m.name, m.levelReq, m.pointsPerTask, `${m.taskMin}–${m.taskMax}`, [...m.pool, ...(m.bossPool || [])].map(id => D.getAction('combat', id)?.name || id).join(', ')]));
      body += `\n## Slayer shop\n\n` + table(['Item', 'Points', 'Type', 'Effect'], D.SLAYER_SHOP.map(x => [x.name, x.cost, x.type, x.desc]));
      body += `\nSlayer monsters are listed on ${link('Combat')}.\n`; break;
    case 'cartomancy':
      body += `See the full guide: ${link('Cartomancy')}.\n\n## Actions\n\n` + byCategory(acts); break;
    case 'melee': case 'defence': case 'constitution': case 'ranged':
      body += `## Training\n\nFight monsters from the Combat panel — see ${link('Combat')} for every monster and ${link('Bosses')} for bosses.\n`;
      if (sk === 'constitution') body += `\nMax HP is **Constitution level × 10**. HP regenerates slowly over time; food heals instantly.\n`;
      break;
    case 'magic':
      body += `## Spell schools\n\nPut a rune in your **Ammo** slot to cast its spell. Each school has a unique effect.\n\n` + table(['Rune', 'Spell'], Object.entries(D.RUNE_SPELLS).map(([r, sp]) => [name(r), sp.name]));
      body += `\nFight monsters from the Combat panel — see ${link('Combat')}.\n`; break;
    default:
      body += `## Training\n\n` + (acts.some(a => a.category) ? byCategory(acts) : actionTable(acts));
  }
  if (['woodcutting', 'mining', 'fishing'].includes(sk)) body += '\n' + toolTable(sk);
  body += '\n' + rewardsBlock(sk);
  body += `\n---\n\n_See also: ${link('Skills')} · ${link('Progression')}_\n`;
  return body;
}

/* ---------- pages ---------- */
const skills = D.SKILL_ROADMAP.filter(s => s.implemented);
for (const s of skills) write(s.name, skillPage(s));

// Skills overview
write('Skills', `# Skills\n\nIdleWright has **${skills.length} skills** in four groups. Click a skill for its full page.\n\n` +
  ['gathering', 'artisan', 'combat', 'support'].map(t => `## ${D.TYPE_LABEL[t]}\n\n` + table(['Skill', 'Max level', 'What it does'], skills.filter(s => s.type === t).map(s => [link(s.name), s.maxLevel, BLURB[s.id] || '']))).join('\n') +
  `\n## How levels work\n\n- Every action takes a number of **ticks** (0.6 seconds each) and gives XP.\n- Most skills cap at 99, 110 or 120. You can keep earning XP up to virtual level 150.\n- Speed bonuses from tools, capes, pets, familiars, potions, quests, cards and upgrades all stack — and small bonuses always count, even on short actions.\n`);

// Combat
const mobs = D.ACTIONS.combat;
const mobRow = m => [m.name + (m.questReq ? ` 🔒 _${D.QUEST_NAMES[m.questReq]}_` : '') + (m.slayerReq ? ` (Slayer ${m.slayerReq})` : ''), m.levelReq, N(m.stats.hp), m.stats.attack, m.stats.defence, N(m.xp), dropSummary(m.drops, 4)];
write('Combat', `# Combat

## Styles

Pick a style in the Combat panel. Each style trains its own skill, plus Constitution.

| Style | Trains | Needs | Weapons |
|---|---|---|---|
| **Melee** | Melee + Constitution | — | Lightsword (fast, lighter hits), Broadsword, 2h sword (slow, ×1.4 damage) |
| **Ranged** | Ranged + Constitution | Arrows or chinchompas | Shortbow, Longbow (×1.2), Crossbow (one-handed, 15% armour pierce) |
| **Magic** | Magic + Constitution | A rune in the Ammo slot | Wands and staves; each rune school has its own effect (see ${link('Magic')}) |

**Defensive mode** splits XP between your style and Defence.

## Health and food

Max HP is **Constitution level × 10**. Set an **auto-eat** threshold and food queue in the Combat panel (unlocked from the Dungeoneering shop).

${table(['Food', 'Heals'], Object.entries(D.FOOD_HEALS).sort((a, b) => a[1] - b[1]).map(([id, h]) => [name(id), h]))}
**Auto-drink** re-drinks your best matching combat potion when a boost runs out.

## Monsters

${table(['Monster', 'Level', 'HP', 'Attack', 'Defence', 'XP', 'Notable drops'], mobs.filter(m => m.category === 'Mobs').map(mobRow))}
## Slayer monsters

Need the Slayer level shown. See ${link('Slayer')}.

${table(['Monster', 'Level', 'HP', 'Attack', 'Defence', 'XP', 'Notable drops'], mobs.filter(m => m.category === 'Slayer Monsters').map(mobRow))}
## Bosses

See ${link('Bosses')} for every boss, its special attack and full drop table.

---

_See also: ${link('Bosses')} · ${link('Quests')} · ${link('Prayer')} · ${link('Slayer')}_
`);

// Bosses
const specText = sp => !sp ? '—' : sp.type === 'big_hit' ? `Big hit: ${sp.dmg} damage every ${sp.interval} ticks` : sp.type === 'heal' ? `Heals ${pct(sp.healPct)} every ${sp.interval} ticks` : sp.type === 'phase' ? `Below ${pct(sp.threshold)} HP, heals ${pct(sp.healPct)} once` : sp.type === 'drain_prayer' ? `Drains ${sp.pts} prayer every ${sp.interval} ticks` : sp.type;
write('Bosses', `# Bosses\n\nBosses hit harder, last longer and drop the best loot. Some are unlocked by ${link('Quests')}.\n\n` +
  table(['Boss', 'Level', 'HP', 'Unlock'], mobs.filter(m => m.category === 'Bosses').sort((a, b) => a.levelReq - b.levelReq).map(m => [`[${m.name}](#${m.name.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ /g, '-')})`, m.levelReq, N(m.stats.hp), m.questReq ? D.QUEST_NAMES[m.questReq] : '—'])) + '\n' +
  mobs.filter(m => m.category === 'Bosses').sort((a, b) => a.levelReq - b.levelReq).map(m =>
    `## ${m.name}\n\n**Level** ${m.levelReq} · **HP** ${N(m.stats.hp)} · **Attack** ${m.stats.attack} · **Defence** ${m.stats.defence} · **XP** ${N(m.xp)} · **Fight length** ${secs(m.ticks)}` +
    (m.questReq ? ` · **Unlocked by** ${D.QUEST_NAMES[m.questReq]}` : '') + `\n\n**Special:** ${specText(m.spec)}${m.spec?.msg ? ` — _“${m.spec.msg}”_` : ''}\n\n` +
    table(['Drop', 'Amount', 'Chance'], m.drops.map(d => [name(d.item) + (d.notable ? ' ⭐' : ''), d.min === d.max ? N(d.min) : `${N(d.min)}–${N(d.max)}`, odds(d.chance)]))).join('\n') +
  `\n### Quest bosses\n\nOne-time fights that complete a quest step: ` + mobs.filter(m => m.category === 'Quest Bosses').map(m => `${m.name} (level ${m.levelReq})`).join(', ') + '.\n');

// Quests
const reqText = r => r.label || (r.type === 'skill' ? `${skillName(r.id)} ${r.level}` : r.type);
write('Quests', `# Quests\n\nThere are **${D.QUEST_DATA.length} quests**. Track them in the **Quests** tab. Hand-in quests have a **Complete Quest** button once every requirement is met — the listed items are handed in. Combat quests are finished by defeating a quest boss in Combat → Quests.\n\n` +
  table(['Quest', 'Type', 'Unlocks'], D.QUEST_DATA.map(q => [`${q.icon} ${q.name}`, q.completable ? 'Hand-in' : 'Combat', q.rewards])) + '\n' +
  D.QUEST_DATA.map(q => `## ${q.icon} ${q.name}\n\n_${q.lore}_\n\n**Requirements**\n\n${q.requirements.map(r => `- ${reqText(r)}`).join('\n')}\n\n**Reward:** ${q.rewards}\n` + (q.progressNote ? `\n${q.progressNote}\n` : '')).join('\n'));

// Pets
const petSource = p => {
  for (const m of mobs) if (m.drops?.some(d => d.item === p.id)) { const d = m.drops.find(d => d.item === p.id); return `${m.name} (${odds(d.chance)})`; }
  for (const [k, o] of Object.entries(D.OPENABLE_ITEMS)) if (o.rewards?.some(r => r.id === p.id)) return `Hatch from ${name(k)}`;
  if (p.id === 'pet_dungeon_rat') return 'Dungeoneering floors (1 in 250 / 125 / 50 by floor size)';
  if (p.id === 'pet_fragment_sprite') return 'Legacy Exchange (500 shards)';
  if (p.id === 'pet_phoenix_chick') return 'Phoenix boss';
  if (p.skillId) return `${skillName(p.skillId)} actions (1 in 5,000)`;
  return 'Special';
};
write('Pets', `# Pets\n\nEquip one pet in the **Pet** slot for its passive perk. There are **${D.PETS.length} pets**, and every perk is unique. Skilling pets roll on every action — including offline progress.\n\n` +
  table(['Pet', 'Perk', 'How to get it'], D.PETS.map(p => [`${p.icon} ${p.name}`, p.perkLabel, petSource(p)])));

// Skillcapes
write('Skillcapes', `# Skillcapes\n\nReach **level 99** in a skill and buy its cape from the Shop for **99,000 coins**. Each cape has a unique perk.\n\n` +
  table(['Cape', 'Skill', 'Perk'], D.SKILLCAPES.filter(c => c.skillId).map(c => [`${c.icon} ${c.name}`, skillName(c.skillId), c.perkLabel + (c.extraPerks?.length ? ' · ' + c.extraPerks.map(e => e.label).join(' · ') : '')])) +
  `\n## Max cape\n\nLevel 99 in **all ${skills.length} skills** · ${N(D.SKILLCAPES.find(c => c.id === 'max_cape').cost)} coins · has **every skillcape perk at once**.\n\n## Completionist cape\n\nVirtual level 150 in every skill **and** all ${D.ACHIEVEMENTS.length} achievements · ${N(D.SKILLCAPES.find(c => c.id === 'comp_cape').cost)} coins.\n`);

// Cartomancy guide
const cardRows = cs => cs.map(c => [`${c.icon} ${c.name}`, c.skillId ? skillName(c.skillId) : 'Special', cardEffects(c)]);
write('Cartomancy', `# 🃏 Cartomancy

**New in the Christmas update.** Collect a card for every skill, combine duplicates into stronger ranks, and build a deck of passive bonuses.

## Getting cards

1. **Press blank cards** from planks (Plank, Maple plank or Magic plank).
2. **Inscribe** 5 blank cards with 10 Divination energy to draw a random card. Higher tiers can give rank II cards and the three special cards.
3. **Passive drops:** every action in any skill has a **1 in 1,000** chance to drop that skill's card — online and offline.

${actionTable(D.ACTIONS.cartomancy)}
## Ranks

Combine **3 cards of the same rank** into **1 of the next rank** (I → II → III). A card in your deck always uses the highest rank you own.

## The deck

You start with **5 slots** and gain one at levels ${D.DECK_SLOT_LEVELS.slice(1).join(', ')} — **12 at level 99**, plus 1 from the Cartomancy cape. Only one copy of each card can be in the deck. Use ◀ to reorder (the Wild Card copies the card to its **left**).

## Set bonuses

${table(['Set', 'Requirement and bonus'], D.CARD_SETS.map(s => [s.name, s.desc]))}
## All cards

${table(['Card', 'Skill', 'Effect by rank'], cardRows(D.CARDS))}
## Extras

- **Pet — Paper Crane** 🕊️: +25% card drop chance (1 in 5,000 per Cartomancy action)
- **Cartomancy cape**: +1 deck slot

_Hover any card in the game to see its effect at every rank._
`);

// Christmas
const cracker = D.OPENABLE_ITEMS.christmas_cracker; const tw = cracker.rewards.reduce((s, r) => s + r.weight, 0);
const krampus = D.getAction('combat', 'krampus');
const xq = D.QUEST_DATA.find(q => q.id === 'frostbitten_christmas');
write('Christmas Event', `# 🎄 Christmas Event

Krampus has stolen the village's Christmas! Save it, then hunt him for Christmas crackers and party hats.

## The quest: A Frostbitten Christmas

_${xq.lore}_

${xq.requirements.map(r => `- ${reqText(r)}`).join('\n')}

**Reward:** ${xq.rewards}

## Krampus

**Level** ${krampus.levelReq} · **HP** ${N(krampus.stats.hp)} · **Special:** ${specText(krampus.spec)} — _“${krampus.spec.msg}”_

${table(['Drop', 'Amount', 'Chance'], krampus.drops.map(d => [name(d.item), d.min === d.max ? N(d.min) : `${N(d.min)}–${N(d.max)}`, odds(d.chance)]))}
## Christmas crackers

Every cracker holds one paper party hat — and a terrible joke when opened one at a time. **Open All** works too.

${table(['Hat', 'Chance'], cracker.rewards.map(r => [r.name, pct(r.weight / tw)]))}
All hats are head-slot items and have their own collection log page.

## The Snowling ⛄

A rare pet from Krampus. **Frosty Gift:** 0.2% chance per action in any skill to find a Christmas cracker.

## Christmas theme

The festive theme with falling snow is the default this season. Prefer another look? **Settings → Theme**.
`);

// Shops and upgrades
write('Shops and Upgrades', `# Shops and Upgrades

## Shop — buy

${table(['Item', 'Category', 'Coins', 'Notes'], D.SHOP_BUY_ITEMS.map(x => [`${x.icon || ''} ${x.name}`, x.category, N(x.cost), x.desc]))}
## Legacy Exchange (Legacy Shards)

Legacy Shards drop from any action at level 70+. Upgrades are permanent; tool charms can be bought repeatedly.

${table(['Item', 'Shards', 'Effect'], D.LEGACY_SHOP.map(x => [x.name, N(x.cost), x.desc]))}
## Dungeoneering shop (tokens)

${table(['Item', 'Tokens', 'Effect'], D.DG_SHOP.map(x => [x.name, N(x.cost), x.desc]))}
## Slayer shop (points)

${table(['Item', 'Points', 'Effect'], D.SLAYER_SHOP.map(x => [x.name, x.cost, x.desc]))}
## Construction upgrades (planks)

${table(['Upgrade', 'Level', 'Cost', 'Effect'], D.CONSTRUCTION_SHOP.map(u => [u.name, u.levelReq, `${u.cost}× ${u.plankName}`, u.desc]))}
## Tool upgrades

Axes, pickaxes, fishing rods and lockpicks are upgraded from their skill page — see ${link('Woodcutting')}, ${link('Mining')}, ${link('Fishing')} and ${link('Thieving')}. T99/T100 axes and pickaxes need upgrade charms from the Legacy Exchange.
`);

// What's new (GitHub shows the page title from the file name, so no extra H1 here)
const U = D.GAME_UPDATE;
write("What's New", `_${U.intro}_\n\n## ${U.title.replace(/^.*?—\s*/, '🎄 ')}\n\n` +
  U.sections.map(s => `### ${s.title}\n\n${s.items.map(i => '- ' + i.replace(/<b>/g, '**').replace(/<\/b>/g, '**')).join('\n')}`).join('\n\n') + '\n');

module.exports = { pages, link, table, N, D, skills, PLAY, REPO };
if (require.main === module){
  fs.mkdirSync(OUT, {recursive:true});
  for (const [n, b] of Object.entries(pages)) fs.writeFileSync(path.join(OUT, pageFile(n)), b);
  console.log('generated', Object.keys(pages).length, 'pages:', Object.keys(pages).join(', '));
}
