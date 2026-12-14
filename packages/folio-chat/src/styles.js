// All widget CSS lives inside a Shadow DOM, so it can't leak into (or be broken by) the host page.
export const css = `
:host { all: initial; --fc-accent:#22d3ee; --fc-accent2:#a78bfa; --fc-radius:22px; --fc-z:2147483000;
  font-family: Inter, system-ui, -apple-system, 'Segoe UI', sans-serif; }
.root { position: fixed; z-index: var(--fc-z); bottom: 20px; right: 20px; color: var(--t); font-size: 14.5px; line-height: 1.5; }
.root.left { right: auto; left: 20px; }
.root.dark { --bg:rgba(10,14,26,.92); --bg2:rgba(255,255,255,.05); --bd:rgba(255,255,255,.10); --t:#eef2ff; --m:#9aa6c0; --bot:rgba(255,255,255,.07); --on:#04121a; --sh:0 30px 80px -20px rgba(0,0,0,.8); }
.root.light { --bg:rgba(250,251,255,.94); --bg2:rgba(20,30,80,.05); --bd:rgba(40,52,110,.14); --t:#0b1022; --m:#56607c; --bot:rgba(40,52,110,.07); --on:#fff; --sh:0 30px 70px -25px rgba(40,52,110,.45); }
* { box-sizing: border-box; margin: 0; }
button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; }

/* Launcher */
.launcher { position: relative; width: 60px; height: 60px; border-radius: 50%; display: grid; place-items: center; color: var(--on);
  background: linear-gradient(135deg, var(--fc-accent), var(--fc-accent2)); box-shadow: 0 14px 34px -10px var(--fc-accent);
  transition: transform .25s cubic-bezier(.2,.9,.3,1.3), box-shadow .25s; }
.launcher:hover { transform: translateY(-3px) scale(1.06); box-shadow: 0 20px 44px -10px var(--fc-accent); }
.launcher::before { content:''; position:absolute; inset:-5px; border-radius:50%; border:2px solid var(--fc-accent); opacity:.5; animation: ring 2.6s ease-out infinite; }
@keyframes ring { 0% { transform: scale(.9); opacity:.6 } 100% { transform: scale(1.35); opacity:0 } }
.launcher svg { width: 26px; height: 26px; transition: transform .3s; }
.open .launcher svg.chat { display:none } .launcher svg.x { display:none } .open .launcher svg.x { display:block }
.open .launcher::before { display:none }
.tip { display:flex; align-items:center; gap:4px; position:absolute; bottom: 72px; right: 0; width: max-content; max-width: 240px; padding: 10px 14px; border-radius: 16px 16px 4px 16px;
  background: var(--bg); border: 1px solid var(--bd); box-shadow: var(--sh); backdrop-filter: blur(16px); font-size: 13.5px; animation: pop .4s cubic-bezier(.2,.9,.3,1.3); }
.left .tip { right:auto; left:0; border-radius: 16px 16px 16px 4px; }
.tip button { margin-left: 6px; padding: 2px 4px; color: var(--m); flex: none; }
.open .tip { display:none }

/* Pill launcher ("Ask AI about me") */
.launcher.pill { width:auto; height:52px; padding: 0 22px 0 18px; border-radius: 999px; gap: 8px; display:flex; align-items:center; font-weight:600; font-size:15px; letter-spacing:-.01em; }
.launcher.pill::before { display:none; }
.launcher.pill svg.sp { width:18px; height:18px; flex:none; }
.launcher.pill svg.x { width:22px; height:22px; }
.open .launcher.pill { width:52px; padding:0; justify-content:center; }
.open .launcher.pill .lbl, .open .launcher.pill svg.sp { display:none; }
.pill ~ .panel, .root:has(.pill) .panel { bottom: 68px; } .root:has(.pill) .tip { bottom: 64px; }

/* Panel */
.panel { position:absolute; bottom: 76px; right: 0; width: min(390px, calc(100vw - 32px)); height: min(590px, calc(100vh - 120px));
  display:flex; flex-direction:column; overflow:hidden; border-radius: var(--fc-radius); border: 1px solid var(--bd);
  background: var(--bg); backdrop-filter: blur(22px) saturate(1.4); -webkit-backdrop-filter: blur(22px) saturate(1.4); box-shadow: var(--sh);
  transform-origin: bottom right; opacity:0; transform: translateY(14px) scale(.96); pointer-events:none; visibility:hidden;
  transition: opacity .25s, transform .3s cubic-bezier(.2,.9,.3,1), visibility 0s .3s; }
.left .panel { right:auto; left:0; transform-origin: bottom left; }
.open .panel { opacity:1; transform:none; pointer-events:auto; visibility:visible; transition: opacity .25s, transform .3s cubic-bezier(.2,.9,.3,1); }
.panel::before { content:''; position:absolute; inset:0; pointer-events:none; z-index:0;
  background: radial-gradient(320px 200px at 0% 0%, color-mix(in srgb, var(--fc-accent) 16%, transparent), transparent 70%),
              radial-gradient(320px 220px at 100% 100%, color-mix(in srgb, var(--fc-accent2) 14%, transparent), transparent 70%); }
.panel > * { position: relative; z-index: 1; }

.head { display:flex; align-items:center; gap:12px; padding: 14px 16px; border-bottom: 1px solid var(--bd); }
.avatar { position:relative; width:40px; height:40px; border-radius:50%; display:grid; place-items:center; flex:none; font-weight:700; font-size:14px; color:var(--on);
  background: linear-gradient(135deg, var(--fc-accent), var(--fc-accent2)); }
.avatar i { position:absolute; right:-1px; bottom:-1px; width:11px; height:11px; border-radius:50%; background:#22c55e; border:2px solid var(--bg); }
.who { flex:1; min-width:0; } .who b { display:block; font-size:15px; letter-spacing:-.01em; } .who small { color: var(--m); font-size:12px; }
.head button { width:32px; height:32px; border-radius:10px; display:grid; place-items:center; color:var(--m); }
.head button:hover { background: var(--bg2); color: var(--t); }
.head svg { width:18px; height:18px; }

.msgs { flex:1; overflow-y:auto; padding: 16px; display:flex; flex-direction:column; gap:12px; scroll-behavior:smooth; overscroll-behavior: contain; }
.msgs::-webkit-scrollbar { width:6px } .msgs::-webkit-scrollbar-thumb { background: var(--bd); border-radius:9px }
.m { max-width: 86%; padding: 10px 14px; border-radius: 18px; word-wrap: break-word; overflow-wrap:anywhere; animation: pop .35s cubic-bezier(.2,.9,.3,1.2); }
.m.bot { align-self:flex-start; background: var(--bot); border: 1px solid var(--bd); border-bottom-left-radius: 5px; }
.m.me { align-self:flex-end; color: var(--on); background: linear-gradient(135deg, var(--fc-accent), var(--fc-accent2)); border-bottom-right-radius: 5px; }
.m p + p, .m ul + p, .m p + ul { margin-top: 8px; } .m ul { padding-left: 18px; } .m li { margin: 2px 0; }
.m a { color: var(--fc-accent); text-decoration: underline; text-underline-offset: 2px; } .m.me a { color: inherit; }
.m code { font-family: ui-monospace, monospace; font-size: 12.5px; padding: 1px 5px; border-radius: 6px; background: var(--bg2); }
.more { align-self:flex-start; display:flex; flex-wrap:wrap; gap:6px; margin-top:-4px; }
.chips { display:flex; flex-direction:column; gap:8px; margin-top:2px; }
.chip { width:100%; text-align:left; padding: 11px 14px; border-radius: 14px; font-size: 14px; color: var(--t); border: 1px solid var(--bd); background: var(--bg2); transition: border-color .2s, transform .2s, background .2s; }
.chip:hover { border-color: var(--fc-accent); transform: translateY(-1px); background: color-mix(in srgb, var(--fc-accent) 10%, transparent); }
.more button { padding: 7px 12px; border-radius: 999px; font-size: 13px; color: var(--t); border: 1px solid var(--bd); background: var(--bg2); transition: border-color .2s, transform .2s, background .2s; }
.more button:hover { border-color: var(--fc-accent); transform: translateY(-1px); background: color-mix(in srgb, var(--fc-accent) 10%, transparent); }
.typing { display:flex; gap:4px; padding: 14px 16px; } .typing span { width:7px; height:7px; border-radius:50%; background: var(--m); animation: blink 1.2s infinite; }
.typing span:nth-child(2) { animation-delay:.15s } .typing span:nth-child(3) { animation-delay:.3s }
@keyframes blink { 0%,60%,100% { transform: translateY(0); opacity:.4 } 30% { transform: translateY(-5px); opacity:1 } }
@keyframes pop { from { opacity:0; transform: translateY(8px) scale(.97) } to { opacity:1; transform:none } }

.form { display:flex; gap:8px; padding: 12px; border-top: 1px solid var(--bd); }
.form input { flex:1; min-width:0; padding: 11px 14px; border-radius: 14px; border: 1px solid var(--bd); background: var(--bg2); color: var(--t); font: inherit; outline: none; transition: border-color .2s; }
.form input::placeholder { color: var(--m); } .form input:focus { border-color: var(--fc-accent); }
.send { width: 44px; border-radius: 14px; display:grid; place-items:center; color: var(--on); background: linear-gradient(135deg, var(--fc-accent), var(--fc-accent2)); transition: transform .2s, opacity .2s; }
.send:hover { transform: scale(1.06); } .send:disabled { opacity:.45; transform:none; cursor:default; } .send svg { width:18px; height:18px; }
.foot { padding: 0 16px 12px; text-align:center; font-size:11.5px; line-height:1.4; color: var(--m); }
.foot a { color: inherit; }

@media (max-width: 520px) {
  .root { bottom: 14px; right: 14px; } .root.left { left: 14px; }
  .open .panel { position: fixed; inset: 0; width: auto; height: auto; border-radius: 0; }
  .open .launcher { display: none; }
  .launcher.pill { height: 48px; padding: 0 18px 0 15px; font-size: 14px; }
  .m { max-width: 92%; } .form input { font-size: 16px; }
}
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition-duration: .01ms !important; } }
`
