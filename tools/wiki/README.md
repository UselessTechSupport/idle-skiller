# Wiki generator

Regenerates the GitHub wiki from the game's own data, so every number matches the game.

```bash
# 1. Get the wiki
git clone https://github.com/UselessTechSupport/idle-skiller.wiki.git ../idle-skiller.wiki

# 2. Regenerate every page into it
node tools/wiki/gen-wiki.js      idle-game.html ../idle-skiller.wiki
node tools/wiki/gen-wiki-hand.js idle-game.html ../idle-skiller.wiki

# 3. Review and publish
cd ../idle-skiller.wiki && git diff --stat && git commit -am "Update wiki" && git push
```

- `gen-wiki.js` builds the reference pages (skills, combat, bosses, quests, pets, capes, shops, Cartomancy, Christmas event, What's New).
- `gen-wiki-hand.js` builds the guide pages (Home, Getting Started, Progression, sidebar). Their wording lives in that file; counts are filled in from the game.
- `load-game.js` loads `idle-game.html` without a browser. Needs Node 18+; no packages.

Per-skill descriptions are in the `BLURB` table in `gen-wiki.js`. Add one when you add a skill.
