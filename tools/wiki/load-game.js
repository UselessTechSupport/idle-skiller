// Loads idle-game.html in a sandbox (no browser needed) and returns its data.
// Every top-level `const NAME` in the game script is exposed on ctx.__D,
// plus any extra expressions passed in `extra` (e.g. ',getAction').
const vm = require('vm'), fs = require('fs');
module.exports = function loadGame(htmlPath, extra = ''){
  const html = fs.readFileSync(htmlPath, 'utf8');
  const m = html.match(/<script>\n([\s\S]*?)\n<\/script>/);
  if (!m) throw new Error('Could not find the game <script> in ' + htmlPath);
  const src = m[1];
  const names = [...new Set([...src.matchAll(/^const ([A-Z_][A-Z0-9_]*)\s*=/gm)].map(x => x[1]))];
  const el = () => new Proxy(function(){}, { get:(t, k) => k === 'classList' ? {add(){}, remove(){}, toggle(){}, contains(){ return false; }} : k === 'style' ? {} : k === 'children' ? [] : (k === Symbol.toPrimitive ? () => '' : el()), set:() => true, apply:() => el() });
  const store = {};
  const ctx = { console, Math, Date, JSON, setInterval(){}, setTimeout(){}, clearTimeout(){},
    btoa:s => Buffer.from(s, 'binary').toString('base64'), atob:s => Buffer.from(s, 'base64').toString('binary'),
    localStorage:{ getItem:k => store[k] ?? null, setItem:(k, v) => store[k] = String(v), removeItem:k => delete store[k] },
    document:new Proxy({}, { get:(t, k) => ['getElementById','querySelector','createElement'].includes(k) ? () => el() : k === 'querySelectorAll' ? () => [] : k === 'addEventListener' ? () => {} : el() }),
    navigator:{ userAgent:'' }, addEventListener(){}, matchMedia:() => ({ matches:false, addEventListener(){} }), requestAnimationFrame(){}, confirm:() => true, alert(){}, prompt:() => null };
  ctx.window = ctx; vm.createContext(ctx);
  vm.runInContext(src + `;globalThis.__D={${names.join(',')},freshState,getAction${extra}};`, ctx);
  return ctx;
};
