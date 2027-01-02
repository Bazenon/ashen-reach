/* =====================================================================
   Crownfall grid battles: an angled top-down tile board.
   Story battles play here: heroes and enemies stand on diamond tiles seen
   from above, move across the board, and hit whatever is in range.
   Reuses the main game's heroes, stats, gear, moves and elements.
   ===================================================================== */
(function(){
"use strict";
let COLS=8, ROWS=6; const HX=72, HY=40, FIG_H=190, LIMIT=10;
const G={on:false};
window.__grid=G;   // read-only peek for local testing
const EMAX=20;
window.GRID=G;
/* ---------- styles ---------- */
const CSS=`
.g-u.wing .g-fig{filter:drop-shadow(0 0 6px #ffd54a) drop-shadow(0 0 14px #ffae00)}
#grid{position:fixed;inset:0;z-index:40;background:#0b0d10;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;font-family:"Barlow Condensed",sans-serif;color:#f1ead8}
#grid canvas{position:absolute;inset:0;width:100%;height:100%}
#grid .g-fxc{pointer-events:none;z-index:3}
#grid .g-world{position:absolute;inset:0;z-index:2;pointer-events:none}
#grid:after{content:"";position:absolute;inset:0;z-index:4;pointer-events:none;background:radial-gradient(ellipse at 50% 48%,rgba(0,0,0,0) 45%,rgba(0,0,0,.6) 100%)}
.g-u{position:absolute;left:0;top:0;width:0;height:0;transform-origin:0 0;will-change:transform}
.g-u .g-fig{position:absolute;left:0;bottom:-6px;transform:translateX(-50%);max-width:none;filter:drop-shadow(0 4px 3px rgba(0,0,0,.45));transition:filter .2s}
.g-u .g-fig.hit{animation:gHit .28s}
@keyframes gHit{0%{filter:brightness(4) saturate(0)}100%{filter:drop-shadow(0 4px 3px rgba(0,0,0,.45))}}
.g-u.cur .g-fig{filter:drop-shadow(0 0 10px rgba(255,220,130,.75)) drop-shadow(0 4px 3px rgba(0,0,0,.45))}
.g-u.e.cur .g-fig{filter:drop-shadow(0 0 10px rgba(255,80,60,.8)) drop-shadow(0 4px 3px rgba(0,0,0,.45))}
.g-u.tgt .g-fig{filter:drop-shadow(0 0 8px rgba(255,90,60,.95)) drop-shadow(0 0 2px #fff)}
.g-u.ko{animation:gKo .7s forwards}
@keyframes gKo{to{opacity:0;transform:var(--t,none)}}
.g-bar{position:absolute;left:0;transform:translateX(-50%);display:flex;align-items:center;gap:3px;width:118px}
.g-lv{font:800 15px/1 "Barlow Condensed",sans-serif;background:#0c0e13e6;border:1px solid #ffffff40;border-radius:4px;padding:2px 4px;color:#fff}
.g-hpw{position:relative;flex:1;height:11px;background:#0a0b0ee6;border:1px solid #000;border-radius:3px;overflow:hidden;box-shadow:0 0 0 1px #ffffff26}
.g-hp{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(180deg,#8ff08a,#34b64a);transition:width .25s}
.g-u.e .g-hp{background:linear-gradient(180deg,#ff8b74,#d8342a)}
.g-sh{position:absolute;right:0;top:0;height:4px;background:#e9f4ff}
.g-el .ico{width:18px;height:18px;display:block;filter:drop-shadow(0 1px 2px #000)}
.g-sts{position:absolute;left:0;bottom:-30px;transform:translateX(-50%);display:flex;gap:3px;white-space:nowrap}
.g-sts i{font:800 12px/1 "Barlow Condensed",sans-serif;font-style:normal;padding:2px 5px;border-radius:4px;background:#1b1f29e6;border:1px solid #ffffff38}
.g-s-launch,.g-s-knockdown,.g-s-stagger{color:#ffe08a;border-color:#ffd25a!important}
.g-s-stun{color:#ffe57a}.g-s-bleed,.g-s-burn{color:#ff8a70}.g-s-weaken{color:#c9a6ff}
.g-pop{position:absolute;transform:translate(-50%,-50%);font:800 26px/1 "Barlow Condensed",sans-serif;color:#fff;-webkit-text-stroke:1px #000;text-shadow:0 3px 0 #000,0 0 12px rgba(0,0,0,.6);white-space:nowrap;animation:gPop 1.05s cubic-bezier(.2,.9,.3,1) forwards;z-index:5000}
.g-pop.crit{font-size:36px;color:#ffe066}.g-pop.weak{color:#ffb347}.g-pop.resist{color:#b8c2cc;font-size:22px}
.g-pop.heal{color:#8dffb0}.g-pop.note,.g-pop.st{font-size:19px;color:#ffe9b0}.g-pop.weakt{font-size:17px;color:#ffb347}
.g-pop.mv{font-size:20px;color:#fff3cf;letter-spacing:.04em;background:linear-gradient(90deg,transparent,#000a,transparent);padding:3px 18px;-webkit-text-stroke:0}
.g-pop.chain{font-size:24px;color:#ffd24a}
.g-pop.bleed,.g-pop.burn{color:#ff7a5a}
@keyframes gPop{0%{opacity:0;transform:translate(-50%,-20%) scale(.6)}15%{opacity:1;transform:translate(-50%,-60%) scale(1.15)}30%{transform:translate(-50%,-70%) scale(1)}100%{opacity:0;transform:translate(-50%,-150%)}}
#grid .g-top{position:absolute;z-index:10;top:max(8px,env(safe-area-inset-top));left:max(10px,env(safe-area-inset-left));display:flex;gap:6px}
.g-b{height:34px;min-width:34px;padding:0 9px;border-radius:9px;border:1px solid #ffffff3a;background:#0d1016cc;color:#f3e6c4;display:grid;place-items:center;font:800 14px "Barlow Condensed",sans-serif;letter-spacing:.06em}
.g-b .ico{width:16px;height:16px}.g-b.on{background:#f0c86a;color:#1a1306;border-color:#f0c86a}
#grid .g-order{position:absolute;z-index:10;left:max(10px,env(safe-area-inset-left));top:calc(max(8px,env(safe-area-inset-top)) + 44px);display:flex;flex-direction:column;gap:5px}
.g-o{width:42px;height:42px;border-radius:9px;overflow:hidden;border:2px solid #5aa0ff;background:#10141c;opacity:.82}
.g-o.e{border-color:#ff5a48}.g-o.now{width:52px;height:52px;opacity:1;box-shadow:0 0 0 2px #ffe08a,0 0 14px rgba(255,220,130,.6)}
.g-o .g-face,.g-card .g-face{width:100%;height:100%;object-fit:cover;display:block}
.g-o > *{width:100%!important;height:100%!important}
#grid .g-goal{position:absolute;z-index:10;top:max(8px,env(safe-area-inset-top));right:max(10px,env(safe-area-inset-right));display:flex;gap:10px;align-items:flex-start;background:linear-gradient(90deg,#0d1016aa,#0d1016e6);border:1px solid #ffffff26;border-radius:10px;padding:6px 10px 6px 8px}
.g-turn{display:flex;align-items:baseline;gap:2px;flex-direction:column;align-items:center;min-width:42px;border-right:1px solid #ffffff26;padding-right:9px}
.g-turn small{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#cbbf9f}.g-turn b{font:800 26px/1 Cinzel,serif;color:#ffe3a0}
.g-goal ul{margin:0;padding:0;list-style:none;font-size:13px;line-height:1.35}
.g-goal li:before{content:"";display:inline-block;width:8px;height:8px;margin-right:6px;background:#f0c86a;transform:rotate(45deg)}
.g-goal li.bad{opacity:.45;text-decoration:line-through}
#grid .g-card{position:absolute;z-index:10;left:max(10px,env(safe-area-inset-left));bottom:max(10px,env(safe-area-inset-bottom));display:none;gap:8px;align-items:center;background:#0d1016e6;border:1px solid #ffffff2e;border-left:3px solid #5aa0ff;border-radius:10px;padding:6px 10px 6px 6px;min-width:190px}
#grid .g-card.on{display:flex}#grid .g-card.e{border-left-color:#ff5a48}
.g-card > :first-child{width:46px;height:46px;border-radius:8px;overflow:hidden;flex:none}
.g-card b{display:block;font-size:17px;letter-spacing:.03em}.g-card small{display:flex;align-items:center;gap:4px;font-size:12px;color:#cbbf9f}.g-card small .ico{width:13px;height:13px}
.g-cbar{display:block;height:6px;margin:3px 0 2px;background:#000;border-radius:3px;overflow:hidden}.g-cbar i{display:block;height:100%;background:#4fd06a}.g-card.e .g-cbar i{background:#e0483a}
#grid .g-skills{position:absolute;z-index:10;right:max(10px,env(safe-area-inset-right));bottom:max(10px,env(safe-area-inset-bottom));display:flex;gap:7px;align-items:flex-end}
.g-sk{position:relative;width:64px;height:64px;border-radius:14px;border:2px solid #ffffff3a;background:linear-gradient(160deg,#20263a,#0e1118);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:3px;box-shadow:0 4px 10px #0008}
.g-sk .g-ski .ico{width:26px;height:26px;color:var(--c)}
.g-sk small{font-size:10.5px;line-height:1.05;text-align:center;letter-spacing:.02em;max-height:2.2em;overflow:hidden}
.g-sk.on{border-color:#ffe08a;box-shadow:0 0 0 2px #ffe08a80,0 0 16px rgba(255,220,130,.5);transform:translateY(-4px)}
.g-sk.ult{width:74px;height:74px;border-radius:50%;background:radial-gradient(circle at 50% 35%,var(--c),#120d08 75%);border-color:#ffd56a}
.g-sk.off{filter:grayscale(1) brightness(.55)}
.g-sk em{position:absolute;inset:0;display:grid;place-items:center;font:800 28px/1 Cinzel,serif;color:#fff;font-style:normal;background:#000a;border-radius:inherit}
.g-sk u{position:absolute;top:-6px;right:-6px;text-decoration:none;font:800 13px/1 "Barlow Condensed",sans-serif;background:#f0c86a;color:#1a1306;border-radius:9px;padding:3px 6px}
.g-sk.end{width:52px;height:52px;border-radius:12px;opacity:.9}
.g-en{display:flex;flex-direction:column;align-items:center;justify-content:center;width:62px;height:70px;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);background:linear-gradient(160deg,#ffd76a,#a86a12);color:#1a1306}
.g-en b{font:800 24px/1 Cinzel,serif}.g-en small{font-size:11px;margin-top:-2px}.g-en span{font-size:9px;letter-spacing:.14em;text-transform:uppercase}
#grid .g-hint{position:absolute;z-index:11;left:50%;bottom:calc(max(10px,env(safe-area-inset-bottom)) + 84px);transform:translateX(-50%);background:#0d1016e6;border:1px solid #ffffff30;border-radius:16px;padding:5px 14px;font-size:14px;opacity:0;transition:opacity .25s;pointer-events:none;white-space:nowrap}
#grid .g-hint.on{opacity:1}
#grid.explore .g-goal,#grid.explore .g-skills,#grid.explore .g-order,#grid.explore [data-g=speed],#grid.explore [data-g=auto]{display:none}
#grid .g-skip{display:none}#grid.explore .g-skip{display:inline-flex}
#grid .g-where{display:none}#grid.explore .g-where{display:block;position:absolute;z-index:11;top:max(12px,env(safe-area-inset-top));right:max(12px,env(safe-area-inset-right));background:#0d1016e6;border:1px solid #ffffff30;border-radius:12px;padding:6px 12px;text-align:right;pointer-events:none}
#grid.explore .g-where b{display:block;font-size:14px;letter-spacing:.5px}#grid.explore .g-where small{opacity:.7;font-size:11px}
#grid .g-pv{color:#ffb070;display:block}#grid .g-pv.on{color:#ffd23a;font-weight:700}
#grid .g-ban{position:absolute;z-index:12;left:0;right:0;top:40%;transform:translateY(-50%);text-align:center;pointer-events:none;opacity:0}
#grid .g-ban.on{animation:gBan .9s ease-out forwards}
#grid .g-ban.start.on{animation-duration:1.5s}
.g-ban b{display:block;font:800 clamp(26px,6vmin,52px)/1.1 Cinzel,serif;letter-spacing:.1em;text-transform:uppercase;color:#fff3cf;text-shadow:0 0 18px rgba(255,200,110,.7),0 3px 0 #000}
.g-ban small{display:block;margin-top:4px;font-size:clamp(13px,2.6vmin,18px);letter-spacing:.2em;text-transform:uppercase;color:#e9dcc0;text-shadow:0 2px 3px #000}
.g-ban.e b{color:#ffb0a0;text-shadow:0 0 18px rgba(255,70,50,.7),0 3px 0 #000}.g-ban.lose b{color:#ff9a8a}
.g-ban:before{content:"";position:absolute;left:0;right:0;top:-14px;bottom:-14px;z-index:-1;background:linear-gradient(90deg,transparent,#000b 30%,#000b 70%,transparent)}
@keyframes gBan{0%{opacity:0;transform:translateY(-50%) scaleY(.2)}12%{opacity:1;transform:translateY(-50%) scaleY(1)}80%{opacity:1}100%{opacity:0}}
#grid .g-splash{position:absolute;inset:0;z-index:20;display:none;overflow:hidden}
#grid .g-splash.on{display:block;animation:gSpIn .16s ease-out}
#grid .g-splash.out{animation:gSpOut .18s ease-in forwards}
@keyframes gSpIn{from{opacity:0}to{opacity:1}}@keyframes gSpOut{to{opacity:0}}
.gsp-band{position:absolute;inset:0;background:linear-gradient(115deg,#000d 0 18%,var(--c) 18% 22%,#0a0a0fe8 22% 78%,var(--c) 78% 82%,#000d 82%)}
.gsp-band:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(115deg,rgba(255,255,255,0) 0 26px,rgba(255,255,255,.06) 26px 29px);animation:gLines .6s linear infinite}
@keyframes gLines{to{background-position:60px 0}}
.gsp-art{position:absolute;left:0;right:0;top:50%;height:58%;transform:translateY(-50%) skewY(-4deg);overflow:hidden;box-shadow:0 0 0 3px #fff,0 0 40px #000}
.gsp-strip{position:absolute;inset:-10% -4%;background-size:cover;animation:gZoom 1.1s ease-out forwards}
.gsp-art img{position:absolute;left:50%;top:-8%;height:220%;transform-origin:50% 0;translate:-50% 0;animation:gZoom 1.1s ease-out forwards}
@keyframes gZoom{from{scale:1.18}to{scale:1}}
.gsp-txt{position:absolute;right:5%;bottom:10%;text-align:right;animation:gTxt .3s cubic-bezier(.2,.9,.3,1)}
.g-splash.e .gsp-txt{right:auto;left:5%;text-align:left}
@keyframes gTxt{from{transform:translateX(40%);opacity:0}to{transform:none;opacity:1}}
.gsp-txt small{display:inline-block;font:800 14px/1 "Barlow Condensed",sans-serif;letter-spacing:.3em;text-transform:uppercase;background:var(--c);color:#fff;padding:4px 10px;transform:skewX(-12deg)}
.gsp-txt b{display:block;font:800 clamp(28px,7vmin,60px)/1 Cinzel,serif;color:#fff;text-shadow:0 0 20px var(--c),0 3px 0 #000;margin-top:6px}
.gsp-txt span{display:block;font-size:clamp(14px,3vmin,20px);letter-spacing:.2em;text-transform:uppercase;color:#f3e6c4;text-shadow:0 2px 3px #000}
body.ingrid #tip.out{z-index:60}
@media (max-height:460px){
 .g-sk{width:54px;height:54px;border-radius:12px}.g-sk .g-ski .ico{width:21px;height:21px}.g-sk small{font-size:9.5px}.g-sk.ult{width:62px;height:62px}.g-sk.end{width:44px;height:44px}
 .g-en{width:52px;height:60px}.g-en b{font-size:20px}
 .g-o{width:34px;height:34px}.g-o.now{width:42px;height:42px}
 #grid .g-order{top:calc(max(8px,env(safe-area-inset-top)) + 40px);gap:4px}
 .g-b{height:30px;min-width:30px}
 #grid .g-card{min-width:150px;padding:4px 8px 4px 4px}.g-card > :first-child{width:36px;height:36px}.g-card b{font-size:15px}
 .g-goal ul{font-size:12px}.g-turn b{font-size:22px}
 #grid .g-hint{bottom:calc(max(8px,env(safe-area-inset-bottom)) + 68px)}
}
@media (max-height:360px){ .g-o:nth-child(n+6){display:none} .g-goal ul li:nth-child(n+2){display:none} #grid .g-card small:last-child{display:none} }
@media (orientation:portrait){
 #grid .g-skills{left:max(8px,env(safe-area-inset-left));right:max(8px,env(safe-area-inset-right));justify-content:center;flex-wrap:wrap;gap:6px}
 #grid .g-skills{flex-wrap:nowrap;gap:5px}
 .g-sk{width:50px;height:54px;border-radius:11px}.g-sk .g-ski .ico{width:20px;height:20px}.g-sk small{font-size:9px}.g-sk.ult{width:58px;height:58px}.g-sk.end{width:44px;height:48px}
 .g-en{width:48px;height:56px}.g-en b{font-size:19px}
 #grid .g-card{bottom:calc(max(10px,env(safe-area-inset-bottom)) + 70px);left:50%;transform:translateX(-50%)}
 #grid .g-hint{bottom:calc(max(10px,env(safe-area-inset-bottom)) + 150px);white-space:normal;width:max-content;max-width:calc(100vw - 24px);text-align:center;font-size:13px}
 #grid .g-goal{top:calc(max(8px,env(safe-area-inset-top)) + 0px)} #grid .g-goal ul{font-size:11.5px}
 #grid .g-order{flex-direction:column}
}
`;
{ const st=document.createElement("style"); st.id="gridCss"; st.textContent=CSS; document.head.appendChild(st); }

const $g=s=>G.root&&G.root.querySelector(s);
const tk=()=>G.speed||1;
const sleep=ms=>new Promise(r=>setTimeout(r,ms/tk()));
const iso=(c,r)=>({x:(c-r)*HX, y:(c+r)*HY});
const key=(c,r)=>c+","+r;
const cheb=(a,b)=>Math.max(Math.abs(a.c-b.c),Math.abs(a.r-b.r));
const manh=(a,b)=>Math.abs(a.c-b.c)+Math.abs(a.r-b.r);
const onBoard=(c,r)=>c>=0&&r>=0&&c<COLS&&r<ROWS;
const elCol=el=>(EL[el]||{}).color||"#c9a45a";
const alive=side=>G.units.filter(u=>u.alive&&(!side||u.side===side));
const unitAt=(c,r)=>G.units.find(u=>u.alive&&u.c===c&&u.r===r);
const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const rgba=(hex,a)=>{ const n=parseInt(hex.slice(1),16); return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`; };

/* ---------- art: which drawing a fighter uses and which way it faces ---------- */
function artOf(id){ const I=window.IDLE&&IDLE[id]; if(I) return {src:I.src, look:I.look||"r"};
  const src=battleArt(id)||UNITS[id].stand||UNITS[id].img; return {src, look:(window.SCENE_LOOK&&SCENE_LOOK[id])||"r"}; }
const bossK=u=>u.d.boss?(u.d.bossK||1.25):1;

/* ---------- moves on the board ---------- */
const reachOf=m=>m.range==="ranged"?3:1;               // ranged moves hit up to 3 tiles away, melee moves the next tile
const supportM=m=>["ally","allies","self"].includes(m.area);
function inRange(from,to,m){ return m.range==="ranged"?manh(from,to)<=3&&manh(from,to)>0:cheb(from,to)===1; }
function mvOf(u){ if(u.mvX) return u.mvX; return u.d.boss?2:(u.spd>=115?4:3); }
function usableG(u,m){ return !(u.st.sealed&&m.kind!=="basic")&&!(u.cds[m.name]>0); }

/* the tiles a fighter can walk to this turn (through friends, never through foes or rocks) */
function reach(u,through){ const out=new Map([[key(u.c,u.r),0]]), q=[[u.c,u.r,0]], mv=mvOf(u);
  while(q.length){ const [c,r,d]=q.shift(); if(d>=mv) continue;
    for(const [dc,dr] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nc=c+dc, nr=r+dr, k=key(nc,nr); if(!onBoard(nc,nr)||G.rock.has(k)||out.has(k)) continue;
      const o=unitAt(nc,nr); if(o&&o.side!==u.side) continue; out.set(k,d+1); q.push([nc,nr,d+1]); } }
  if(!through) for(const k of [...out.keys()]){ const [c,r]=k.split(",").map(Number); const o=unitAt(c,r); if(o&&o!==u) out.delete(k); }   // walk through teammates, never stop on one
  return out; }

/* who a move can be aimed at from a tile */
function targetsFrom(u,m,t){ const at={c:t.c,r:t.r};
  if(m.area==="self"||m.area==="allies") return [u];
  if(m.area==="ally") return alive(u.side).filter(a=>a===u||manh(at,a)<=3);
  return alive(u.side==="p"?"e":"p").filter(f=>inRange(at,f,m)); }
/* everyone a move hits when aimed at t */
function hitsOf(u,m,t,from){ from=from||u; const foes=alive(u.side==="p"?"e":"p"), friends=alive(u.side);
  switch(m.area){
    case "self": return [u];
    case "allies": return friends.filter(a=>cheb(from,a)<=2);
    case "ally": return [t];
    case "all": return foes.filter(f=>cheb(t,f)<=2);
    case "splash": return foes.filter(f=>cheb(t,f)<=1);
    case "column": { const dc=Math.sign(t.c-from.c), dr=Math.sign(t.r-from.r); return foes.filter(f=>f===t||[1,2].some(k=>f.c===t.c+dc*k&&f.r===t.r+dr*k)); }
    case "row": case "front": case "back": { const dc=Math.sign(t.c-from.c), dr=Math.sign(t.r-from.r), pc=dr!==0?1:0, pr=dc!==0?1:0;   // a line across the attack
      return foes.filter(f=>f===t||[-1,1].some(k=>f.c===t.c+pc*k&&f.r===t.r+pr*k)); }
    default: return [t]; } }

/* ---------- action tiles: every tile a fighter can reach this turn carries one action ----------
   beige = just move · orange = attack · purple = one of the fighter's skills · green = a helping skill.
   Tap a tile: the fighter walks there and does what the tile says. */
/* ---------- how a turn works (as in the tile battler this copies):
   the team shares Meta energy (+1 each time a fighter is about to act, up to 20). Before moving, a fighter may cast
   Meta skills (their 2nd and 3rd skills and ultimate) from where they stand. Then they take one lit tile, which ends their action:
   white = move, green = defend (30% less damage), red = basic attack on the nearest enemy, purple = their first skill (free),
   gold = combined attack with a teammate who hasn't acted yet. Your whole team acts, in team order, then every enemy. ---------- */
const basicOf=u=>{ const n=u.d.moves.filter(m=>m.kind!=="ult"); return n.find(m=>m.kind==="basic")||n[0]; };
const exOf=u=>u.d.moves.find(m=>m.kind==="skill");
const metaCost=m=>m.kind==="ult"?8:(m.mcost||(m.power>=1.7?5:m.power>=1.35?4:3));   // guides: Meta skills 3-5, ultimates 8
function metaSkills(u){ if(u._ms&&u._msFor===u.d.moves) return u._ms; u._msFor=u.d.moves; const ex=exOf(u); let list=u.d.moves.filter(m=>m.kind!=="basic"&&m!==ex);
  if(!list.length&&ex&&!supportM(ex)) list=[Object.assign({},ex,{kind:"ult",name:ex.name+" Max",power:(ex.power||1)*1.6,cost:8,cd:0,desc:(ex.desc||"")+" Meta version: 60% stronger."})];
  return u._ms=list; }
function bestTarget(u,m,t){ const foes=alive(u.side==="p"?"e":"p").filter(f=>inRange(t,f,m)); if(!foes.length) return null;
  const tn=u.st.taunt>0&&G.taunter&&G.taunter.alive&&G.taunter.side!==u.side?G.taunter:null; if(tn) return foes.includes(tn)?tn:null;
  return foes.sort((a,b)=>manh(t,a)-manh(t,b)||a.hp/a.maxhp-b.hp/b.maxhp)[0]; }   // the nearest enemy
function helpTarget(u,m,t){ const fr=alive(u.side);
  if(m.area==="self"||m.area==="allies"){ const need=fr.filter(a=>cheb(t,a)<=2&&a.hp<a.maxhp*.9).length; return (m.shield||need)?u:null; }
  const c=fr.filter(a=>manh(t,a)<=3&&(m.shield||a.hp<a.maxhp*.9)).sort((a,b)=>a.hp/a.maxhp-b.hp/b.maxhp); return c[0]||null; }
function planTiles(u){ const R=reach(u), out=new Map(), foes=alive(u.side==="p"?"e":"p");
  for(const [k,d] of R){ const [c,r]=k.split(",").map(Number); out.set(k,{c,r,d,type:"move"}); }
  const basic=basicOf(u), ex=exOf(u);
  if(basic&&!supportM(basic)) for(const t of out.values()){ const tg=bestTarget(u,basic,t); if(tg){ t.type="atk"; t.m=basic; t.tg=tg; } }
  let seed=G.round*131+u.c*17+u.r*29+u.hp%97; const rn=()=>(seed=(seed*16807+7)%2147483647)/2147483647;
  // gold: a teammate who hasn't acted yet can also reach this tile's target
  const mates=alive(u.side).filter(a=>a!==u&&!a.done&&!(a.st.stun>0)&&basicOf(a)&&!supportM(basicOf(a)));
  const golds=[]; for(const t of out.values()){ if(t.type!=="atk") continue; const p=mates.filter(a=>manh(a,t.tg)<=mvOf(a)+reachOf(basicOf(a))).sort((a,b)=>manh(a,t.tg)-manh(b,t.tg))[0]; if(p) golds.push([t,p]); }
  const seen=new Set(); golds.sort((a,b)=>a[0].d-b[0].d).forEach(([t,p])=>{ if(seen.size>=2||seen.has(t.tg)) return; seen.add(t.tg); t.type="gold"; t.mate=p; });
  if(ex&&!(u.st.sealed>0)&&rn()<.7){ const sup=supportM(ex), tg=t=>sup?helpTarget(u,ex,t):bestTarget(u,ex,t);
    [...out.values()].filter(t=>t.type!=="gold"&&tg(t)).map(t=>[t,rn()]).sort((a,b)=>a[1]-b[1]).slice(0,1).forEach(([t])=>{ t.type="skill"; t.m=ex; t.sup=sup; t.tg=tg(t); }); }
  // green: defend where you stand, and on the safest free tile
  const me=out.get(key(u.c,u.r)); if(me&&me.type==="move") me.type="def";
  const far=t=>foes.length?Math.min(...foes.map(f=>manh(t,f))):0;
  [...out.values()].filter(t=>t.type==="move").sort((a,b)=>far(b)-far(a)).slice(0,1).forEach(t=>t.type="def");
  return out; }
const TILE={ move:["rgba(236,222,190,.45)","rgba(255,244,215,.75)",null], def:["rgba(70,180,100,.52)","rgba(150,255,170,.9)","shield"],
  atk:["rgba(225,80,60,.55)","rgba(255,150,120,.9)","swords"], skill:["rgba(170,96,226,.6)","rgba(222,170,255,.95)","spark"], gold:["rgba(240,186,50,.66)","rgba(255,234,150,1)","burst"], walk:["rgba(236,222,190,.12)","rgba(255,244,215,.32)",null] };
const ICO={}; function icoImg(n){ if(ICO[n]) return ICO[n]; const i=new Image(); i.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" color="#fff">${ICONS[n]||""}</svg>`); return ICO[n]=i; }
/* crystals: whoever ends a move on one takes it. red = next hit is a sure critical, yellow = +3 Meta, green = heal 25% */
const GEM={crit:"#ff5a4a",meta:"#ffd23a",heal:"#5dff8a"};
function spawnItem(n){ const kinds=["crit","meta","heal"];
  for(let i=0;i<n;i++){ const free=[]; for(let c=2;c<=5;c++) for(let r=0;r<ROWS;r++){ const k=key(c,r); if(!G.rock.has(k)&&!G.items.has(k)&&!unitAt(c,r)) free.push(k); }
    if(!free.length) return; G.items.set(free[Math.floor(Math.random()*free.length)],kinds[(G.items.size+G.round+i)%3]); } }
function pickup(u){ const k=key(u.c,u.r), it=G.items&&G.items.get(k); if(!it) return; G.items.delete(k); const f=feetW(u); if(it==="bomb") return blast(u.c,u.r,u); if(it==="chest") return openChest(u); burst(f.x,f.y-40,GEM[it],18,200);
  if(it==="crit"){ u.critNext=true; pop(u,"SURE CRIT","note"); }
  else if(it==="meta"){ G.energy[u.side]=Math.min(EMAX,G.energy[u.side]+3); pop(u,"+3 META","heal"); renderSkills(); }
  else gHeal(u,u.maxhp*.25); }
function gem(cx,x,y,kind){ const col=GEM[kind], b=Math.sin(G.t*3+x)*4, h=30; cx.save(); cx.fillStyle="rgba(0,0,0,.35)"; cx.beginPath(); cx.ellipse(x,y+2,14,6,0,0,7); cx.fill();
  cx.shadowColor=col; cx.shadowBlur=18; cx.fillStyle=col; cx.beginPath(); cx.moveTo(x,y-h-10+b); cx.lineTo(x+11,y-h+4+b); cx.lineTo(x,y-10+b); cx.lineTo(x-11,y-h+4+b); cx.closePath(); cx.fill();
  cx.shadowBlur=0; cx.fillStyle="rgba(255,255,255,.55)"; cx.beginPath(); cx.moveTo(x,y-h-10+b); cx.lineTo(x+4,y-h+2+b); cx.lineTo(x,y-h+10+b); cx.lineTo(x-4,y-h+2+b); cx.closePath(); cx.fill(); cx.restore(); }
/* explosive charges: whoever steps on one sets it off. Every fighter within 1 tile, friend or foe, loses 15% max HP (bosses 6%) */
function placeBombs(n){ const free=[]; for(let c=3;c<=4;c++) for(let r=0;r<ROWS;r++){ const k=key(c,r); if(!G.rock.has(k)&&!G.items.has(k)&&!unitAt(c,r)) free.push(k); }
  for(let i=0;i<n&&free.length;i++) G.items.set(free.splice(Math.floor(Math.random()*free.length),1)[0],"bomb"); }
const blastHit=x=>Math.round(x.maxhp*(x.d.boss?.06:.15));
function blast(c,r,by){ const p=iso(c,r); burst(p.x,p.y-30,"#ff8a3a",40,380); burst(p.x,p.y-30,"#fff1b0",18,220); ringFx(p.x,p.y,"#ff7a2a",true); G.shake=20;
  pop(by,"BOOM","crit");
  for(const x of G.units.filter(x=>x.alive&&cheb(x,{c,r})<=1)){ const d=blastHit(x); gHurt(x,d,by.side!==x.side?by:null); flash(x); pop(x,"-"+d.toLocaleString(),"dmg"); knock(x,{c,r,ox:0,oy:0}); } }
function bombScore(u,T){ let s=0; for(const x of G.units.filter(x=>x.alive&&(x===u||cheb(x,T)<=1))){ const d=Math.min(x.hp,blastHit(x)); s+=(x.side===u.side?-1.4:1)*d; } return s; }
function bombG(cx,x,y){ const b=Math.sin(G.t*6+x)*.5+.5; cx.save(); cx.fillStyle="rgba(0,0,0,.4)"; cx.beginPath(); cx.ellipse(x,y+2,16,7,0,0,7); cx.fill();
  const g=cx.createRadialGradient(x-5,y-22,2,x,y-16,17); g.addColorStop(0,"#6b6f7a"); g.addColorStop(1,"#15171c"); cx.fillStyle=g; cx.beginPath(); cx.arc(x,y-16,15,0,7); cx.fill();
  cx.strokeStyle="#c9a45a"; cx.lineWidth=3; cx.beginPath(); cx.moveTo(x+6,y-29); cx.quadraticCurveTo(x+12,y-38,x+9,y-43); cx.stroke();
  cx.shadowColor="#ff7a2a"; cx.shadowBlur=14+b*12; cx.fillStyle=b>.5?"#fff1b0":"#ff7a2a"; cx.beginPath(); cx.arc(x+9,y-44,3+b*2,0,7); cx.fill();
  cx.shadowBlur=0; cx.strokeStyle="rgba(255,90,60,.8)"; cx.lineWidth=2; cx.beginPath(); cx.moveTo(x-9,y-16); cx.lineTo(x+9,y-16); cx.stroke(); cx.restore(); }
const wingChance=u=>Math.min(.15,.01+Math.max(0,u.spd-95)/300+(u.st&&u.st.haste>0?.1:0));   // guides: 1% base, faster fighters more often

/* ---------- tutorial: the tile board's lessons, in the game's own tip box (tutTip in index.html).
   Each shows once, in any battle, never in AUTO; "Skip tutorial" turns them all off. ---------- */
const tutG=(k,el,title,text)=>(G.auto||G.over||typeof tutTip!=="function"||tutSeen(k))?Promise.resolve(false):tutTip(k,el,title,text);
function tilesRect(plan){ let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  for(const T of plan.values()){ const p=iso(T.c,T.r); for(const [dx,dy] of [[-HX,0],[HX,0],[0,-HY],[0,HY]]){ const q=toScreen(p.x+dx,p.y+dy); x0=Math.min(x0,q.x); x1=Math.max(x1,q.x); y0=Math.min(y0,q.y); y1=Math.max(y1,q.y); } }
  x0=Math.max(4,x0); y0=Math.max(4,y0); x1=Math.min(innerWidth-4,x1); y1=Math.min(innerHeight-4,y1);
  return {getBoundingClientRect:()=>({left:x0,top:y0,right:x1,bottom:y1,width:x1-x0,height:y1-y0})}; }
async function tutTurn(u){ await sleep(350); const still=()=>G.sel&&G.sel.u===u&&!G.sel.cast&&G.sel.plan;
  if(!still()) return;
  await tutG("g_tiles2",tilesRect(G.sel.plan),"Tile Battles","Every <b>lit tile</b> is an action. <b>White</b> moves, <b>green</b> defends (30% less damage), <b>red</b> attacks the nearest enemy, <b>purple</b> uses your skill for free. Tap one: your fighter walks there and does it, and that ends their action.");
  if(!still()) return;
  await tutG("g_goal2",$g(".g-goal"),"Turns and Stars","Your whole team acts, in team order, then every enemy. Win within <b>10 turns</b>. Each goal here is a star.");
  if(!still()) return;
  const gold=new Map([...G.sel.plan].filter(([k,t])=>t.type==="gold"));
  if(gold.size) await tutG("g_gold",tilesRect(gold),"Combined Attacks","A <b>gold</b> tile means a teammate who hasn't acted yet can hit the same enemy. Step on it and you both strike together for big damage, then <b>swap places</b>. It uses up your teammate's action too.");
  if(!still()) return;
  if(metaSkills(u).some(m=>canCast(u,m))) await tutG("g_meta2",$g(".g-skills"),"Meta Skills","Your team shares <b>Meta</b> energy: +1 each time a fighter is about to act, up to 20. Cast these skills <b>before</b> you move, from where you stand. You still take a tile after.");
  if(!still()) return;
  if([...G.items.values()].includes("bomb")) await tutG("g_bomb",null,"Explosive Charges","The black charges <b>explode</b> when anyone steps on them: every fighter within 1 tile, yours too, loses 15% of their HP. Walk in when enemies crowd around one.");
  if(!still()) return;
  if(G.items.size) await tutG("g_gems",null,"Crystals","Whoever <b>ends a move</b> on a crystal takes it. <b>Red</b>: next hit is a sure critical. <b>Yellow</b>: +3 Meta. <b>Green</b>: heals. Enemies can grab them too!");
  if(!still()) return;
  await tutG("g_hold",$g(".g-card"),"Know your foe","<b>Hold</b> any fighter to see their stats and skills. Hold a skill button to read what it does.");
}

/* ---------- damage, healing and effects ---------- */
function gCalc(a,t,power,m){ const eff=effMult(a.el,t.el);
  const rage=G.round>LIMIT-3?1+.12*(G.round-(LIMIT-3)):1;
  let d=a.atk*(a.st.weaken?.75:1)*power*(100/(100+t.def))*2.2*(.92+Math.random()*.16)*eff*(t.st.soak?1.2:1)*(a.lead?1.06:1)*rage*(t.guard?.7:1)*(pv(a,"dmg",t,m||null)||1)*(pv(t,"taken",a,m||null)||1);
  const crit=a.critNext||Math.random()<(a.crit||.1); a.critNext=false; if(crit) d*=(a.cdmg||1.5);
  return {d:Math.max(1,Math.round(d)),eff,crit}; }
function gHurt(t,d,by){ if(t.shield>0){ const s=Math.min(t.shield,d); t.shield-=s; d-=s; }
  t.hp=Math.max(0,t.hp-d); if(by&&by.side==="p") G.dealt+=d;
  if(t.hp<=0&&t.alive){ t.alive=false; t.combo=null; t.st={}; koFx(t); if(by&&by.alive&&by.side!==t.side) pv(by,"ko",t); } }
function gHeal(t,n){ n=Math.min(t.maxhp-t.hp,Math.round(n)); if(n<=0||!t.alive) return; t.hp+=n; pop(t,"+"+n,"heal"); }
function tryStatus(a,t,s){ if(!s||!s.type||!t.alive) return; const ch=(s.chance==null?1:s.chance)*(1+(a.ehit||0)-(t.res||0));
  if(Math.random()>ch){ pop(t,"RESIST","note"); return; }
  t.st[s.type]=Math.max(t.st[s.type]||0,s.turns||1); if(s.type==="bleed"||s.type==="burn") t.st[s.type+"By"]=a.atk;
  setTimeout(()=>pop(t,s.type.toUpperCase(),"st up"),260); }

/* ---------- passives: every hero's passive runs here through the same hooks as the classic battle ---------- */
let pvWarn=0;
function pv(u,hook,...a){ if(typeof pvCall!=="function") return; try{ return pvCall(u,hook,...a); }catch(e){ if(!pvWarn++) console.warn("grid passive",u.id,hook,e.message); } }
function pvBridge(on){
  if(on){ G._float=window.float; G._log=window.log; G._upd=window.updAll;
    window.float=(u,t,c)=>{ if(u&&u.el$) pop(u,String(t).replace(/[^\x20-\x7e]/g,"").trim(),/heal/.test(c||"")?"heal":/crit/.test(c||"")?"crit":"note"); };
    window.log=()=>{}; window.updAll=()=>{};
    B={grid:true, units:G.units, energy:G.energy, round:0, speed:G.speed, perks:{}, link:{}, stat:null, cur:null}; }
  else if(G._float){ window.float=G._float; window.log=G._log; window.updAll=G._upd; G._float=null; } }
const gv=n=>{ try{ return Function("return typeof "+n+"!=='undefined'?"+n+":null")(); }catch(e){ return null; } };   // page-level consts are not on window
function pvGauge(u){ if(G.explore||!u.pv) return null; const P=gv("PASSIVES"), p=u.d.passive&&P&&P[u.d.passive]; if(!p||!p.gauge) return null; try{ return p.gauge(u); }catch(e){ return null; } }
/* forms: when a passive changes a fighter's form, the board shows that form's drawing */
function formSrc(u){ const SP=gv("SPRITES")||{}, FI=gv("FORM_IDLE")||{}, rig=u.d.rig, st=u.pv&&u.pv.form?2:(u.pv&&u.pv.stage===1?1:0);
  if(st===2){ if(FI[u.id]) return {src:FI[u.id].src,look:FI[u.id].look||"r"}; const od=rig&&SP[rig+"_od"]; if(od&&od.poses&&od.poses.base) return {src:od.poses.base.src,look:u.art0.look}; }
  if(st===1){ const h=rig&&SP[rig+"_half"]; const p=h&&h.poses&&(h.poses.base||h.poses.hready); if(p) return {src:p.src,look:u.art0.look}; }
  return st?null:u.art0; }
function formArt(u){ if(!u.art0) u.art0=u.art; const st=u.pv&&u.pv.form?2:(u.pv&&u.pv.stage===1?1:0); if(u._fa===st) return; const first=u._fa===undefined; u._fa=st;
  const a=formSrc(u)||u.art0; u.art=a; const img=u.el$&&u.el$.querySelector(".g-fig"); if(img&&img.getAttribute("src")!==a.src){ img.src=a.src; img._f=null; }
  if(!first&&u.el$){ const f=feetW(u), FN=gv("FORM_NAME")||{}; burst(f.x,f.y-80,elCol(u.el),30,300); ringFx(f.x,f.y,elCol(u.el),true); G.shake=14;
    pop(u,st===2?(FN[u.id]||"Form change").toUpperCase():st===1?"HALF FORM":"FORM ENDS","crit"); } }

/* ---------- walk-around: before a new story battle the leader walks the area; reach the enemies to start the fight ---------- */
function chestG(cx,x,y){ const b=Math.sin(G.t*2.4+x)*.5+.5; cx.save(); cx.fillStyle="rgba(0,0,0,.4)"; cx.beginPath(); cx.ellipse(x,y+2,22,9,0,0,7); cx.fill();
  cx.fillStyle="#6b3f1f"; cx.fillRect(x-20,y-26,40,24); cx.fillStyle="#8a5428"; cx.beginPath(); cx.moveTo(x-20,y-26); cx.quadraticCurveTo(x,y-44,x+20,y-26); cx.closePath(); cx.fill();
  cx.strokeStyle="#e0b54a"; cx.lineWidth=3; cx.strokeRect(x-20,y-26,40,24); cx.beginPath(); cx.moveTo(x-20,y-26); cx.quadraticCurveTo(x,y-44,x+20,y-26); cx.stroke();
  cx.shadowColor="#ffd23a"; cx.shadowBlur=10+b*14; cx.fillStyle="#ffd23a"; cx.fillRect(x-4,y-24,8,9); cx.restore(); }
function openChest(u){ const f=feetW(u), n=30+10*Math.floor(G.mi/10); burst(f.x,f.y-40,"#ffd23a",26,260); pop(u,"+"+n+" "+((window.WORLD&&WORLD.currency)||"gold").toUpperCase(),"heal");
  S.gold=(S.gold||0)+n; S.chests=S.chests||{}; (S.chests[G.mi]=S.chests[G.mi]||[]).push(key(u.c,u.r)); if(typeof save==="function") save(); }
function exPath(from,goal){ const seen=new Set([key(from.c,from.r)]), q=[[from.c,from.r]];
  while(q.length){ const [c,r]=q.shift(); if(goal(c,r)) return true; for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){ const n=c+a, m=r+b, k=key(n,m); if(!onBoard(n,m)||seen.has(k)||G.rock.has(k)||unitAt(n,m)) continue; seen.add(k); q.push([n,m]); } } return false; }
function exCam(L){ if(G.W>=G.H){ fit(false); return; } const f=feetW(L); G.base={x:f.x+(G.H>G.W?0:HX*1.2), y:f.y-FIG_H*.35, z:G.zEx}; Object.assign(G.camT,G.base); G.pan={x:0,y:0}; }
function exPlan(L){ const R=reach(L), out=new Map(); for(const [k,d] of R){ if(!d) continue; const [c,r]=k.split(",").map(Number); out.set(k,{c,r,d,type:"walk"}); } return out; }
function gridExplore(i){ return new Promise(resolve=>{
  const ms=MISSIONS[i]; if(G.on) gClose(); COLS=13; ROWS=7;
  Object.assign(G,{on:true, explore:true, mi:i, ms, units:[], round:1, over:false, energy:{p:0,e:0}, items:new Map(), phase:"p", speed:1, auto:false, dealt:0, rock:new Set(),
    fx:[], pops:[], cam:{x:0,y:0,z:1}, camT:{x:0,y:0,z:1}, pan:{x:0,y:0}, sel:null, hover:null, waiting:null, splash:null});
  const lid=ms.solo&&S.owned[ms.solo]?ms.solo:S.leader, L=makeUnit(lid,S.owned[lid].lvl,"p",3); L.lead=true; L.mvX=40; place(L,[1,3]);
  const foes=ms.enemies.slice().sort((a,b)=>(UNITS[b.u].boss?1:0)-(UNITS[a.u].boss?1:0)).slice(0,3);
  foes.forEach((e,k)=>{ const u=makeUnit(e.u,e.lvl,"e",0); place(u,[[11,3],[12,2],[12,4]][k]); });
  let seed=(i+7)*7919; const rnd=()=>(seed=(seed*49297+233280)%233280)/233280;
  for(let n=0;n<14;n++){ const c=3+Math.floor(rnd()*7), r=Math.floor(rnd()*ROWS), k=key(c,r); G.rock.add(k); if(!exPath(L,(c2,r2)=>c2>=10)) G.rock.delete(k); }
  const got=(S.chests&&S.chests[i])||[]; let placed=0;
  for(let n=0;n<40&&placed<2;n++){ const c=4+Math.floor(rnd()*6), r=Math.floor(rnd()*ROWS), k=key(c,r); if(G.rock.has(k)||G.items.has(k)||got.includes(k)) continue; if(!exPath(L,(a,b)=>a===c&&b===r)) continue; G.items.set(k,"chest"); placed++; }
  build(); G.root.classList.add("explore"); ground(); fit(true); G.zEx=Math.min(G.base.z*1.55, G.H>G.W?.78:1.05); exCam(L); Object.assign(G.cam,G.camT);
  $g(".g-where").innerHTML=`<b>${ms.name}</b><small>${ms.chapter} · walk to the enemies</small>`;
  G.last=performance.now(); G.raf=requestAnimationFrame(frame);
  let fin=false; const done=go=>{ if(fin) return; fin=true; G.exDone=null; const w=G.waiting; G.waiting=null; gClose(); G.explore=false; COLS=8; ROWS=6; resolve(go); };
  G.exDone=done;
  (async()=>{ G.cur=L; renderCard(L); hint("Tap the ground to walk. Reach the enemies to start the battle");
    tutG("g_explore",null,"Explore","Before a new battle your leader walks the area. <b>Tap the ground</b> to walk, open <b>chests</b> on the way, and walk up to the enemies to start the fight. <b>Skip</b> jumps straight to the battle.");
    while(!fin&&G.on){ G.sel={u:L,plan:exPlan(L)}; const ch=await new Promise(r=>G.waiting=r); if(fin) return;
      if(!ch||ch.type!=="tile") continue; G.sel=null; await walk(L,ch.T.c,ch.T.r); exCam(L);
      const near=alive("e").find(e=>cheb(e,L)<=1);
      if(near){ banner("Battle!",`${near.name} blocks the way`,"start"); alive("e").forEach(e=>{ e.face=feetW(L).x<feetW(e).x?"l":"r"; }); await sleep(1100); done(true); return; } } })().catch(e=>{ console.error(e); done(true); });
}); }
window.gridExplore=gridExplore;

/* ---------- the battle ---------- */
function gridBattle(i){
  const ms=MISSIONS[i]; if(G.on) gClose(); COLS=8; ROWS=6; G.explore=false;
  fixLeader(S);
  const sq=ms.solo&&S.owned[ms.solo]?[{id:ms.solo,slot:3}]:S.squad.slice();
  Object.assign(G,{on:true, mi:i, ms, sq, units:[], round:0, over:false, energy:{p:2,e:2}, items:new Map(), phase:"p", speed:(SET().speed||1), auto:false, dealt:0, rock:new Set(),
    fx:[], pops:[], cam:{x:0,y:0,z:1}, camT:{x:0,y:0,z:1}, pan:{x:0,y:0}, sel:null, hover:null, waiting:null, splash:null});
  // fighters: heroes on the left of the board, enemies on the right
  const PSPOT=[[2,2],[1,1],[1,4],[0,3],[2,4],[0,0]], ESPOT=[[5,3],[6,1],[6,4],[7,2],[5,0],[7,5],[6,3],[7,0]];
  const bySlot=(a,b)=>[3,1,5,7].indexOf(a.slot)-[3,1,5,7].indexOf(b.slot);
  sq.slice().sort(bySlot).forEach((s,k)=>{ const o=S.owned[s.id]; if(!o) return; const u=makeUnit(s.id,o.lvl,"p",0); if(s.id===(ms.solo||S.leader)) u.lead=true;
    if(u.sets&&u.sets.bulwark===3) u.shield=Math.round(u.maxhp*.15); place(u,PSPOT[k]); });
  ms.enemies.slice().sort(bySlot).forEach((e,k)=>{ const u=makeUnit(e.u,e.lvl,"e",0,e.bd); if(ms.foeK){ u.maxhp=u.hp=Math.round(u.maxhp*ms.foeK); u.atk=Math.round(u.atk*Math.min(1,ms.foeK+.15)); }
    if(u.d.boss){ u.maxhp=u.hp=Math.round(u.maxhp*.6); /* tile battles end at turn 10, so bosses carry less HP than in the classic battle */ } place(u,ESPOT[k]||ESPOT[k%ESPOT.length]); });
  // a few rocks on the board, the same ones every time you play this battle
  let seed=(i+1)*9301; const rnd=()=>(seed=(seed*49297+233280)%233280)/233280;
  for(let n=0;n<4;n++){ const c=2+Math.floor(rnd()*4), r=Math.floor(rnd()*ROWS); if(!unitAt(c,r)) G.rock.add(key(c,r)); }
  spawnItem(3); placeBombs(ms.solo?1:2);
  build(); ground(); fit(true);
  pvBridge(true); G.units.forEach(u=>{ pv(u,"init"); formArt(u); });
  G.last=performance.now(); G.raf=requestAnimationFrame(frame);
  banner(`${ms.chapter} · ${ms.name}`,"Defeat every enemy within "+LIMIT+" turns","start");
  sleep(1500).then(loop).catch(e=>console.error(e));
}
function place(u,[c,r]){ u.c=c; u.r=r; u.ox=0; u.oy=0; u.jump=0; u.face=u.side==="p"?"r":"l"; u.art=artOf(u.id); u.cds={}; u.st=u.st||{}; G.units.push(u); }

/* ---------- screen ---------- */
function build(){
  const o=document.createElement("div"); o.id="grid"; G.root=o;
  o.innerHTML=`<canvas class="g-cv"></canvas><div class="g-world"></div><canvas class="g-fxc"></canvas>
   <div class="g-top"><button class="g-b" data-g="exit" aria-label="Leave battle">${icon("close")}</button><button class="g-b" data-g="speed"><b>${G.speed}x</b></button><button class="g-b" data-g="auto"><b>AUTO</b></button><button class="g-b g-skip" data-g="skip"><b>SKIP</b></button></div><div class="g-where"></div>
   <div class="g-order"></div>
   <div class="g-goal"><div class="g-turn"><small>Turn</small><b id="gTurn">1</b><small>/${LIMIT}</small></div><ul>${starGoals().map((g,k)=>`<li data-k="${k}">${g}</li>`).join("")}</ul></div>
   <div class="g-card"></div><div class="g-skills"></div><div class="g-hint"></div><div class="g-ban"></div><div class="g-splash"></div>`;
  document.body.appendChild(o); document.body.classList.add("ingrid");
  const W=$g(".g-world");
  for(const u of G.units){ const el=document.createElement("div"); el.className="g-u "+u.side+(u.d.boss?" boss":""); el.id="g"+u.uid;
    el.innerHTML=`<div class="g-ring"></div><img class="g-fig" src="${u.art.src}" alt="" style="height:${FIG_H*(u.d.figK||1)*bossK(u)}px"><div class="g-bar" style="bottom:${FIG_H*(u.d.figK||1)*bossK(u)*.98}px"><span class="g-lv">${u.lvl}</span><i class="g-hpw"><i class="g-hp"></i><i class="g-sh"></i></i><span class="g-el">${icon(u.el)}</span></div><div class="g-sts"></div>`;
    W.appendChild(el); u.el$=el; }
  o.addEventListener("pointerdown",pDown); o.addEventListener("pointermove",pMove); o.addEventListener("pointerup",pUp); o.addEventListener("pointercancel",()=>G.drag=null);
  o.addEventListener("contextmenu",e=>e.preventDefault());
  o.querySelector(".g-top").addEventListener("click",e=>{ const b=e.target.closest("[data-g]"); if(!b) return; e.stopPropagation(); const k=b.dataset.g;
    if(G.explore){ if(k==="skip") G.exDone&&G.exDone(true); if(k==="exit") G.exDone&&G.exDone(false); return; }
    if(k==="exit"){ if(confirm("Leave this battle? It counts as a loss.")) { G.over=true; gClose(); closeBattle(); } }
    if(k==="speed"){ G.speed=G.speed>=3?1:G.speed+1; b.innerHTML=`<b>${G.speed}x</b>`; }
    if(k==="auto"){ G.auto=!G.auto; b.classList.toggle("on",G.auto); if(G.auto&&G.waiting) { const w=G.waiting; G.waiting=null; w("auto"); } } });
  o.querySelector(".g-splash").addEventListener("click",()=>{ if(G.splash) G.splash(); });
  addEventListener("resize",onResize);
  sizeCv();   // every new board gets fresh canvases: size them now, not only the first time
  renderOrder(); renderCard(null); renderSkills();
}
function onResize(){ if(!G.on) return; sizeCv(); fit(false); if(G.explore){ G.zEx=Math.min(G.base.z*1.55,.78); const L=G.units.find(u=>u.side==="p"); if(L) exCam(L); } }
function sizeCv(){ const dpr=Math.min(2,devicePixelRatio||1); G.dpr=dpr; G.W=innerWidth; G.H=innerHeight;
  for(const c of G.root.querySelectorAll("canvas")){ c.width=G.W*dpr; c.height=G.H*dpr; } }
function fit(snap){ if(!G.W) sizeCv(); const port=G.H>G.W, bw=(COLS+ROWS)*HX, bh=(COLS+ROWS)*HY+FIG_H*.9;
  const z=port?Math.min(G.W/(bw*.9),G.H/(bh*1.5)):Math.min(G.W/(bw*.92),(G.H*1.04)/bh);
  const mid=iso((COLS-1)/2,(ROWS-1)/2);
  G.base={x:mid.x, y:mid.y-FIG_H*.32+(port?-10:28), z}; Object.assign(G.camT,G.base); G.pan={x:0,y:0}; if(snap) Object.assign(G.cam,G.base); }
function focus(pts,zk=1.18){ const x=pts.reduce((s,p)=>s+p.x,0)/pts.length, y=pts.reduce((s,p)=>s+p.y,0)/pts.length;
  const w=G.H>G.W?.25:.55; G.camT={x:G.base.x*(1-w)+x*w, y:G.base.y*(1-w)+(y-FIG_H*.35)*w, z:G.base.z*(G.H>G.W?Math.min(zk,1.12):zk)}; G.pan={x:0,y:0}; }
function unfocus(){ Object.assign(G.camT,G.base); }
const toScreen=(x,y)=>({x:(x-G.cam.x-G.pan.x)*G.cam.z+G.W/2, y:(y-G.cam.y-G.pan.y)*G.cam.z+G.H/2});
const toWorld=(sx,sy)=>({x:(sx-G.W/2)/G.cam.z+G.cam.x+G.pan.x, y:(sy-G.H/2)/G.cam.z+G.cam.y+G.pan.y});
function tileAt(sx,sy){ const w=toWorld(sx,sy), a=w.x/HX, b=w.y/HY, c=Math.round((a+b)/2), r=Math.round((b-a)/2); return onBoard(c,r)?{c,r}:null; }
const feetW=u=>{ const p=iso(u.c,u.r); return {x:p.x+u.ox, y:p.y+u.oy}; };

/* ---------- the ground: painted once per battle from the colours of its backdrop ---------- */
function ground(){
  const bg=(BATTLE_BG[G.mi]||{}).src, pad=520, bw=(COLS+ROWS)*HX, bh=(COLS+ROWS)*HY;
  const cv=document.createElement("canvas"), K=.75; cv.width=(bw+pad*2)*K; cv.height=(bh+pad*2)*K; G.gnd={cv, x0:-ROWS*HX-pad, y0:-pad+(-HY), K};
  const cx=cv.getContext("2d");
  const paint=(img)=>{ let base="#2b3327", hi="#4d5a3c", lo="#151a14";
    if(img){ const s=document.createElement("canvas"); s.width=40; s.height=20; const sx=s.getContext("2d"); sx.drawImage(img,0,img.height*.62,img.width,img.height*.38,0,0,40,20);
      const d=sx.getImageData(0,0,40,20).data; let R=0,Gg=0,Bb=0,n=0; for(let k=0;k<d.length;k+=4){ R+=d[k]; Gg+=d[k+1]; Bb+=d[k+2]; n++; } R/=n; Gg/=n; Bb/=n;
      const mix=(m,a)=>`rgb(${Math.round(R*m+a)},${Math.round(Gg*m+a)},${Math.round(Bb*m+a)})`; base=mix(1.05,16); hi=mix(1.6,34); lo=mix(.5,2); }
    cx.fillStyle=base; cx.fillRect(0,0,cv.width,cv.height);
    if(img){ cx.save(); cx.globalAlpha=.28; cx.filter="blur(1.5px)"; const h=img.height*.4; for(let t=0;t<3;t++) cx.drawImage(img,0,img.height-h,img.width,h,-t*cv.width*.35,t*cv.height*.33,cv.width*1.4,cv.height*.42); cx.restore(); }
    let sd=(G.mi+3)*7717; const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
    for(let k=0;k<70;k++){ const x=rn()*cv.width, y=rn()*cv.height, r=(60+rn()*220)*K, g=cx.createRadialGradient(x,y,0,x,y,r); const c=rn()<.5?hi:lo;
      g.addColorStop(0,c); g.addColorStop(1,"rgba(0,0,0,0)"); cx.globalAlpha=.18+rn()*.22; cx.fillStyle=g; cx.beginPath(); cx.ellipse(x,y,r,r*.58,0,0,7); cx.fill(); }
    cx.globalAlpha=1;
    { const mx=(-G.gnd.x0+iso((COLS-1)/2,(ROWS-1)/2).x)*K, my=(-G.gnd.y0+iso((COLS-1)/2,(ROWS-1)/2).y)*K, R=bw*.75*K, g=cx.createRadialGradient(mx,my,0,mx,my,R);
      g.addColorStop(0,"rgba(255,236,200,.30)"); g.addColorStop(.55,"rgba(255,220,170,.10)"); g.addColorStop(1,"rgba(0,0,0,0)"); cx.fillStyle=g; cx.save(); cx.translate(mx,my); cx.scale(1,.6); cx.translate(-mx,-my); cx.beginPath(); cx.arc(mx,my,R,0,7); cx.fill(); cx.restore();
      const v=cx.createRadialGradient(mx,my,R*.6,mx,my,R*2.2); v.addColorStop(0,"rgba(0,0,0,0)"); v.addColorStop(1,"rgba(0,0,0,.55)"); cx.fillStyle=v; cx.fillRect(0,0,cv.width,cv.height); }
    for(let k=0;k<26;k++){ const x=rn()*cv.width, y=rn()*cv.height, r=(8+rn()*26)*K; cx.fillStyle="rgba(0,0,0,.35)"; cx.beginPath(); cx.ellipse(x+r*.2,y+r*.35,r*1.1,r*.5,0,0,7); cx.fill();
      cx.fillStyle=lo; cx.beginPath(); cx.ellipse(x,y,r,r*.62,0,0,7); cx.fill(); cx.fillStyle=hi; cx.globalAlpha=.55; cx.beginPath(); cx.ellipse(x-r*.15,y-r*.18,r*.62,r*.32,0,0,7); cx.fill(); cx.globalAlpha=1; }
    // drifting motes in a loose lattice around the board
    G.motes=[]; for(let k=0;k<90;k++) G.motes.push({x:G.gnd.x0+rn()*(bw+pad*2), y:G.gnd.y0+rn()*(bh+pad*2), p:rn()*6.28, s:.6+rn()*1.2});
    G.gndCol={base,hi,lo}; };
  const img=new Image(); img.onload=()=>paint(img); img.onerror=()=>paint(null); paint(null); if(bg) img.src=bg;
}

/* ---------- drawing, every frame ---------- */
function frame(now){ if(!G.on) return; const dt=Math.min(.05,(now-G.last)/1000); G.last=now; G.t=(G.t||0)+dt;
  const k=1-Math.exp(-dt*7); for(const p of ["x","y","z"]) G.cam[p]+=(G.camT[p]-G.cam[p])*k;
  if(G.shake>0){ G.shake=Math.max(0,G.shake-dt*40); }
  drawBoard(); placeUnits(); drawFx(dt); G.raf=requestAnimationFrame(frame); }
function diamond(cx,x,y,s=1){ cx.beginPath(); cx.moveTo(x,y-HY*s); cx.lineTo(x+HX*s,y); cx.lineTo(x,y+HY*s); cx.lineTo(x-HX*s,y); cx.closePath(); }
function drawBoard(){ const c=G.root.querySelector(".g-cv"), cx=c.getContext("2d"), d=G.dpr, z=G.cam.z;
  const sh=G.shake?(Math.random()-.5)*G.shake:0;
  cx.setTransform(d*z,0,0,d*z,d*(G.W/2-(G.cam.x+G.pan.x)*z+sh),d*(G.H/2-(G.cam.y+G.pan.y)*z+sh*.6));
  cx.fillStyle="#0b0d10"; cx.fillRect(G.cam.x-5000,G.cam.y-5000,10000,10000);
  if(G.gnd) cx.drawImage(G.gnd.cv,G.gnd.x0,G.gnd.y0,G.gnd.cv.width/G.gnd.K,G.gnd.cv.height/G.gnd.K);
  // board shadow and tiles
  const S=G.sel, plan=S&&!S.cast&&S.plan, pulse=.5+.5*Math.sin(G.t*5);
  for(let r=0;r<ROWS;r++) for(let c2=0;c2<COLS;c2++){ const p=iso(c2,r), k=key(c2,r);
    diamond(cx,p.x,p.y,.96); cx.fillStyle="rgba(255,240,210,.035)"; cx.fill();
    const T=plan&&plan.get(k);
    if(T){ const st=TILE[T.type]; diamond(cx,p.x,p.y+4,.92); cx.fillStyle="rgba(0,0,0,.25)"; cx.fill();
      diamond(cx,p.x,p.y,.92); cx.fillStyle=st[0]; cx.fill(); cx.lineWidth=S.pick===k?4:1.8; cx.strokeStyle=S.pick===k?"#fff":st[1]; cx.stroke();
      const ic=T.sup?"heal":st[2]; if(ic){ const im=icoImg(ic); if(im.complete){ cx.save(); cx.globalAlpha=.9; cx.translate(p.x,p.y); cx.scale(1,.58); cx.drawImage(im,-21,-21,42,42); cx.restore(); } } }
    if(S&&S.cast&&S.castT&&S.castT.has(k)){ const g=supportM(S.cast); diamond(cx,p.x,p.y,.9); cx.fillStyle=g?`rgba(80,230,130,${.3+pulse*.2})`:`rgba(255,70,50,${.3+pulse*.2})`; cx.fill(); cx.strokeStyle=g?"rgba(170,255,190,.95)":"rgba(255,170,130,.95)"; cx.lineWidth=2.5; cx.stroke(); }
    if(G.rock.has(k)) rock(cx,p.x,p.y); }
  // lattice dots at the tile corners, like lights set into the ground
  cx.globalCompositeOperation="lighter";
  for(let r=0;r<=ROWS;r++) for(let c2=0;c2<=COLS;c2++){ const p=iso(c2-.5,r-.5), a=.35+.25*Math.sin(G.t*1.6+c2*.9+r*1.3); cx.fillStyle=`rgba(255,226,160,${a})`; cx.beginPath(); cx.arc(p.x,p.y,2.6,0,7); cx.fill(); }
  cx.globalCompositeOperation="source-over";
  if(G.items) for(const [k,it] of G.items){ const [c,r]=k.split(",").map(Number), p=iso(c,r); if(it==="bomb") bombG(cx,p.x,p.y); else if(it==="chest") chestG(cx,p.x,p.y); else gem(cx,p.x,p.y,it); }
  // the target each lit tile would hit, outlined
  if(plan&&S.pick&&plan.get(S.pick)&&plan.get(S.pick).tg){ const tg=plan.get(S.pick).tg, f=feetW(tg); diamond(cx,f.x,f.y,.95); cx.strokeStyle="#fff"; cx.lineWidth=3; cx.stroke(); }
  // the fighter whose turn it is, and the aimed area
  if(G.cur&&G.cur.alive){ const f=feetW(G.cur); diamond(cx,f.x,f.y,.98); cx.strokeStyle=G.cur.side==="p"?`rgba(255,220,120,${.6+pulse*.4})`:`rgba(255,80,70,${.6+pulse*.4})`; cx.lineWidth=3; cx.stroke(); }
  if(S&&S.aoe) for(const u of S.aoe){ const f=feetW(u); diamond(cx,f.x,f.y,.86); cx.fillStyle=`rgba(255,60,40,${.3+pulse*.25})`; cx.fill(); }
  for(const u of G.units){ if(!u.alive&&!u.dying) continue; const f=feetW(u), w=HX*.62*bossK(u); cx.fillStyle="rgba(0,0,0,.42)"; cx.beginPath(); cx.ellipse(f.x,f.y+3,w,w*.5,0,0,7); cx.fill(); }
  if(G.motes){ cx.globalCompositeOperation="lighter"; const col=G.gndCol?G.gndCol.hi:"#fff";
    for(const m of G.motes){ const a=.25+.35*Math.sin(G.t*1.3*m.s+m.p); cx.globalAlpha=Math.max(0,a); cx.fillStyle="rgba(255,225,160,1)"; cx.beginPath(); cx.arc(m.x,m.y+Math.sin(G.t*.6+m.p)*6,2.2*m.s,0,7); cx.fill(); }
    cx.globalAlpha=1; cx.globalCompositeOperation="source-over"; } }
function rock(cx,x,y){ const h=26; cx.fillStyle="rgba(0,0,0,.4)"; cx.beginPath(); cx.ellipse(x+6,y+8,HX*.55,HY*.55,0,0,7); cx.fill();
  const col={lo:"#3d3a36",hi:"#8d867a"};
  cx.fillStyle=col.lo; cx.beginPath(); cx.moveTo(x-HX*.5,y); cx.lineTo(x-HX*.42,y-h); cx.lineTo(x,y-h-HY*.45); cx.lineTo(x+HX*.45,y-h+4); cx.lineTo(x+HX*.5,y); cx.lineTo(x,y+HY*.5); cx.closePath(); cx.fill();
  cx.fillStyle=col.hi; cx.globalAlpha=.8; cx.beginPath(); cx.moveTo(x-HX*.42,y-h); cx.lineTo(x,y-h-HY*.45); cx.lineTo(x+HX*.45,y-h+4); cx.lineTo(x,y-h+HY*.35); cx.closePath(); cx.fill(); cx.globalAlpha=1; }
function placeUnits(){ const z=G.cam.z, sh=G.shake?(Math.random()-.5)*G.shake:0;
  for(const u of G.units){ const el=u.el$; if(!el) continue; formArt(u); const f=feetW(u), s=toScreen(f.x,f.y-u.jump);
    el.style.transform=`translate(${s.x+sh}px,${s.y}px) scale(${z})`; el.style.zIndex=Math.round(f.y+1000);
    const img=el.firstElementChild.nextElementSibling; const flip=(u.face!==u.art.look)?-1:1; if(img._f!==flip){ img._f=flip; img.style.transform=`translateX(-50%) scaleX(${flip})`; }
    const hp=el.querySelector(".g-hp"), shd=el.querySelector(".g-sh"); hp.style.width=(u.hp/u.maxhp*100)+"%"; shd.style.width=Math.min(100,u.shield/u.maxhp*100)+"%";
    el.classList.toggle("cur",G.cur===u); el.classList.toggle("wing",!!(u.wings&&!u.done&&G.phase===u.side)); el.classList.toggle("tgt",!!(G.sel&&G.sel.tiles&&G.sel.tiles.has(key(u.c,u.r))&&!G.sel.support));
    const sts=Object.keys(u.st).filter(k=>u.st[k]>0&&!k.endsWith("By")).slice(0,3).join(" ")+(u.combo?" "+u.combo:""); if(el._sts!==sts){ el._sts=sts; el.querySelector(".g-sts").innerHTML=sts.trim().split(" ").filter(Boolean).map(k=>`<i class="g-s-${k}">${({launch:"AIR",knockdown:"DOWN",stagger:"STAGGER",weaken:"WEAK",sealed:"SEAL",taunt:"TAUNT",haste:"HASTE"})[k]||k.toUpperCase()}</i>`).join(""); } } }

/* ---------- effects ---------- */
function burst(x,y,col,n=16,sp=260){ for(let k=0;k<n;k++){ const a=Math.random()*6.28, v=sp*(.4+Math.random()); G.fx.push({t:"p",x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.6-80,life:.45+Math.random()*.3,age:0,col,r:2+Math.random()*4}); } }
function ringFx(x,y,col,big){ G.fx.push({t:"r",x,y,col,age:0,life:big?.55:.35,R:big?HX*2.4:HX*1.1}); }
function slashFx(x,y,col,ang){ G.fx.push({t:"s",x,y,col,age:0,life:.22,a:ang==null?-.6+Math.random()*.4:ang}); }
function drawFx(dt){ const c=G.root.querySelector(".g-fxc"), cx=c.getContext("2d"), d=G.dpr, z=G.cam.z;
  cx.setTransform(1,0,0,1,0,0); cx.clearRect(0,0,c.width,c.height);
  cx.setTransform(d*z,0,0,d*z,d*(G.W/2-(G.cam.x+G.pan.x)*z),d*(G.H/2-(G.cam.y+G.pan.y)*z)); cx.globalCompositeOperation="lighter";
  G.fx=G.fx.filter(f=>(f.age+=dt*tk())<f.life);
  for(const f of G.fx){ const q=f.age/f.life;
    if(f.t==="p"){ f.x+=f.vx*dt*tk(); f.y+=f.vy*dt*tk(); f.vy+=500*dt*tk(); cx.globalAlpha=1-q; cx.fillStyle=f.col; cx.beginPath(); cx.arc(f.x,f.y,f.r*(1-q*.5),0,7); cx.fill(); }
    if(f.t==="r"){ cx.globalAlpha=(1-q)*.9; cx.strokeStyle=f.col; cx.lineWidth=10*(1-q)+2; cx.beginPath(); cx.ellipse(f.x,f.y,f.R*ease(q)+8,(f.R*ease(q)+8)*.56,0,0,7); cx.stroke(); }
    if(f.t==="s"){ cx.globalAlpha=1-q; cx.save(); cx.translate(f.x,f.y); cx.rotate(f.a); const L=150*(.4+q);
      const g=cx.createLinearGradient(-L,0,L,0); g.addColorStop(0,"rgba(255,255,255,0)"); g.addColorStop(.5,"#fff"); g.addColorStop(1,"rgba(255,255,255,0)");
      cx.fillStyle=g; cx.beginPath(); cx.ellipse(0,0,L,7*(1-q)+2,0,0,7); cx.fill(); cx.fillStyle=f.col; cx.globalAlpha=(1-q)*.7; cx.beginPath(); cx.ellipse(0,0,L*1.05,14*(1-q)+3,0,0,7); cx.fill(); cx.restore(); }
    if(f.t==="o"){ const x=f.x0+(f.x1-f.x0)*q, y=f.y0+(f.y1-f.y0)*q-Math.sin(q*3.14)*40; cx.globalAlpha=1; const g=cx.createRadialGradient(x,y,0,x,y,26); g.addColorStop(0,"#fff"); g.addColorStop(.35,f.col); g.addColorStop(1,"rgba(0,0,0,0)"); cx.fillStyle=g; cx.beginPath(); cx.arc(x,y,26,0,7); cx.fill(); } }
  cx.globalAlpha=1; cx.globalCompositeOperation="source-over"; }
function pop(u,text,cls=""){ const W=$g(".g-world"); if(!W) return; const f=feetW(u), el=document.createElement("div"); el.className="g-pop "+cls; el.textContent=text;
  const H=FIG_H*(u.d.figK||1)*bossK(u); const s=toScreen(f.x+(Math.random()-.5)*30,f.y-H*(cls.includes("up")?1.02:.75)); el.style.left=s.x+"px"; el.style.top=s.y+"px"; W.appendChild(el); setTimeout(()=>el.remove(),1100/Math.min(tk(),2)); }
function flash(u){ const i=u.el$&&u.el$.querySelector(".g-fig"); if(!i) return; i.classList.remove("hit"); void i.offsetWidth; i.classList.add("hit"); }
function koFx(u){ u.dying=true; const el=u.el$; if(el) el.classList.add("ko"); const f=feetW(u); burst(f.x,f.y-60,elCol(u.el),24,320); setTimeout(()=>{ u.dying=false; if(el) el.style.display="none"; },700); }
function tween(ms,fn){ return new Promise(res=>{ const t0=performance.now(), D=ms/tk(); const st=now=>{ const q=Math.min(1,(now-t0)/D); fn(q); if(q<1) requestAnimationFrame(st); else res(); }; requestAnimationFrame(st); }); }

/* ---------- HUD ---------- */
function faceImg(id){ const d=UNITS[id]; return `<img class="g-face" src="${d.img||artOf(id).src}" alt="">`; }
function renderOrder(){ const box=$g(".g-order"); if(!box) return; const q=turnQueue();
  box.innerHTML=q.slice(0,7).map((u,k)=>`<div class="g-o ${u.side}${k===0?" now":""}">${faceImg(u.id)}</div>`).join(""); }
function turnQueue(){ const rest=(G.order||[]).filter(u=>u.alive&&!u.done); const ph=G.phase||"p"; return rest.concat(G.units.filter(u=>u.alive&&u.side!==ph),G.units.filter(u=>u.alive&&u.side===ph)); }
function renderCard(u){ const c=$g(".g-card"); if(!c) return; if(!u){ c.innerHTML=""; c.classList.remove("on"); return; }
  c.classList.add("on"); c.className="g-card on "+u.side;
  c.innerHTML=`${faceImg(u.id)}<div><b>${u.name}</b><small>Lv ${u.lvl} · ${icon(u.el)} ${EL[u.el].name}${u.lead?" · Leader":""}</small><i class="g-cbar"><i style="width:${u.hp/u.maxhp*100}%"></i></i><small>${u.hp} / ${u.maxhp} HP${u.shield?` · ${u.shield} shield`:""}</small>${(g=>g?`<small class="g-pv${g.on?" on":""}">${gv("PASSIVES")[u.d.passive].name} · ${g.label||""} ${Math.round(g.v)}/${g.max}</small>`:"")(pvGauge(u))}</div>`; }
function renderSkills(){ const box=$g(".g-skills"); if(!box) return; const S=G.sel, u=S&&S.u&&S.u.side==="p"&&!G.auto&&S.plan?S.u:null;
  const en=`<div class="g-en"><b>${G.energy.p}</b><small>/${EMAX}</small><span>Meta</span></div>`;
  const ms=u?metaSkills(u):[];
  box.innerHTML=ms.map((m,k)=>{ const cd=u.cds[m.name]>0; return `<button class="g-sk ${m.kind==="ult"?"ult":"skill"}${S.cast===m?" on":""}${canCast(u,m)?"":" off"}" data-k="${k}" style="--c:${elCol(u.el)}"><span class="g-ski">${icon(m.kind==="ult"?"burst":supportM(m)?(m.heal?"heal":"shield"):"spark")}</span><small>${m.name}</small><u>${metaCost(m)}</u>${cd?`<em>${u.cds[m.name]}</em>`:""}</button>`; }).join("")+en;
  box.querySelectorAll("[data-k]").forEach(b=>{ const m=ms[+b.dataset.k];
    b.onclick=e=>{ e.stopPropagation(); if(u.cds[m.name]>0){ hint(`${m.name} is ready in ${u.cds[m.name]} turn${u.cds[m.name]>1?"s":""}`); return; }
      if(!canCast(u,m)){ hint(`${m.name} needs ${metaCost(m)} Meta`); return; }
      if(S.cast===m){ S.cast=null; S.castT=null; hint("Skill put away"); renderSkills(); return; }
      const T=castTargets(u,m); if(!T.length){ hint("No target in range of "+m.name+" from here"); return; }
      if(m.area==="self"||m.area==="allies"){ finishChoice({type:"cast",m,t:u}); return; }
      S.cast=m; S.castT=new Set(T.map(f=>key(f.c,f.r))); hint(`Tap a ${supportM(m)?"green":"red"} target for ${m.name}`); renderSkills(); };
    holdable(b,()=>{ gTipOut(); return `<b>${m.name}</b><br><small>${m.kind==="ult"?"ULTIMATE":"META SKILL"} · ${metaCost(m)} Meta${m.cd?` · ${m.cd} turn cooldown`:""} · cast before moving</small><p>${m.desc||""}</p>`; }); }); }
function canCast(u,m){ return usableG(u,m)&&metaCost(m)<=G.energy[u.side]; }
function castRange(u,m,f){ return m.area==="all"||(m.range==="ranged"?manh(u,f)<=4:cheb(u,f)<=2); }
function castTargets(u,m){ if(m.area==="self"||m.area==="allies") return [u]; if(supportM(m)) return alive(u.side).filter(a=>manh(u,a)<=3);
  const tn=u.st.taunt>0&&G.taunter&&G.taunter.alive&&G.taunter.side!==u.side?G.taunter:null; const fs=alive(u.side==="p"?"e":"p").filter(f=>castRange(u,m,f)); return tn?(fs.includes(tn)?[tn]:[]):fs; }
function gTipOut(){ const t=$("tip"); if(!t._home){ t._home=t.parentElement; document.body.appendChild(t); } t.classList.add("out"); }
function hint(txt){ const h=$g(".g-hint"); if(!h) return; h.textContent=txt; h.classList.add("on"); clearTimeout(h._t); h._t=setTimeout(()=>h.classList.remove("on"),1600); }
function banner(big,small,cls){ const b=$g(".g-ban"); if(!b) return; b.className="g-ban on "+(cls||""); b.innerHTML=`<b>${big}</b>${small?`<small>${small}</small>`:""}`; clearTimeout(b._t); b._t=setTimeout(()=>b.classList.remove("on"),(cls==="start"?1400:850)/Math.min(tk(),2)); }
function setTurn(){ const t=document.getElementById("gTurn"); if(t) t.textContent=Math.min(G.round,LIMIT);
  const li=G.root.querySelectorAll(".g-goal li"); if(li[1]) li[1].classList.toggle("bad",G.units.some(u=>u.side==="p"&&!u.alive)); if(li[2]) li[2].classList.toggle("bad",G.round>STAR_ROUNDS); }
/* full-screen splash for an ultimate or a chain, like a trading card slammed onto the table */
function splash(u,top,name){ return new Promise(res=>{ const o=$g(".g-splash"); if(!o){ res(); return; } const C=window.CUT_BG&&CUT_BG[u.id], col=elCol(u.el);
  o.style.setProperty("--c",col); o.className="g-splash on "+u.side;
  o.innerHTML=`<div class="gsp-band"></div><div class="gsp-art">${C?`<div class="gsp-strip" style="background-image:url('${C.src}');background-position:${(C.pos||[.5,.5])[0]*100}% ${(C.pos||[.5,.5])[1]*100}%"></div>`:`<img src="${u.art.src}" alt="" style="transform:scaleX(${u.art.look==="l"?-1:1})">`}</div><div class="gsp-txt"><small>${top}</small><b>${name}</b><span>${u.name}</span></div>`;
  let done=false; const end=()=>{ if(done) return; done=true; G.splash=null; o.classList.add("out"); setTimeout(()=>{ o.className="g-splash"; o.innerHTML=""; res(); },180); };
  G.splash=end; setTimeout(end,1050/Math.min(tk(),2)); }); }

/* ---------- input ---------- */
function pDown(e){ if(e.target.closest(".g-top,.g-skills,.g-splash")) return; G.drag={x:e.clientX,y:e.clientY,px:G.pan.x,py:G.pan.y,moved:false,t:performance.now()};
  clearTimeout(G.holdT); const u=pickUnit(e.clientX,e.clientY); if(u) G.holdT=setTimeout(()=>{ if(G.drag&&!G.drag.moved){ G.drag.held=true; gTipOut(); showTip(unitCard(u)); } },430); }
function pMove(e){ if(!G.drag&&G.sel&&G.sel.plan&&e.pointerType==="mouse"){ const t=tileAt(e.clientX,e.clientY), k=t&&key(t.c,t.r), T=k&&G.sel.plan.get(k); if(G.sel.pick!==k){ G.sel.pick=T?k:null; if(T) hint(tileName(T)); } }
  const D=G.drag; if(!D) return; const dx=e.clientX-D.x, dy=e.clientY-D.y; if(!D.moved&&Math.hypot(dx,dy)>9){ D.moved=true; clearTimeout(G.holdT); }
  if(D.moved){ G.pan.x=D.px-dx/G.cam.z; G.pan.y=D.py-dy/G.cam.z; } }
function pUp(e){ const D=G.drag; G.drag=null; clearTimeout(G.holdT); if(!D||D.moved||D.held) return; if(e.target.closest(".g-top,.g-skills,.g-splash")) return; tap(e.clientX,e.clientY); }
function pickUnit(x,y){ const hits=G.units.filter(u=>u.alive&&u.el$).filter(u=>{ const r=u.el$.querySelector(".g-fig").getBoundingClientRect(); return x>=r.left+r.width*.2&&x<=r.right-r.width*.2&&y>=r.top+r.height*.1&&y<=r.bottom; });
  hits.sort((a,b)=>feetW(b).y-feetW(a).y); return hits[0]||null; }
function tap(x,y){ const S=G.sel; const u=pickUnit(x,y); const t=tileAt(x,y);
  if(!S||!S.u||S.u.side!=="p"||!G.waiting){ if(u) renderCard(u); return; }
  if(S.cast){ // the lit target nearest the finger
    let best=null, bd=1e9; for(const f of alive()){ if(!S.castT.has(key(f.c,f.r))) continue; const w=feetW(f), p=toScreen(w.x,w.y-FIG_H*.35), d=Math.hypot(p.x-x,p.y-y); if(d<bd){ bd=d; best=f; } }
    if(best&&bd<FIG_H*.75*G.cam.z){ finishChoice({type:"cast",m:S.cast,t:best}); return; } S.cast=null; S.castT=null; hint("Skill put away"); renderSkills(); return; }
  // a lit tile under the finger wins, even behind a fighter's body; else a tapped fighter on its own lit tile; else show its card
  let k=t&&key(t.c,t.r); if(!(k&&S.plan.has(k))){ if(u&&S.plan.has(key(u.c,u.r))) k=key(u.c,u.r); else if(u){ renderCard(u); return; } }
  const T=k&&S.plan.get(k); if(!T) return;
  finishChoice({type:"tile",T}); }
function tileName(T){ if(G.explore) return "Walk here"; return T.type==="atk"?`Attack ${T.tg.name}`:T.type==="skill"?`${T.m.name}${T.tg&&T.tg!==G.sel.u?" on "+T.tg.name:""}`:T.type==="gold"?`Combined attack with ${T.mate.name} on ${T.tg.name}`:T.type==="def"?"Defend here: 30% less damage":"Move here"; }
function selRefresh(){ const S=G.sel; if(!S) return; S.plan=planTiles(S.u); renderSkills(); }
function finishChoice(ch){ const w=G.waiting; if(!w) return; G.waiting=null; w(ch); }

/* ---------- turns ---------- */
async function loop(){
  while(G.on&&!G.over){ G.round++; if(G.round>LIMIT){ return end(false,"Out of turns"); } setTurn();
    if(G.round>1&&G.round%2===1&&[...G.items.values()].filter(v=>v!=="bomb").length<3) spawnItem(1);
    for(const side of ["p","e"]){ if(!G.on||G.over) return;
      G.phase=side; G.order=G.units.filter(u=>u.alive&&u.side===side); G.order.forEach(u=>{ u.done=false; u.wings=side==="p"&&Math.random()<wingChance(u); });
      banner(side==="p"?"Your turn":"Enemy turn",side==="p"?`Turn ${G.round} of ${LIMIT}`:"",side); renderOrder(); await sleep(560);
      for(const u of G.order){ if(!G.on||G.over) return; if(!u.alive||u.done){ u.done=true; continue; }
        const times=u.wings?2:1;
        for(let n=0;n<times;n++){ if(!u.alive||G.over||u.done) break;
          if(n===1){ pop(u,"LINKED ACTION","chain"); banner("Linked Action",`${u.name} acts again`,"chain"); if(u.side==="p") await tutG("g_wings",null,"Linked Action","Golden wings! A fast fighter sometimes gets to <b>act twice</b> in one turn. The faster they are, the more often it happens."); await sleep(380); }
          G.cur=u; renderOrder(); await turn(u); if(await check()) return; }
        u.done=true; renderOrder(); }
    } } }
async function check(){ if(!alive("e").length){ await end(true); return true; } if(!alive("p").length){ await end(false); return true; } return false; }
async function turn(u){
  u.guard=false; u.combo=null;
  for(const k in u.cds) if(u.cds[k]>0) u.cds[k]--;
  for(const dot of ["bleed","burn"]) if(u.st[dot]>0){ const n=Math.max(1,Math.round(u.maxhp*.06+(u.st[dot+"By"]||0)*.15)); gHurt(u,n); pop(u,"-"+n,dot); flash(u); u.st[dot]--; await sleep(260); if(!u.alive) return; }
  B.round=G.round; B.cur=u; G.energy[u.side]=Math.min(EMAX,G.energy[u.side]+1);   // +1 Meta each time a fighter is about to act
  const f=feetW(u); focus([f],1.08); renderCard(u);
  if(u.st.stun>0){ u.st.stun--; pop(u,"STUNNED","note"); await sleep(600); decay(u); return; }
  if(u.side==="p"&&!G.auto) await playerTurn(u); else await aiTurn(u);
  pv(u,"endTurn"); decay(u); renderSkills(); }
function decay(u){ for(const k of ["weaken","soak","sealed","haste","taunt"]) if(u.st[k]>0) u.st[k]--; }
async function playerTurn(u){
  G.sel={u}; selRefresh(); tutTurn(u);
  if(!G.toldTiles&&(G.auto||!S.tips||S.tips.off||S.tips.g_tiles2)){ G.toldTiles=1; hint("White moves, green defends, red attacks, purple is your skill, gold is a combined attack"); } else hint(`${u.name}'s turn`);
  while(G.on&&!G.over){ const ch=await new Promise(r=>G.waiting=r);
    if(ch==="auto"){ G.sel=null; renderSkills(); return aiTurn(u); }
    if(ch.type==="cast"){ G.sel.cast=null; G.sel.castT=null; G.sel.plan=null; renderSkills(); await cast(u,ch.m,ch.t);
      if(!u.alive||G.over||!alive(u.side==="p"?"e":"p").length) return;
      G.sel={u}; selRefresh(); hint("Now pick a tile"); continue; }
    if(ch.type==="tile"){ G.sel=null; renderSkills(); await doTile(u,ch.T); return; } } }
async function cast(u,m,t){ G.energy[u.side]-=metaCost(m); const cd=m.cd||(m.kind==="ult"?4:2); if(cd) u.cds[m.name]=cd+1; await act(u,m,t); }   // +1: the count ticks down at the start of this fighter's next action
async function doTile(u,T){
  if(T.c!==u.c||T.r!==u.r) await walk(u,T.c,T.r);
  if(!u.alive||G.over) return;
  if(T.type==="move"){ await sleep(200); return; }
  if(T.type==="def"){ u.guard=true; pop(u,"DEFEND","note"); await sleep(260); return; }
  const m=T.type==="gold"?basicOf(u):T.m;
  // the target may have changed while walking: look again from the tile
  let tg=T.tg; if(!tg||!tg.alive||(!T.sup&&!inRange(u,tg,m))) tg=T.sup?helpTarget(u,m,u):bestTarget(u,m,u);
  if(!tg){ await sleep(200); return; }
  if(T.type==="gold"&&T.mate&&T.mate.alive&&!T.mate.done) return combined(u,T.mate,tg);
  await act(u,m,tg); }
/* combined attack: the fighter on the gold tile and a teammate who hasn't acted strike together; it uses the teammate's action */
async function combined(u,a,t){ a.done=true; banner("Combined Attack",`${u.name} + ${a.name}`,u.side);
  const bu=basicOf(u), ba=basicOf(a);
  await act(u,Object.assign({},bu,{power:(bu.power||1)*1.3}),t);
  if(!t.alive) return;
  const af=feetW(a), tf=feetW(t); if(tf.x!==af.x) a.face=tf.x>af.x?"r":"l"; focus([af,tf],1.3);
  const dx=(tf.x-af.x)*.7, dy=(tf.y-af.y)*.7;
  await tween(130,q=>{ const e=ease(q); a.ox=dx*e; a.oy=dy*e; a.jump=Math.sin(q*3.14)*50; });
  slashFx(tf.x,tf.y-FIG_H*.45,elCol(a.el)); pop(a,ba.name,"mv");
  await land(a,Object.assign({},ba,{power:(ba.power||1)*1.3}),[t],t);
  await tween(150,q=>{ const e=ease(q); a.ox=dx*(1-e); a.oy=dy*(1-e); a.jump=0; }); a.ox=a.oy=0;
  await chain(a,t);
  if(u.alive&&a.alive) await swapPlaces(u,a);
  await sleep(200); unfocus(); }
/* after a combined attack the two fighters trade places on the board */
async function swapPlaces(u,a){ const pu=iso(u.c,u.r), pa=iso(a.c,a.r); if(pa.x!==pu.x){ u.face=pa.x>pu.x?"r":"l"; a.face=pu.x>pa.x?"r":"l"; }
  await tween(260,q=>{ const e=ease(q), h=Math.sin(q*3.14)*34; u.ox=(pa.x-pu.x)*e; u.oy=(pa.y-pu.y)*e; u.jump=h; a.ox=(pu.x-pa.x)*e; a.oy=(pu.y-pa.y)*e; a.jump=h; });
  [u.c,a.c]=[a.c,u.c]; [u.r,a.r]=[a.r,u.r]; u.ox=u.oy=u.jump=a.ox=a.oy=a.jump=0; pop(u,"SWAP","note"); }
async function walk(u,c,r){ if(!reach(u).has(key(c,r))) return; const R=reach(u,true);
  // step tile by tile along a shortest path
  const path=[]; let cur={c,r}; const d0=R.get(key(c,r));
  for(let d=d0; d>0; d--){ path.unshift(cur); const nb=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>({c:cur.c+a,r:cur.r+b})).find(n=>R.get(key(n.c,n.r))===d-1||(n.c===u.c&&n.r===u.r&&d===1)); if(!nb) break; cur=nb; }
  for(const p of path){ const a=iso(u.c,u.r), b=iso(p.c,p.r); if(b.x!==a.x) u.face=b.x>a.x?"r":"l";
    await tween(120,q=>{ u.ox=(b.x-a.x)*q; u.oy=(b.y-a.y)*q; u.jump=Math.sin(q*3.14)*12; }); u.c=p.c; u.r=p.r; u.ox=u.oy=u.jump=0; if(G.explore) exCam(u); }
  pickup(u); if(G.explore) return; focus([feetW(u)],1.08); }

/* ---------- a move landing ---------- */
async function act(u,m,t){
  const foeSide=u.side==="p"?"e":"p", tf=feetW(t), uf=feetW(u); if(t!==u&&tf.x!==uf.x) u.face=tf.x>uf.x?"r":"l";
  // Meta is paid in cast(); the purple-tile skill is free
  renderSkills(); focus([uf,tf],m.kind==="ult"?1.35:1.2);
  if(m.kind==="ult") await splash(u,"Ultimate",m.name);
  else pop(u,m.name,"mv");
  const hits=hitsOf(u,m,t), col=elCol(u.el);
  if(supportM(m)){ await hop(u);
    for(const x of hits){ const xf=feetW(x); ringFx(xf.x,xf.y,"#7dffb0",false); burst(xf.x,xf.y-70,"#9dffc6",12,160);
      if(m.heal) gHeal(x,x.maxhp*m.heal*(1+(u.heal||0))+(m.power?u.atk*m.power*.5:0));
      if(m.shield){ const s=Math.round(u.maxhp*.1*m.shield); x.shield+=s; pop(x,"+"+s+" SHIELD","heal"); }
      if(m.status&&m.status.type==="haste") x.st.haste=2; }
    await sleep(380); unfocus(); return; }
  // the attack itself: a quick dash for melee, a bolt for ranged
  if(m.range!=="ranged"&&hits.length<=2){ const back={ox:0,oy:0}, dx=(tf.x-uf.x)*.62, dy=(tf.y-uf.y)*.62;
    await tween(110,q=>{ const e=ease(q); u.ox=dx*e; u.oy=dy*e; u.jump=Math.sin(q*3.14)*(m.kind==="ult"?60:22); });
    slashFx(tf.x,tf.y-FIG_H*.45,col); await land(u,m,hits,t);
    await tween(150,q=>{ const e=ease(q); u.ox=dx*(1-e); u.oy=dy*(1-e); u.jump=0; }); Object.assign(u,back); }
  else { await hop(u); if(m.area==="all"||m.area==="splash"||hits.length>2){ ringFx(tf.x,tf.y,col,true); }
    G.fx.push({t:"o",x0:uf.x,y0:uf.y-FIG_H*.55,x1:tf.x,y1:tf.y-FIG_H*.45,col,age:0,life:.2}); await sleep(200); await land(u,m,hits,t); }
  pv(u,"after",m); await chain(u,t);
  if(!m.counter&&t.alive&&u.alive&&t.side!==u.side&&!(t.st.stun>0)){ const cb=basicOf(t); if(cb&&!supportM(cb)&&inRange(t,u,cb)&&Math.random()<(t.d.counter||.1)+(t.ctr||0)){
    await sleep(160); pop(t,"COUNTER","chain"); const a=feetW(t), b=feetW(u); if(b.x!==a.x) t.face=b.x>a.x?"r":"l"; slashFx(b.x,b.y-FIG_H*.45,elCol(t.el));
    await land(t,Object.assign({},cb,{counter:1,combo:null,status:null}),[u],u); } }
  await sleep(220); unfocus(); }
async function hop(u){ await tween(160,q=>{ u.jump=Math.sin(q*3.14)*16; }); u.jump=0; }
async function land(u,m,hits,t){ const col=elCol(u.el);
  for(const x of hits){ if(!x.alive) continue; const r=gCalc(u,x,m.power||1,m.kind?m:null), xf=feetW(x);
    const was=x.alive; gHurt(x,r.d,u); pv(u,"dealt",x,r.d,m); flash(x); burst(xf.x,xf.y-FIG_H*.45,col,r.crit?26:14); G.shake=r.crit||m.kind==="ult"?16:7;
    pop(x,(r.crit?"CRIT ":"")+r.d.toLocaleString(),(r.crit?"crit ":"")+(r.eff>1?"weak":r.eff<1?"resist":"")+" dmg");
    if(r.eff>1) setTimeout(()=>pop(x,"WEAK","weakt"),120);
    knock(x,u);
    if(m.kind) pv(u,"onHit",x,m); if(was&&x.alive) pv(x,"struck",u);
    if(x.alive){ if(m.combo) x.combo=m.combo; if(m.status) tryStatus(u,x,m.status); if(m.taunt){ x.st.taunt=m.taunt; G.taunter=u; } } }
  if(m.kind==="ult") ringFx(feetW(t).x,feetW(t).y,col,true);
  await sleep(160); }
function knock(x,by){ const a=feetW(by), b=feetW(x), L=Math.hypot(b.x-a.x,b.y-a.y)||1, kx=(b.x-a.x)/L*14, ky=(b.y-a.y)/L*14;
  tween(180,q=>{ const s=Math.sin(q*3.14); x.ox=kx*s; x.oy=ky*s; }).then(()=>{ x.ox=0; x.oy=0; }); }
/* chains: an ally whose follow-up matches the state the target was left in jumps in, one after another */
async function chain(u,t){ let n=0; const used=new Set([u]);
  while(t.alive&&t.combo&&n<4){ const st=t.combo, x=alive(u.side).find(a=>!used.has(a)&&a.d.chase&&a.d.chase.on===st&&cheb(a,t)<=3&&!(a.st.stun>0));
    if(!x) break; used.add(x); n++; const C=x.d.chase;
    if(n===1&&!G.chained){ G.chained=1; await splash(x,"First Chain",C.name); if(x.side==="p") await tutG("g_chain",null,"Chains","Some hits knock foes <b>down</b>, <b>up</b> or leave them <b>staggered</b>. A nearby ally who chases that state follows up by themselves, and chains can keep going. Each chain hit adds 1 Meta."); } else { pop(x,`CHAIN ${n}`,"chain"); banner(`Chain x${n}`,C.name,"chain"); }
    const xf=feetW(x), tf=feetW(t), dx=(tf.x-xf.x)*.7, dy=(tf.y-xf.y)*.7; if(tf.x!==xf.x) x.face=tf.x>xf.x?"r":"l"; focus([xf,tf],1.3);
    await tween(110,q=>{ const e=ease(q); x.ox=dx*e; x.oy=dy*e; x.jump=Math.sin(q*3.14)*40; });
    slashFx(tf.x,tf.y-FIG_H*.5,elCol(x.el)); t.combo=null;
    await land(x,{power:(C.power||.8)*(1+.1*n),combo:C.applies},[t],t);
    await tween(140,q=>{ const e=ease(q); x.ox=dx*(1-e); x.oy=dy*(1-e); x.jump=0; }); x.ox=x.oy=0; }
  if(n) G.energy[u.side]=Math.min(EMAX,G.energy[u.side]+n); }

/* ---------- the enemy's (and auto) thinking ---------- */
async function aiTurn(u){ await sleep(240);
  // first the strongest Meta skill it can afford, from where it stands; then a tile
  const opts=metaSkills(u).filter(m=>canCast(u,m)&&!supportM(m)).sort((a,b)=>(b.power||0)-(a.power||0));
  for(const m of opts){ const T=castTargets(u,m); if(!T.length) continue; await cast(u,m,T.sort((a,b)=>a.hp/a.maxhp-b.hp/b.maxhp)[0]); break; }
  if(!u.alive||G.over||!alive(u.side==="p"?"e":"p").length) return;
  const plan=planTiles(u); let best=null;
  for(const T of plan.values()){ let sc=-T.d*3; const m=T.type==="gold"?basicOf(u):T.m;
    if(T.type==="atk"||T.type==="gold"||(T.type==="skill"&&!T.sup)){ const hs=hitsOf(u,m,T.tg,T), est=hs.reduce((s,x)=>s+Math.min(x.hp,u.atk*(m.power||1)*(100/(100+x.def))*2.2*effMult(u.el,x.el)),0);
      sc+=est*(T.type==="gold"?2.2:1)+(T.type==="skill"?60:0)+(hs.some(x=>x.hp<=u.atk*(m.power||1)*1.6)?160:0); }
    else if(T.type==="skill") sc+=T.m.heal?(1-T.tg.hp/T.tg.maxhp)*500:120;
    else { const fs=alive(u.side==="p"?"e":"p"); sc+=-Math.min(...fs.map(f=>manh(T,f)))*12+(T.type==="def"?(u.hp<u.maxhp*.5?80:10):0); }
    const it=G.items.get(key(T.c,T.r)); if(it) sc+=it==="bomb"?bombScore(u,T):it==="heal"?(1-u.hp/u.maxhp)*300:70;
    if(!best||sc>best.sc) best={sc,T}; }
  if(best){ G.sel={u,plan,pick:key(best.T.c,best.T.r)}; await sleep(320); G.sel=null; await doTile(u,best.T); }
  await sleep(120); }

/* ---------- the end ---------- */
async function end(win,why){ if(G.over) return; G.over=true; pvBridge(false); G.cur=null; G.sel=null; renderSkills();
  banner(win?"Victory":"Defeat",why||"",win?"win":"lose"); unfocus(); await sleep(1300);
  B={mi:G.mi, ms:G.ms, units:G.units, round:Math.min(G.round,LIMIT), sq:G.sq, stat:null, energy:G.energy, grid:true};
  endBattle(win); }
function gClose(){ pvBridge(false); if(!G.root) { G.on=false; return; } G.on=false; cancelAnimationFrame(G.raf); removeEventListener("resize",onResize); G.root.remove(); G.root=null; document.body.classList.remove("ingrid"); if(G.waiting){ const w=G.waiting; G.waiting=null; } }

/* story battles use the board; arena, tower, training and rematches keep the classic battle */
const classic=window.startBattle;
window.startBattle=function(i,opt){ if(!opt&&SET().grid!==false&&MISSIONS[i]){ const ov=document.getElementById("overlay"); if(ov) ov.classList.add("hidden"); return gridBattle(i); } if(G.on) gClose(); return classic(i,opt); };
const shut=window.closeBattle;
window.closeBattle=function(){ if(G.on||G.root) gClose(); return shut(); };
window.gridBattle=gridBattle;
})();
