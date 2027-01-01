/* =================================================================
   CROWN STANDOFF: the tactics card game, unlocked after the story.
   A 5x5 board. Each side builds a deck of 12 heroes and minions.
   Summoning a hero puts their skills and ultimate into your deck as cards.
   Hold the 3 Crown tiles in the middle row to score; first to 9 wins.
   Uses the main game's heroes, elements, chase states, captains and art.
================================================================= */
(function(){
const STD_CSS='body.std-on{overflow:hidden}\n#std{position:fixed;inset:0;z-index:5000;display:grid;grid-template:"top top" auto "stage side" minmax(0,1fr)/minmax(0,1fr) minmax(300px,360px);background:radial-gradient(120% 90% at 40% 45%,#2a2638 0%,#141220 55%,#08070d 100%);color:#fff;font-family:var(--U);-webkit-user-select:none;user-select:none;--A:52deg}\n#std.helponly{display:block;background:rgba(8,7,13,.6)}\n.sd-bg{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(115deg,rgba(255,255,255,.018) 0 2px,transparent 2px 22px)}\n.sd-top{grid-area:top;position:relative;z-index:3;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 14px;background:linear-gradient(#000c,#0000)}\n.sd-who{display:flex;align-items:center;gap:8px;min-width:0}\n.sd-who small{display:block;font:600 9px/1 var(--U);letter-spacing:.14em;text-transform:uppercase;color:#a9a4c4}\n.sd-who>div:not(.sd-pts)>b{display:block;font:400 19px/1 var(--H);text-transform:uppercase;letter-spacing:.03em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:150px}\n.sd-who.e>div:not(.sd-pts)>b{color:#ff8f7a}.sd-who.p>div:not(.sd-pts)>b{color:#8fd2ff}\n.sd-pts{display:flex;align-items:baseline;gap:1px;margin-left:4px;padding:3px 9px;background:#000;border:2px solid var(--y);transform:skewX(-12deg)}\n.sd-pts b{font:400 22px/1 var(--H);color:var(--y)}.sd-pts span{font:400 13px/1 var(--H);color:#a7a3c2}\n.sd-mini{display:flex;gap:8px;margin-left:6px;font:700 11px/1 var(--U);color:#c9c4e2}.sd-mini span{display:flex;align-items:center;gap:3px}\n.sd-mini .ico,.sd-en .ico{width:12px;height:12px}\n.sd-round{display:flex;align-items:center;gap:6px}\n.sd-round small{font:600 9px/1 var(--U);letter-spacing:.14em;text-transform:uppercase;color:#a9a4c4}\n.sd-round b{font:400 22px/1 var(--H);margin-right:6px}.sd-round b span{font-size:14px;color:#a7a3c2}\n.sd-x{width:32px;height:32px;padding:0;display:grid;place-items:center;background:#000;color:#fff;border:2px solid #fff4;font:800 15px/1 var(--U);cursor:pointer;transform:skewX(-10deg)}\n.sd-x .ico{width:14px;height:14px}.sd-x:hover{border-color:var(--y);color:var(--y)}\n.sd-coach{position:absolute;left:10px;right:10px;top:8px;z-index:40;display:flex;gap:10px;align-items:flex-start;max-width:560px;margin:0 auto;padding:10px 12px;background:rgba(8,7,13,.93);border:2px solid var(--y);box-shadow:0 8px 24px #000a;animation:sdCoach .25s ease}\n.sd-coach.hide{display:none}\n.sd-coach .cap-av{flex:none}\n.sd-coach .tx{min-width:0;flex:1}\n.sd-coach small{display:block;font:700 9.5px/1 var(--U);letter-spacing:.14em;text-transform:uppercase;color:var(--y)}\n.sd-coach p{margin:4px 0 0;font:500 13px/1.35 var(--U);color:#eeeaf8}\n.sd-coach p b{color:#ffe08a}\n.sd-coach .bt{display:flex;gap:12px;align-items:center;justify-content:flex-end;margin-top:6px}\n.sd-coach .bt:empty{display:none}\n.sd-coach .r2-cta{padding:6px 18px;font-size:15px}\n.sd-skip{background:none;border:0;color:#a9a4c4;font:600 11px var(--U);text-decoration:underline;cursor:pointer;padding:4px}\n@keyframes sdCoach{from{opacity:0;transform:translateY(-8px)}}\n.sd-card.sd-pulse,#sdEnd.sd-pulse{animation:sdPulseB .9s infinite alternate;z-index:2}\n@keyframes sdPulseB{from{box-shadow:0 0 0 2px #fff,0 0 8px #f2c13a88}to{box-shadow:0 0 0 4px #fff,0 0 24px #f2c13acc}}\n.sd-tiles polygon.sd-pulse{stroke:#fff!important;stroke-width:4!important;animation:sdPulseT .8s infinite alternate}\n@keyframes sdPulseT{from{fill:rgba(242,193,58,.15)}to{fill:rgba(242,193,58,.55)}}\n.sd-prop.crown.sd-pulse .hl{animation:sdPulseH .8s infinite alternate}\n@keyframes sdPulseH{from{box-shadow:inset 0 0 0 3px #fff;background:rgba(242,193,58,.12)}to{box-shadow:inset 0 0 0 5px #fff;background:rgba(242,193,58,.5)}}\n.sd-up.sd-pulse img{animation:sdPulseP .8s infinite alternate}\n@keyframes sdPulseP{from{filter:drop-shadow(0 0 2px #fff)}to{filter:drop-shadow(0 0 3px #fff) drop-shadow(0 0 12px var(--y))}}\n@media (max-height:520px) and (min-width:600px){.sd-coach{top:4px;left:6px;right:6px;padding:6px 8px;gap:8px}.sd-coach .cap-av{width:30px!important;height:30px!important}.sd-coach p{font-size:11px;line-height:1.25}.sd-coach .bt{margin-top:3px}.sd-coach .r2-cta{padding:4px 14px;font-size:13px}}\n.sd-stage{grid-area:stage;position:relative;overflow:hidden;min-height:0;background:radial-gradient(90% 90% at 50% 45%,#1d1a24,#07060b)}\n.sd-map{position:absolute;left:0;top:0}\n.sd-mapbg{position:absolute;inset:0;width:100%;height:100%;display:block;-webkit-mask-image:radial-gradient(closest-side,#000 82%,transparent 100%);mask-image:radial-gradient(closest-side,#000 82%,transparent 100%);-webkit-mask-size:110% 118%;mask-size:110% 118%;-webkit-mask-position:center;mask-position:center;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}\n.sd-tiles{position:absolute;inset:0;width:100%;height:100%;overflow:visible}\n.sd-tiles polygon{fill:rgba(0,0,0,0);stroke:rgba(255,255,255,.16);stroke-width:1.4;vector-effect:non-scaling-stroke;cursor:pointer;transition:fill .15s}\n.sd-tiles .home-p{fill:rgba(70,150,255,.08)}.sd-tiles .home-e{fill:rgba(255,80,60,.08)}.sd-tiles .wall{pointer-events:none;stroke:none}\n.sd-tiles .step{fill:rgba(89,182,255,.32);stroke:#7cc6ff;stroke-width:3}\n.sd-tiles .tgt{fill:rgba(255,90,74,.34);stroke:#ff6a5a;stroke-width:3}\n.sd-tiles .ally{fill:rgba(87,224,143,.3);stroke:#57e08f;stroke-width:3}\n.sd-tiles .place{fill:rgba(242,193,58,.3);stroke:#f2c13a;stroke-width:3;animation:sdPulse 1.1s infinite alternate}\n.sd-tiles .from{fill:rgba(255,255,255,.18);stroke:#fff;stroke-width:3}\n@keyframes sdPulse{to{fill-opacity:.55}}\n.sd-pieces{position:absolute;inset:0;pointer-events:none}\n.sd-prop{position:absolute;pointer-events:none}\n.sd-prop img{display:block;width:100%;height:auto}\n.sd-prop.wall img{filter:drop-shadow(calc(var(--t)*.1) calc(var(--t)*.05) calc(var(--t)*.06) rgba(0,0,0,.55))}\n.sd-prop.wall{transition:opacity .2s}.sd-prop.wall.behind{opacity:.68}\n.sd-prop.crown{pointer-events:auto;cursor:pointer}\n.sd-prop.crown img{filter:drop-shadow(calc(var(--t)*.06) calc(var(--t)*.04) calc(var(--t)*.05) rgba(0,0,0,.5)) drop-shadow(0 0 calc(var(--t)*.08) rgba(242,193,58,.35))}\n.sd-prop .hl{position:absolute;left:7%;right:7%;top:5%;height:calc(var(--ct)*100% - 9%);border-radius:6px;pointer-events:none}\n.sd-prop.step .hl{background:rgba(89,182,255,.3);box-shadow:inset 0 0 0 3px #7cc6ff}\n.sd-prop.tgt .hl{background:rgba(255,90,74,.32);box-shadow:inset 0 0 0 3px #ff6a5a}\n.sd-prop.ally .hl{background:rgba(87,224,143,.3);box-shadow:inset 0 0 0 3px #57e08f}\n.sd-prop.from .hl{background:rgba(255,255,255,.16);box-shadow:inset 0 0 0 3px #fff}\n.sd-pc{position:absolute;width:0;height:0;transition:left .26s ease,top .26s ease}\n.sd-base{position:absolute;left:calc(var(--pw)*-.34);top:calc(var(--pw)*-.12);width:calc(var(--pw)*.68);height:calc(var(--pw)*.24);border-radius:50%;background:radial-gradient(closest-side,var(--sc) 0 45%,transparent 78%);opacity:.85}\n.sd-pc.p{--sc:#3f8cff}.sd-pc.e{--sc:#ff4a3a}\n.sd-up{position:absolute;left:calc(var(--pw)*-.5);bottom:calc(var(--pw)*-.03);width:var(--pw);height:calc(var(--pw)*1.35);pointer-events:auto;cursor:pointer}\n.sd-up img{position:absolute;left:0;bottom:0;width:100%;height:100%;object-fit:contain;object-position:50% 100%;filter:drop-shadow(0 0 1px #000) drop-shadow(0 3px 3px #0008);transform-origin:50% 100%}\n.sd-up img.fl{transform:scaleX(-1)}\n.sd-pc.sel .sd-up img{filter:drop-shadow(0 0 2px #fff) drop-shadow(0 0 6px var(--y))}\n.sd-pc.tgt .sd-up img{filter:drop-shadow(0 0 2px #fff) drop-shadow(0 0 7px #ff5a4a)}\n.sd-pc.tired .sd-up img{filter:grayscale(.6) brightness(.8) drop-shadow(0 3px 3px #0008)}\n.sd-bar{position:absolute;left:18%;right:18%;top:-4px;height:7px;background:#000;border:1px solid #000;box-shadow:0 0 0 1px #fff3}\n.sd-bar i{position:absolute;left:0;top:0;bottom:0;background:var(--sc)}\n.sd-pc.e .sd-bar i{background:#ff5a4a}.sd-pc.p .sd-bar i{background:#4fd18a}\n.sd-bar em{position:absolute;right:-2px;top:-15px;font:800 italic 11px/1 var(--U);color:#fff;text-shadow:0 1px 2px #000,0 0 3px #000}\n.sd-tags{position:absolute;left:12%;top:-18px;display:flex;gap:2px}\n.sd-tags span{font:800 8px/1 var(--U);padding:2px 3px;background:#000;color:#fff;border:1px solid #fff5}\n.sd-tags .ld{border-color:var(--y);color:var(--y);padding:1px 2px}.sd-tags .ld svg,.sd-tags .ld .ico{width:9px;height:9px}\n#std svg.cr,#sdDeck svg.cr,.sd-entry svg.cr{fill:currentColor;width:11px;height:11px;flex:none}.sd-card small svg.cr{fill:var(--y)}.sd-tags .ld{display:grid;place-items:center;width:15px;height:13px}\n.sd-tags .knockdown{background:#7a3f1b}.sd-tags .stagger{background:#5b3a8f}.sd-tags .launch{background:#1f6f8f}\n.sd-pc.hop .sd-up img{animation:sdHop .3s ease}\n@keyframes sdHop{40%{transform:translateY(-14%)}}\n.sd-pc.drop .sd-up img{animation:sdDrop .42s cubic-bezier(.3,1.4,.6,1)}\n@keyframes sdDrop{0%{transform:translateY(-60%);opacity:0}100%{transform:none;opacity:1}}\n.sd-pc.hit .sd-up img{animation:sdHit .45s}\n@keyframes sdHit{0%,100%{translate:0}20%{translate:-6% 0;filter:brightness(2.2)}40%{translate:5% 0}60%{translate:-3% 0;filter:brightness(1.6)}}\n.sd-pc.dead .sd-up{transition:opacity .8s ease .15s;opacity:0}.sd-pc.dead .sd-up img{transition:transform .5s ease;transform:rotate(75deg) translateY(10%)}.sd-pc.dead .sd-base{opacity:0;transition:opacity .4s}\n.sd-num{position:absolute;left:50%;top:15%;transform:translateX(-50%);font:400 calc(var(--t)*.4)/1 var(--H);color:#fff;text-shadow:0 2px 0 #000,0 0 6px #000;animation:sdNum 1s ease forwards;pointer-events:none;z-index:3}\n.sd-num.hit{color:#ffdf5a}.sd-num.heal{color:#7dffad}.sd-num.shield{color:#9fd6ff}.sd-num.crown{color:var(--y)}\n@keyframes sdNum{0%{opacity:0;margin-top:10px}15%{opacity:1}100%{opacity:0;margin-top:-34px}}\n.sd-log{position:absolute;left:12px;bottom:10px;z-index:2;max-width:min(360px,60%);pointer-events:none}\n.sd-log p{margin:2px 0;font:600 11px/1.25 var(--U);color:#cfcae6;text-shadow:0 1px 2px #000}.sd-log p.e{color:#ffb3a6}.sd-log p.p{color:#b8e3ff}\n.sd-side{grid-area:side;position:relative;z-index:3;display:flex;flex-direction:column;gap:8px;min-height:0;padding:8px 12px 12px 4px}\n.sd-info{flex:none;padding:8px 10px;background:#0009;border-left:3px solid var(--y);min-height:44px}\n.sd-info b{display:block;font:400 16px/1.1 var(--H);text-transform:uppercase;letter-spacing:.03em}\n.sd-info p{margin:3px 0 0;font:500 11.5px/1.3 var(--U);color:#d5d1ea}\n.sd-hand{flex:1;min-height:0;overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:8px;align-content:start;padding:2px 2px 4px;scrollbar-width:thin}\n.sd-empty{color:#a7a3c2;font:600 12px var(--U);grid-column:1/-1}\n.sd-card{position:relative;display:flex;flex-direction:column;align-items:stretch;padding:5px;background:linear-gradient(160deg,#25212f,#15131d);border:2px solid color-mix(in srgb,var(--ec) 70%,#000);color:#fff;text-align:left;cursor:pointer;transition:transform .12s,box-shadow .12s;min-width:0;overflow:hidden}\n.sd-card:hover{transform:translateY(-2px)}\n.sd-card.on{border-color:var(--y);box-shadow:0 0 0 2px var(--y),0 6px 16px #f2c13a55;transform:translateY(-3px)}\n.sd-card.dis{opacity:.45;filter:grayscale(.5)}\n.sd-card.mv{background:linear-gradient(160deg,#1d2433,#11141d)}\n.sd-card.mv.ult{border-color:#f2c13a;background:linear-gradient(160deg,#3a2c12,#16110a)}\n.sd-cost{position:absolute;left:3px;top:3px;z-index:2;width:22px;height:22px;display:grid;place-items:center;background:#000;border:2px solid #7fd0ff;border-radius:50%;font:400 15px/1 var(--H);color:#7fd0ff}\n.sd-card.sum .sd-cost{border-color:var(--y);color:var(--y)}\n.sd-art{position:relative;display:block;aspect-ratio:1/.78;overflow:hidden;background:color-mix(in srgb,var(--ec) 35%,#000)}\n.sd-art .sd-mart{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 40%}\n.sd-art .r2-face{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;margin:0!important;border:0!important}\n.sd-shape{position:absolute;right:3px;bottom:3px;width:20px;height:20px;padding:2px;background:#000c;border:1px solid #fff4}\n.sd-shape svg{display:block;width:100%;height:100%;fill:#ff8a6a}\n.sd-card b{display:block;margin-top:4px;font:400 13px/1.05 var(--H);text-transform:uppercase;letter-spacing:.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.sd-card small{display:flex;align-items:center;gap:3px;margin-top:2px;font:700 9.5px/1.1 var(--U);color:#bdb8d6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.sd-card small .ico,.sd-card small svg{width:10px;height:10px;flex:none}\n.sd-card.foil::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 20%,rgba(255,255,255,.28) 35%,rgba(120,220,255,.25) 45%,rgba(255,120,220,.22) 55%,transparent 70%);background-size:250% 100%;animation:sdFoil 3.5s linear infinite;mix-blend-mode:screen}\n@keyframes sdFoil{from{background-position:120% 0}to{background-position:-120% 0}}\n.sd-me{flex:none;display:grid;grid-template-columns:auto 1fr;grid-template-areas:"who en" "cmd end";gap:6px 8px;align-items:center}\n.sd-me .sd-who{grid-area:who}.sd-en{grid-area:en;justify-self:end;display:flex;align-items:baseline;gap:5px}\n.sd-en small{font:600 9px/1 var(--U);letter-spacing:.14em;text-transform:uppercase;color:#a9a4c4}.sd-en b{font:400 26px/1 var(--H);color:#7fd0ff}.sd-en span{font:600 10px var(--U);color:#a7a3c2}\n.sd-cmd{grid-area:cmd;display:flex;flex-direction:column;align-items:flex-start;padding:5px 10px;background:#000;border:2px solid #b48cff;color:#fff;cursor:pointer;transform:skewX(-10deg);text-align:left;min-width:0}\n.sd-cmd small{font:600 8.5px/1 var(--U);letter-spacing:.12em;text-transform:uppercase;color:#c9b6ff}.sd-cmd b{font:400 14px/1.1 var(--H);text-transform:uppercase;white-space:nowrap}\n.sd-cmd.used,.sd-cmd:disabled{opacity:.4;cursor:default}\n.sd-end{grid-area:end;height:44px;background:var(--y);color:#000;border:0;font:400 20px/1 var(--H);letter-spacing:.04em;text-transform:uppercase;transform:skewX(-10deg);cursor:pointer;box-shadow:4px 4px 0 #000}\n.sd-end:disabled{background:#3a3648;color:#a7a3c2;box-shadow:none;cursor:default}\n.sd-ban{position:absolute;left:0;right:0;top:38%;z-index:20;display:flex;flex-direction:column;align-items:center;pointer-events:none;animation:sdBan 1.1s ease forwards}\n.sd-ban b{padding:6px 26px;background:#000d;border-top:3px solid #59b6ff;border-bottom:3px solid #59b6ff;font:400 clamp(22px,4vw,40px)/1 var(--H);text-transform:uppercase;letter-spacing:.04em;transform:skewX(-10deg)}\n.sd-ban small{font:700 11px/1 var(--U);letter-spacing:.16em;text-transform:uppercase;color:#d5d1ea;margin-bottom:4px;text-shadow:0 1px 3px #000}\n.sd-ban.e b{border-color:#ff5a4a}.sd-ban.big b{font-size:clamp(28px,5.5vw,56px);border-color:var(--y);color:var(--y)}\n.sd-ban.chase{top:28%}.sd-ban.chase b{font-size:clamp(18px,3vw,28px);border-color:#f2c13a;color:#ffe08a}\n@keyframes sdBan{0%{opacity:0;transform:translateX(-40px)}15%{opacity:1;transform:none}80%{opacity:1}100%{opacity:0;transform:translateX(30px)}}\n.sd-turn{position:absolute;inset:0;z-index:20;display:grid;place-items:center;font:400 clamp(34px,7vw,70px)/1 var(--H);color:var(--y);text-transform:uppercase;text-shadow:0 4px 0 #000,0 0 30px #000;pointer-events:none;animation:sdTurn .9s ease forwards}\n@keyframes sdTurn{0%{opacity:0;transform:scale(1.3)}20%{opacity:1;transform:none}75%{opacity:1}100%{opacity:0}}\n.sd-flip{position:absolute;inset:0;z-index:25;display:grid;place-items:center;background:#000a;perspective:900px;pointer-events:none}\n.sd-fc{position:relative;width:min(220px,40vw);aspect-ratio:3/4;transform-style:preserve-3d;animation:sdFlip 1.5s ease forwards}\n.sd-fc .f{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;background:linear-gradient(160deg,#2a2438,#100e16);border:3px solid var(--y);overflow:hidden}\n.sd-fc .f.a .r2-face{position:absolute!important;inset:0!important;width:100%!important;height:100%!important}\n.sd-fc .f.b{transform:rotateY(180deg);background:radial-gradient(circle at 50% 40%,#5a3b10,#100e16)}\n.sd-fc .f.b img{position:absolute;inset:4% 0 14%;width:100%;height:82%;object-fit:contain}\n.sd-fc .f b{position:relative;z-index:2;width:100%;padding:6px;text-align:center;background:#000c;font:400 18px/1 var(--H);text-transform:uppercase;color:var(--y)}\n@keyframes sdFlip{0%{transform:scale(.6) rotateY(0)}25%{transform:scale(1) rotateY(0)}55%{transform:rotateY(180deg)}85%{transform:rotateY(180deg)}100%{transform:rotateY(180deg) scale(1.08);opacity:0}}\n.sd-over{position:absolute;inset:0;z-index:30;display:grid;place-items:center;padding:14px;background:rgba(5,4,10,.78);overflow:auto}\n#sdDeck.sd-over{position:fixed;z-index:5100}\n.sd-ob{position:relative;width:min(440px,100%);max-height:100%;overflow:auto;padding:18px 20px;background:linear-gradient(160deg,#1f1b29,#0e0c14);border:2px solid #fff2;border-top:4px solid var(--y);text-align:center}\n.sd-ob.wide{width:min(900px,100%);text-align:left}\n.sd-ob h2{margin:2px 0 6px;font:400 clamp(30px,5vw,46px)/1 var(--H);text-transform:uppercase;letter-spacing:.03em}\n.sd-ob>small{font:700 10px/1 var(--U);letter-spacing:.16em;text-transform:uppercase;color:#a9a4c4}\n.sd-over.win h2{color:var(--y)}.sd-over.lose h2{color:#ff8f7a}\n.sd-ob .sc{margin:0 0 8px;font:400 30px/1 var(--H)}\n.sd-oq{display:flex;align-items:center;gap:10px;margin:8px auto;max-width:340px;text-align:left;padding:8px;background:#0007}\n.sd-oq b{display:block;font:400 15px/1 var(--H);text-transform:uppercase}.sd-oq span{font:500 12px/1.3 var(--U);color:#d5d1ea}\n.sd-ob .rw{display:flex;align-items:center;justify-content:center;gap:6px;margin:6px 0;font:700 13px var(--U);color:var(--y)}.sd-ob .rw .ico{width:16px;height:16px}\n.sd-ob ul{margin:6px 0 10px;padding-left:18px;text-align:left}.sd-ob li{margin:5px 0;font:500 12.5px/1.35 var(--U);color:#dcd8ee}\n.sd-ob .hint{margin:0 0 10px;font:600 12px var(--U);color:#bdb8d6}\n.sd-ob-b{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px}\n.sd-x.close{position:absolute;right:10px;top:10px}\n.sd-dk{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px}\n.sd-dc{position:relative}\n.sd-dc .pick{width:100%;display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px;background:#16131e;border:2px solid #fff1;color:#fff;cursor:pointer;opacity:.55}\n.sd-dc.on .pick{opacity:1;border-color:var(--ec);box-shadow:inset 0 0 0 1px var(--ec)}\n.sd-dc .pick .r2-face{width:58px!important;height:58px!important}\n.sd-dc .pick b{font:400 13px/1 var(--H);text-transform:uppercase;text-align:center}.sd-dc .pick small{font:600 9.5px var(--U);color:#bdb8d6}\n.sd-dc .ld{position:absolute;right:4px;top:4px;width:24px;height:24px;padding:0;display:grid;place-items:center;background:#000;border:1px solid #fff4;color:#777;cursor:pointer}\n.sd-dc .ld.on{border-color:var(--y);color:var(--y);background:#3a2c08}.sd-dc .ld svg,.sd-dc .ld .ico{width:13px;height:13px}\n.sd-entry{margin:0 0 14px;padding:14px 16px;background:linear-gradient(120deg,#2a2112,#16131e 60%);border:2px solid #f2c13a55;border-left:4px solid var(--y)}\n.sd-entry.new{box-shadow:0 0 0 2px #f2c13a,0 0 22px #f2c13a55}\n.sd-entry.lock{display:flex;gap:12px;align-items:center;opacity:.75;border-color:#fff2;border-left-color:#777;background:#15131c}\n.sd-eic{width:40px;height:40px;display:grid;place-items:center;background:#000;border:1px solid #fff3}.sd-eic .ico{width:20px;height:20px}\n.sd-entry small{font:700 10px/1 var(--U);letter-spacing:.16em;text-transform:uppercase;color:var(--y)}\n.sd-entry b{display:block;margin:3px 0 2px;font:400 26px/1 var(--H);text-transform:uppercase;letter-spacing:.03em}\n.sd-entry p{margin:0;font:500 12.5px/1.35 var(--U);color:#d5d1ea}\n.sd-eh{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap}\n.sd-eb{display:flex;gap:8px;flex-wrap:wrap}\n.sd-opps{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px;margin-top:12px}\n.sd-op{display:flex;align-items:center;gap:8px;padding:6px 8px;background:#0008;border:1px solid #fff2;color:#fff;cursor:pointer;text-align:left;min-width:0}\n.sd-op:hover{border-color:var(--y)}.sd-op.won{border-color:#57e08f66}\n.sd-op span{min-width:0}.sd-op b{display:block;margin:0;font:400 16px/1 var(--H);text-transform:uppercase}\n.sd-op small{display:block;font:600 10px var(--U);letter-spacing:.04em;text-transform:none;color:#bdb8d6}\n.sd-op em{display:block;font:600 italic 10px var(--U);color:#c9b6ff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n/* short sideways phone: top bar above the board, everything else in the side column */\n@media (max-height:520px) and (min-width:600px){\n  #std{grid-template:"top side" auto "stage side" minmax(0,1fr)/minmax(0,1fr) minmax(250px,290px)}\n  .sd-top{padding:5px 10px}.sd-who .cap-av{width:28px!important;height:28px!important}.sd-who>div:not(.sd-pts)>b{font-size:15px;max-width:110px}\n  .sd-pts{padding:2px 7px}.sd-pts b{font-size:17px}.sd-mini{display:none}.sd-round small{display:none}.sd-round b{font-size:17px}.sd-x{width:28px;height:28px}\n  .sd-side{padding:6px 8px 6px 0;gap:6px}.sd-info{padding:5px 8px;min-height:0}.sd-info b{font-size:13px}.sd-info p{font-size:10.5px;line-height:1.2;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n  .sd-hand{grid-template-columns:repeat(3,1fr);gap:5px}.sd-card{padding:3px}.sd-card b{font-size:11px;margin-top:2px}.sd-card small{font-size:8.5px}.sd-cost{width:18px;height:18px;font-size:12px}\n  .sd-me{gap:5px 6px}.sd-me .sd-who>div:not(.sd-pts){display:none}.sd-me .sd-who .cap-av{width:26px!important;height:26px!important}.sd-en b{font-size:20px}.sd-end{height:36px;font-size:16px}.sd-cmd b{font-size:12px}\n  .sd-log{display:none}\n  .sd-ob{padding:12px 14px}.sd-ob h2{font-size:26px}.sd-ob li{font-size:11.5px;margin:3px 0}\n}\n/* upright phone: top bar, board, then the hand and buttons below */\n@media (max-width:700px) and (orientation:portrait){\n  #std{grid-template:"top" auto "stage" minmax(0,1fr) "side" auto/100%}\n  .sd-top{flex-wrap:wrap;padding:6px 8px}.sd-who>div:not(.sd-pts)>b{font-size:15px;max-width:96px}.sd-mini{display:none}.sd-round small{display:none}\n  .sd-side{padding:6px 8px 10px;gap:6px}.sd-info{min-height:0;padding:5px 8px}.sd-info p{font-size:10.5px}\n  .sd-hand{display:flex;overflow-x:auto;overflow-y:hidden;flex:none;padding-bottom:6px}.sd-card{flex:none;width:86px}\n  .sd-log{display:none}\n  .sd-opps{grid-template-columns:1fr 1fr}.sd-eh{flex-direction:column}\n}\n';
(function(){ const st=document.createElement('style'); st.id='stdCss'; st.textContent=STD_CSS; document.head.appendChild(st); })();
const N=5; let WIN=9; const HAND_MAX=7, MAX_ROUNDS=14, DECK_MIN=8, DECK_MAX=12;
const CROWNS=[[0,2],[2,2],[4,2]];
const isCrown=(x,y)=>CROWNS.some(c=>c[0]===x&&c[1]===y);
const WALLS=[[1,2],[3,2]]; const isWall=(x,y)=>WALLS.some(c=>c[0]===x&&c[1]===y);
/* map skins: painted arena + block and Crown sprites. quad = the board's four floor corners in the painting (TL TR BR BL);
   bt / ct = how much of the block / Crown sprite is top face (the rest is the front face) */
const SK=(n,o)=>Object.assign({bg:`art/std/${n}_bg.webp`,block:`art/std/${n}_block.webp`,crown:`art/std/${n}_crown.webp`,W:1152,H:864,quad:[[250,235],[905,235],[1040,755],[115,755]],bt:.56,ct:.78},o);
const SKINS={rooftop:SK("rooftop"),forge:SK("forge",{ct:.8}),throne:SK("throne",{ct:.76,quad:[[225,312],[930,312],[1050,738],[105,738]]})};
const SKIN_OF={cap3:"forge",cap4:"forge",cap6:"throne",cap7:"throne"};
const skinOf=cap=>SKINS[SKIN_OF[cap]]||SKINS.rooftop;
function homog(q){ const src=[[0,0],[N,0],[N,N],[0,N]], A=[], b=[];
  src.forEach(([x,y],k)=>{ const [u,v]=q[k]; A.push([x,y,1,0,0,0,-u*x,-u*y]); b.push(u); A.push([0,0,0,x,y,1,-v*x,-v*y]); b.push(v); });
  for(let c=0;c<8;c++){ let m=c; for(let r=c+1;r<8;r++) if(Math.abs(A[r][c])>Math.abs(A[m][c])) m=r; [A[c],A[m]]=[A[m],A[c]]; [b[c],b[m]]=[b[m],b[c]];
    for(let r=0;r<8;r++){ if(r===c) continue; const f=A[r][c]/A[c][c]; for(let k=c;k<8;k++) A[r][k]-=f*A[c][k]; b[r]-=f*b[c]; } }
  const h=b.map((v,k)=>v/A[k][k]); return (x,y)=>{ const w=h[6]*x+h[7]*y+1; return [(h[0]*x+h[1]*y+h[2])/w,(h[3]*x+h[4]*y+h[5])/w]; }; }
const sleep=ms=>new Promise(z=>setTimeout(z,ms));
const STATE_NAME={knockdown:"Knocked Down",stagger:"Staggered",launch:"Airborne"};
const STATE_TIP={knockdown:"can't step or strike next turn",stagger:"can't strike next turn",launch:"takes +50% from the next hit"};

/* ---------- who can be a card ---------- */
const POOL=()=>Object.keys(UNITS).filter(k=>{ const d=UNITS[k]; return d&&!d.enemy&&d.hp&&d.moves&&d.moves.length&&k!==(S.captain||"cap5"); });
const isCap=id=>/^cap\d$/.test(id);
function stats(id){ const d=UNITS[id];
  return { hp:Math.round(d.hp/100), atk:Math.round(d.atk/20*10)/10, armor:Math.round(d.def/40), cost:Math.max(1,Math.min(4,unitCost(id)-1)) }; }
const basicOf=id=>UNITS[id].moves.find(m=>m.kind==="basic")||UNITS[id].moves[0];
const cardMoves=id=>UNITS[id].moves.filter(m=>m.kind!=="basic").slice(0,3);
const moveCost=m=>m.kind==="ult"?4:(m.cd>=4?3:2);
function lookOf(id){ const I=typeof idleOf==="function"&&idleOf(id); if(I&&I.look) return I.look;
  const sk=typeof skinOf==="function"&&skinOf(id); if(sk&&sk.look) return sk.look;
  if(typeof SCENE_LOOK!=="undefined"&&SCENE_LOOK[id]) return SCENE_LOOK[id];
  const d=UNITS[id], sp=d.rig&&window.SPRITES&&SPRITES[rigOf(id)], b=sp&&sp.poses&&sp.poses.base; return b&&b.facing===1?"l":"r"; }
function formOf(id){ const f=typeof altForm==="function"&&altForm(id); if(!f) return null;
  const d=UNITS[id], evo=!!(d.evo&&d.evo.stand&&!evoLocked(id));
  return { src:f.src, look:(typeof FORM_IDLE!=="undefined"&&FORM_IDLE[id]||{}).look||lookOf(id), name:evo?d.evo.name:(typeof FORM_NAME!=="undefined"&&FORM_NAME[id])||"Overdrive" }; }

/* ---------- captain commands (once per match) ---------- */
const CMD={
  cap1:{name:"Blood Pit", desc:"Your pieces deal +2 damage until the end of this turn."},
  cap2:{name:"Dune Run", desc:"Every one of your pieces may step again this turn."},
  cap3:{name:"Still Water", desc:"Draw 3 cards."},
  cap4:{name:"Raise the Banner", desc:"All your pieces gain a 4 point shield."},
  cap5:{name:"Rush Delivery", desc:"Gain 3 {E}."},
  cap6:{name:"Fade", desc:"Heal all your pieces 4 and clear their bad states."},
  cap7:{name:"Frost Toll", desc:"Every enemy piece on a Crown tile takes 3 damage and is Knocked Down."},
};
const cmdOf=c=>CMD[c]||CMD.cap5;
const cmdDesc=c=>cmdOf(c).desc.replace("{E}",WORLD.energyName);

/* ---------- save data ---------- */
function SD(){ S.std=S.std||{}; const s=S.std; s.wins=s.wins||{}; return s; }
const stdOpen=()=>S.cleared>=MISSIONS.length;
function defaultDeck(){ const own=POOL().filter(id=>S.owned[id]);
  const sq=S.squad.map(q=>q.id).filter(id=>own.includes(id));
  const rest=own.filter(id=>!sq.includes(id)).sort((a,b)=>(stats(b).hp+stats(b).atk*2)-(stats(a).hp+stats(a).atk*2));
  return [...sq,...rest].slice(0,DECK_MAX); }
function myDeck(){ const s=SD(); let d=(s.deck||[]).filter(id=>UNITS[id]&&S.owned[id]&&POOL().includes(id));
  if(d.length<DECK_MIN) d=defaultDeck(); return d.slice(0,DECK_MAX); }
function myLeader(deck){ const s=SD(); if(s.leader&&deck.includes(s.leader)&&!UNITS[s.leader].minion) return s.leader;
  if(S.leader&&deck.includes(S.leader)) return S.leader; return deck.find(id=>!UNITS[id].minion)||deck[0]; }

/* opponents: the other six captains, each with a deck built around their element */
function oppList(){ const mine=S.captain||"cap5"; return CAPTAINS.filter(c=>c.id!==mine); }
function oppDeck(capId){ const C=CAPTAINS.find(c=>c.id===capId), el=(UNITS[capId]||{}).el;
  const pool=POOL().filter(id=>!isCap(id));
  const seed=[...capId].reduce((a,c)=>a*31+c.charCodeAt(0),7);
  const drawn=id=>/^data:/.test(heroArt(id)||UNITS[id].figFull||"data:")?0:1;
  const sorted=pool.slice().sort((a,b)=>(drawn(b)-drawn(a))||((UNITS[b].el===el)-(UNITS[a].el===el))||(((seed*(a.length+3))%97)-((seed*(b.length+3))%97)));
  return sorted.slice(0,DECK_MAX); }
const oppTier=i=>i<2?0:i<4?1:2;   // 0 easy, 1 normal, 2 hard

/* ---------- match state ---------- */
let G=null;
function mkSide(who,deckIds,cap,leader){
  const deck=shuffle(deckIds.map(id=>({k:"sum",id,u:uidN()})));
  return {who,cap,leader,deck,hand:[],pile:[],pts:0,en:0,cmdUsed:false,turns:0,bonus:0};
}
let _u=0; const uidN=()=>"c"+(++_u);
function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
function draw(sd,n){ for(let i=0;i<n;i++){ if(sd.hand.length>=HAND_MAX||!sd.deck.length) return; sd.hand.push(sd.deck.shift()); } }
const side=w=>w==="p"?G.p:G.e, foe=w=>w==="p"?"e":"p";
const pieceAt=(x,y)=>G.pieces.find(q=>q.alive&&q.x===x&&q.y===y);
const piecesOf=w=>G.pieces.filter(q=>q.alive&&q.side===w);
const cheb=(a,b)=>Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));
const inB=(x,y)=>x>=0&&y>=0&&x<N&&y<N&&!isWall(x,y);
const homeRows=w=>w==="p"?[3,4]:[0,1];

function newPiece(id,w,x,y){ const s=stats(id), lead=side(w).leader===id, hb=(lead?2:0)+(side(w).hard?2:0);
  return {uid:uidN(),id,side:w,x,y,hp:s.hp+hb,max:s.hp+hb,atk:s.atk,armor:s.armor,el:UNITS[id].el,shield:0,
    st:{},stepped:true,acted:true,form:false,alive:true,lead}; }

/* ---------- rules: targets and damage ---------- */
function stepsFor(q){ if(q.stepped||q.st.knockdown) return [];
  return [[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>[q.x+dx,q.y+dy]).filter(([x,y])=>inB(x,y)&&!pieceAt(x,y)); }
const reach=m=>m.range==="melee"?1:3;
function moveTargets(q,m){ const A=m.area||"single";
  if(A==="self") return [q];
  if(A==="ally") return piecesOf(q.side).filter(o=>cheb(o,q)<=2);
  if(A==="allies") return [q];
  if(m.heal&&!m.power) return [q];
  return piecesOf(foe(q.side)).filter(o=>cheb(o,q)<=reach(m)); }
function hitList(q,m,t){ const A=m.area||"single", en=piecesOf(foe(q.side));
  if(A==="self"||A==="ally") return [t];
  if(A==="allies") return piecesOf(q.side).filter(o=>cheb(o,q)<=2);
  if(A==="row") return en.filter(o=>o.y===t.y);
  if(A==="column") return en.filter(o=>o.x===t.x);
  if(A==="front") return en.filter(o=>o.y===t.y&&Math.abs(o.x-t.x)<=1);
  if(A==="all") return en.filter(o=>cheb(o,t)<=1);
  if(A==="splash") return en.filter(o=>o===t||(Math.abs(o.x-t.x)+Math.abs(o.y-t.y)===1));
  return [t]; }
function elMult(a,b){ return EL[a]&&EL[a].beats===b?1.5:EL[b]&&EL[b].beats===a?0.75:1; }
function dmgOf(q,m,t,mult=1){ const sd=side(q.side), L=sd.leader&&UNITS[sd.leader];
  let base=q.atk*(m.power||0)*mult*elMult(q.el,t.el);
  if(L&&UNITS[q.id].el===L.el&&!q.lead) base+=0.8;
  if(G.blood&&G.blood===q.side) base+=2;
  if(t.st.launch) base*=1.5;
  return Math.max(1,Math.round(base-t.armor)); }
const areaMult=m=>["all","row","column","allies"].includes(m.area)?0.75:1;

/* ---------- actions ---------- */
async function doStep(q,x,y){ q.x=x; q.y=y; q.stepped=true; fx("hop",q); render(); await sleep(G.fast?0:260); }
async function doSummon(w,ci,x,y){ const sd=side(w), c=sd.hand[ci]; const s=stats(c.id); if(sd.en<s.cost) return false;
  sd.en-=s.cost; sd.hand.splice(ci,1); const q=newPiece(c.id,w,x,y); G.pieces.push(q);
  const mv=cardMoves(c.id).map(m=>({k:"mv",id:c.id,m,u:uidN(),pu:q.uid}));
  if(mv.length){ const first=mv.shift(); if(sd.hand.length<HAND_MAX) sd.hand.push(first); else mv.push(first);
    mv.forEach(card=>sd.deck.splice(Math.floor(Math.random()*(sd.deck.length+1)),0,card)); }
  log(w,`${UNITS[c.id].name} joins the board.${mv.length+1>1?" Their moves join the deck.":""}`);
  render(); fx("drop",q); await sleep(G.fast?0:380); return true; }
async function doMove(q,m,t,cardIdx){ const sd=side(q.side);
  if(cardIdx!=null){ const c=sd.hand[cardIdx]; if(sd.en<moveCost(m)) return; sd.en-=moveCost(m); sd.hand.splice(cardIdx,1); }
  q.acted=true; banner(m.name,UNITS[q.id].name,q.side,m.kind==="ult");
  await sleep(G.fast?0:420);
  if(m.kind==="ult"&&!q.form){ const F=formOf(q.id); if(F){ q.form=true; q.max+=3; q.hp+=3; q.atk=Math.round((q.atk+1)*10)/10; await formFlip(q,F); } }
  const list=hitList(q,m,t), mult=areaMult(m);
  if(m.shield){ const amt=Math.round(m.shield*3); list.forEach(o=>{ o.shield+=amt; fx("shield",o,"+"+amt); }); log(q.side,`${UNITS[q.id].name}: ${m.name}, ${amt} shield.`); }
  if(m.heal&&!m.power){ list.forEach(o=>{ const h=Math.round(m.heal*4); o.hp=Math.min(o.max,o.hp+h); fx("heal",o,"+"+h); }); log(q.side,`${UNITS[q.id].name}: ${m.name}.`); }
  if(m.power){ const states=[];
    for(const o of list){ if(!o.alive) continue; hurt(o,dmgOf(q,m,o,mult),q); if(o.alive&&m.combo){ o.st[m.combo]=2; states.push([o,m.combo]); }
      if(o.alive&&m.pull) shove(o,q,-1); if(o.alive&&m.push) shove(o,q,1); if(o.st.launch&&m.combo!=="launch") delete o.st.launch; }
    log(q.side,`${UNITS[q.id].name}: ${m.name}${list.length>1?` hits ${list.length}`:""}.`);
    render(); await sleep(G.fast?0:450);
    await chains(q.side,states,new Set([q.uid]));
  }
  render(); await checkEnd(); }
function shove(o,q,dir){ const dx=Math.sign(o.x-q.x)*dir, dy=Math.sign(o.y-q.y)*dir, nx=o.x+dx, ny=o.y+dy; if(inB(nx,ny)&&!pieceAt(nx,ny)){ o.x=nx; o.y=ny; } }
function hurt(o,d,by){ if(o.tut) d=G._chasing?Math.max(d,o.hp+o.shield):Math.min(d,Math.max(0,o.hp-1)); let left=d; if(o.shield){ const a=Math.min(o.shield,left); o.shield-=a; left-=a; }
  o.hp-=left; fx("hit",o,"-"+d); if(o.hp<=0){ o.hp=0; o.alive=false; ko(o,by); } }
function ko(o,by){ const w=o.side, sd=side(w);
  sd.hand=sd.hand.filter(c=>!(c.k==="mv"&&c.pu===o.uid)); sd.deck=sd.deck.filter(c=>!(c.k==="mv"&&c.pu===o.uid));
  side(foe(w)).pts+=1; fx("ko",o); log(foe(w),`${UNITS[o.id].name} is knocked out. +1 point.`); }
/* chase combos: allies next to a target in the right state follow up for free */
async function chains(w,states,used,depth=0){ if(depth>3) return;
  for(const [t,stt] of states){ if(!t.alive) continue;
    const helpers=piecesOf(w).filter(a=>!used.has(a.uid)&&cheb(a,t)<=1&&UNITS[a.id].chase&&UNITS[a.id].chase.on===stt);
    for(const a of helpers){ if(!t.alive) break; used.add(a.uid); const ch=UNITS[a.id].chase;
      banner("CHASE · "+ch.name,UNITS[a.id].name,w,false,true); await sleep(G.fast?0:380);
      G._chasing=true; hurt(t,dmgOf(a,{power:ch.power||0.8},t),a); G._chasing=false; log(w,`Chase! ${UNITS[a.id].name}: ${ch.name}.`);
      const nx=[]; if(t.alive&&ch.applies){ t.st[ch.applies]=2; nx.push([t,ch.applies]); }
      render(); await sleep(G.fast?0:420); await chains(w,nx,used,depth+1); } } }
async function useCmd(w){ const sd=side(w); if(sd.cmdUsed) return; sd.cmdUsed=true; const c=sd.cap, C=cmdOf(c);
  banner(C.name,(capOf(c)||{}).name||"Captain",w,true); await sleep(G.fast?0:500);
  const mine=piecesOf(w), theirs=piecesOf(foe(w));
  if(c==="cap1") G.blood=w;
  else if(c==="cap2") mine.forEach(q=>{ if(!q.st.knockdown) q.stepped=false; });
  else if(c==="cap3") draw(sd,3);
  else if(c==="cap4") mine.forEach(q=>{ q.shield+=4; fx("shield",q,"+4"); });
  else if(c==="cap6") mine.forEach(q=>{ q.hp=Math.min(q.max,q.hp+4); q.st={}; fx("heal",q,"+4"); });
  else if(c==="cap7"){ theirs.filter(q=>isCrown(q.x,q.y)).forEach(q=>{ hurt(q,3,null); if(q.alive) q.st.knockdown=2; }); }
  else sd.en+=3;
  log(w,`Captain's command: ${C.name}.`); render(); await sleep(G.fast?0:300); await checkEnd(); }

/* ---------- turns ---------- */
async function startTurn(w){ const sd=side(w); sd.turns++; G.turn=w; G.blood=null; G.sel=null;
  const hc=CROWNS.filter(([x,y])=>{ const q=pieceAt(x,y); return q&&q.side===w; }), held=hc.length;
  if(held){ sd.pts+=held; hc.forEach(([x,y])=>fx("crown",pieceAt(x,y),"+1")); log(w,`Held ${held} Crown tile${held>1?"s":""}: +${held}.`); if(await checkEnd()) return; }
  sd.en=Math.min(6,2+sd.turns)+held+(sd.hard?1:0)-(sd.easy&&sd.turns>1?1:0); draw(sd,sd.turns===1?0:2);
  piecesOf(w).forEach(q=>{ q.stepped=false; q.acted=false; if(q.st.knockdown===1) q.stepped=q.acted=true; if(q.st.stagger===1) q.acted=true; });
  render(); if(w==="p"&&!G.fast){ turnFlash("Your turn"); } }
async function endTurn(w){ if(G.over) return; const sd=side(w);
  // states tick down on the side that just finished its turn
  piecesOf(w).forEach(q=>{ for(const k in q.st){ q.st[k]--; if(q.st[k]<=0) delete q.st[k]; } });
  piecesOf(foe(w)).forEach(q=>{ for(const k in q.st){ if(q.st[k]===2) q.st[k]=1; } });
  render(); await sleep(G.fast?0:300); if(await checkEnd()) return;
  if(w==="e") G.round++;
  if(G.round>MAX_ROUNDS){ return finish(G.p.pts>G.e.pts?"p":G.p.pts<G.e.pts?"e":"draw","Time"); }
  await startTurn(foe(w)); if(foe(w)==="e") await aiTurn(); }
async function checkEnd(){ if(G.over) return true; if(G.tut) return false;
  if(G.p.pts>=WIN||G.e.pts>=WIN){ await finish(G.p.pts>=WIN&&G.p.pts>=G.e.pts?"p":"e","Crowns"); return true; }
  for(const w of ["p","e"]){ const sd=side(w); if(sd.turns>=2&&!piecesOf(w).length&&!sd.hand.some(c=>c.k==="sum")&&!sd.deck.some(c=>c.k==="sum")){ await finish(foe(w),"Wipe"); return true; } }
  return false; }

/* ---------- the computer opponent ---------- */
function bestTarget(q,m){ let best=null;
  for(const t of moveTargets(q,m)){ if(m.shield||(m.heal&&!m.power)){ const v=m.shield?(q.hp<q.max*0.7?6:2):(t.max-t.hp); if(!best||v>best.v) best={t,v}; continue; }
    const list=hitList(q,m,t); let v=0;
    for(const o of list){ const d=dmgOf(q,m,o,areaMult(m)); v+=Math.min(d,o.hp+o.shield)+(d>=o.hp+o.shield?6:0)+(isCrown(o.x,o.y)?2:0);
      if(m.combo) v+=piecesOf(q.side).filter(a=>a!==q&&cheb(a,o)<=1&&UNITS[a.id].chase&&UNITS[a.id].chase.on===m.combo).length*4; }
    if(!best||v>best.v) best={t,v}; }
  return best; }
function crownGoal(q){ const free=CROWNS.filter(([x,y])=>{ const o=pieceAt(x,y); return !o||o.side!==q.side; });
  const tg=free.length?free:CROWNS; let b=null;
  for(const [x,y] of tg){ const d=Math.abs(q.x-x)+Math.abs(q.y-y); if(!b||d<b.d) b={x,y,d}; } return b; }
async function aiTurn(){ if(G.tut){ await sleep(900); if(!G.over) await endTurn("e"); return; } const sd=G.e, tier=G.tier; await sleep(G.fast?0:600);
  const sloppy=()=>tier===0&&Math.random()<0.45;
  // summon onto the home tile closest to a free crown
  let tries=0;
  while(tries++<4&&!G.over){ const cs=sd.hand.map((c,i)=>({c,i})).filter(o=>o.c.k==="sum"&&stats(o.c.id).cost<=sd.en);
    if(!cs.length||piecesOf("e").length>=5) break;
    cs.sort((a,b)=>(stats(b.c.id).cost-stats(a.c.id).cost)); const pick=tier===0?cs[cs.length-1]:cs[0];
    const tiles=[]; for(const y of homeRows("e")) for(let x=0;x<N;x++) if(!pieceAt(x,y)) tiles.push([x,y]);
    if(!tiles.length) break; tiles.sort((a,b)=>(Math.abs(a[0]-2)+ (a[1]===1?0:1))-(Math.abs(b[0]-2)+(b[1]===1?0:1)));
    const [x,y]=tiles[Math.floor(Math.random()*Math.min(3,tiles.length))]; await doSummon("e",pick.i,x,y); if(sd.en<2) break; }
  // command
  if(!sd.cmdUsed&&!G.over&&tier>0){ const mine=piecesOf("e"), theirs=piecesOf("p"); const c=sd.cap;
    const good=c==="cap7"?theirs.filter(q=>isCrown(q.x,q.y)).length>=2:c==="cap6"?mine.filter(q=>q.hp<q.max*0.5).length>=2:c==="cap4"?mine.length>=3&&theirs.length>=2:c==="cap3"?sd.hand.length<=2:c==="cap1"?mine.length>=3:c==="cap2"?mine.length>=3:sd.en<=2&&sd.hand.length>=2;
    if(good&&sd.turns>=3) await useCmd("e"); }
  // each piece: card move, else step toward a crown, then strike
  for(const q of piecesOf("e").sort((a,b)=>a.y-b.y)){ if(G.over) return; if(!q.alive) continue;
    const act=async()=>{ if(q.acted||!q.alive) return false; let best=null;
      sd.hand.forEach((c,i)=>{ if(c.k!=="mv"||c.pu!==q.uid||moveCost(c.m)>sd.en) return; const b=bestTarget(q,c.m); if(b&&b.v>(c.m.kind==="ult"?9:4)&&(!best||b.v>best.v)) best={...b,i,m:c.m}; });
      if(best&&!sloppy()){ await doMove(q,best.m,best.t,best.i); return true; }
      const bm=basicOf(q.id), b=bestTarget(q,bm); if(b&&b.v>0){ await doMove(q,bm,b.t,null); return true; } return false; };
    if(await act()) { /* acted first, then step onto a crown if one is next to it */ const st=stepsFor(q).find(([x,y])=>isCrown(x,y)); if(st&&q.alive) await doStep(q,st[0],st[1]); continue; }
    if(G.over) return;
    if(tier>0&&!q.stepped&&!q.st.knockdown){ const ox=q.x, oy=q.y; let pick=null;
      for(const [x,y] of [[ox,oy],...stepsFor(q)]){ q.x=x; q.y=y; let v=0;
        sd.hand.forEach(c=>{ if(c.k==="mv"&&c.pu===q.uid&&moveCost(c.m)<=sd.en){ const b=bestTarget(q,c.m); if(b) v=Math.max(v,b.v); } });
        const b=bestTarget(q,basicOf(q.id)); if(b) v=Math.max(v,b.v);
        if(isCrown(x,y)) v+=tier===2?7:5; else { const g=crownGoal(q); if(g) v-=g.d*(tier===2?1.2:0.8); }
        const threat=piecesOf("p").filter(o=>cheb(o,q)<=1).length; v-=threat*(q.hp<=4?3:0.5);
        if(!pick||v>pick.v+0.01) pick={x,y,v}; }
      q.x=ox; q.y=oy; if(pick&&(pick.x!==ox||pick.y!==oy)) await doStep(q,pick.x,pick.y); else q.stepped=true;
      await act(); continue; }
    const onCrown=isCrown(q.x,q.y);
    if(!onCrown&&!q.stepped){ const g=crownGoal(q), opts=stepsFor(q);
      if(g&&opts.length){ opts.sort((a,b)=>(Math.abs(a[0]-g.x)+Math.abs(a[1]-g.y))-(Math.abs(b[0]-g.x)+Math.abs(b[1]-g.y)));
        const cur=Math.abs(q.x-g.x)+Math.abs(q.y-g.y), nx=opts[0]; if(Math.abs(nx[0]-g.x)+Math.abs(nx[1]-g.y)<cur||sloppy()) await doStep(q,nx[0],nx[1]); } }
    await act(); }
  if(!sd.cmdUsed&&!G.over&&tier>0&&sd.turns>=6&&Math.random()<0.5) await useCmd("e");
  if(!G.over&&!G._noEnd) await endTurn("e"); }

/* ---------- screen ---------- */
const $s=id=>document.getElementById(id);
function cardHTML(c,i,w){ const sd=side(w), d=UNITS[c.id], e=EL[d.el];
  if(c.k==="sum"){ const s=stats(c.id), ok=G.turn==="p"&&sd.en>=s.cost&&homeFree(), lead=sd.leader===c.id;
    return `<button class="sd-card sum${ok?"":" dis"}${G.sel&&G.sel.ci===i?" on":""}${SD().foil?" foil":""}" data-ci="${i}" style="--ec:${e.color}">
      <span class="sd-cost">${s.cost}</span><span class="sd-art">${r2face(c.id,"r2-face")}</span>
      <b>${esc(d.name)}</b><small>${lead?CROWN+" Leader · ":""}${icon("heal")}${s.hp+(lead?2:0)} ${icon("swords")}${s.atk}</small></button>`; }
  const q=G.pieces.find(o=>o.uid===c.pu), ok=G.turn==="p"&&q&&q.alive&&!q.acted&&sd.en>=moveCost(c.m)&&moveTargets(q,c.m).length;
  return `<button class="sd-card mv ${c.m.kind}${ok?"":" dis"}${G.sel&&G.sel.ci===i?" on":""}${SD().foil?" foil":""}" data-ci="${i}" style="--ec:${e.color}">
    <span class="sd-cost">${moveCost(c.m)}</span><span class="sd-art">${moveArt(c.id,c.m)}<i class="sd-shape">${shapeSVG(c.m)}</i></span>
    <b>${esc(c.m.name)}</b><small>${c.m.kind==="ult"?"Ultimate · ":""}${esc(d.name)}</small></button>`; }
/* painted skill card art: art/std/cards/<hero>_<n>.webp, n = the move's place among the hero's cards */
const CARD_ART=new Set(["agroth_1", "blue_1", "blue_2", "cap1_1", "cap1_2", "cap1_3", "cap2_1", "cap2_2", "cap2_3", "dracnis_1", "dracnis_2", "hattori_1", "hattori_2", "hattori_3", "hugo_1", "hugo_2", "hugo_3", "iron_sentry_1", "iron_sentry_2", "jex_1", "jex_2", "kindrix_1", "kindrix_2", "moses_1", "moses_2", "moses_3", "regalis_1", "regalis_2", "regalis_3", "reisu_1", "reisu_2", "reisu_3", "riven_1", "riven_2", "riven_3", "roy_1", "roy_2", "roy_3", "seal_keeper_1", "seal_keeper_2", "seal_keeper_3", "torch_1", "torch_2", "torch_3"]);
function moveArt(id,m){ const k=id+"_"+(cardMoves(id).indexOf(m)+1); return CARD_ART.has(k)?`<img class="sd-mart" src="art/std/cards/${k}.webp" alt="" loading="lazy">`:r2face(id,"r2-face"); }
function shapeSVG(m){ const A=m.area||"single", cells=[];
  const on=(x,y)=>cells.push(`<rect x="${x*6+1}" y="${y*6+1}" width="5" height="5" rx="1"/>`);
  if(A==="row") for(let x=0;x<3;x++) on(x,0); else if(A==="column") for(let y=0;y<3;y++) on(1,y);
  else if(A==="all") for(let x=0;x<3;x++) for(let y=0;y<3;y++) on(x,y); else if(A==="splash"){ on(1,0);on(0,1);on(1,1);on(2,1);on(1,2); }
  else if(A==="front"){ on(0,1);on(1,1);on(2,1); } else on(1,1);
  return `<svg viewBox="0 0 19 19">${cells.join("")}</svg>`; }
const homeFree=()=>homeRows("p").some(y=>[0,1,2,3,4].some(x=>!pieceAt(x,y)));
function pieceArt(q){ const F=q.form&&formOf(q.id); const src=F?F.src:(heroArt(q.id)||(UNITS[q.id].figFull)); const look=F?F.look:lookOf(q.id);
  const want=q.side==="p"?"r":"l"; return {src,flip:look!==want}; }

function render(){ if(!G||G.sim||!$s("std")) return; const o=$s("std"); fitBoard();
  // tiles
  const hl=highlights();
  o.querySelectorAll(".sd-tiles polygon").forEach(t=>{ const x=+t.dataset.x, y=+t.dataset.y, k=x+","+y; t.setAttribute("class",(isWall(x,y)?"wall":isCrown(x,y)?"crown":homeRows("p").includes(y)?"home-p":homeRows("e").includes(y)?"home-e":"")+(hl[k]?" "+hl[k]:"")); });
  o.querySelectorAll(".sd-prop").forEach(el=>{ const x=+el.dataset.x, y=+el.dataset.y, k=x+","+y;
    if(el.classList.contains("wall")) el.classList.toggle("behind",!!pieceAt(x,y-1));
    else el.className="sd-prop crown"+(hl[k]?" "+hl[k]:""); });
  // pieces
  const lay=o.querySelector(".sd-pieces"), seen=new Set();
  for(const q of G.pieces){ let el=lay.querySelector(`[data-pu="${q.uid}"]`);
    if(!q.alive){ if(el&&!el.classList.contains("dead")){ el.classList.add("dead"); setTimeout(()=>el.remove(),900); } continue; }
    seen.add(q.uid); const A=pieceArt(q);
    if(!el){ el=document.createElement("div"); el.className="sd-pc "+q.side; el.dataset.pu=q.uid; el.innerHTML=`<div class="sd-base"></div><div class="sd-up"><img alt=""><div class="sd-bar"><i></i><em></em></div><div class="sd-tags"></div></div>`; lay.appendChild(el); }
    const im=el.querySelector("img"); if(im.getAttribute("src")!==A.src) im.src=A.src; im.classList.toggle("fl",A.flip);
    if(GEO){ const [px,py]=GEO.pt(q.x+.5,q.y+.55); el.style.left=px+"px"; el.style.top=(py-liftAt(q.x,q.y))+"px"; el.style.setProperty("--pw",(GEO.tw(q.y+.5)*1.12)+"px"); } el.style.zIndex=11+q.y*2;
    el.classList.toggle("sel",!!(G.sel&&G.sel.pu===q.uid)); el.classList.toggle("tired",q.side===G.turn&&q.acted&&q.stepped);
    el.classList.toggle("tgt",!!hl[q.x+","+q.y]&&/tgt|ally/.test(hl[q.x+","+q.y]));
    el.querySelector(".sd-bar i").style.width=Math.max(0,q.hp/q.max*100)+"%"; el.querySelector(".sd-bar em").textContent=q.hp+(q.shield?` +${q.shield}`:"");
    el.querySelector(".sd-tags").innerHTML=(q.lead?`<span class="ld">${CROWN}</span>`:"")+Object.keys(q.st).map(k=>`<span class="st ${k}" title="${STATE_NAME[k]}">${k==="knockdown"?"KD":k==="stagger"?"ST":"AIR"}</span>`).join("");
    el.style.setProperty("--ec",EL[q.el].color); }
  // bars
  const P=G.p, E=G.e, C=capOf(E.cap), MC=capOf(P.cap);
  o.querySelector(".sd-top").innerHTML=`
    <div class="sd-who e">${capAvatar(E.cap,"md")}<div><small>Opponent</small><b>${esc(C?C.name:"Captain")}</b></div>
      <div class="sd-pts">${pips(E.pts)}</div><div class="sd-mini"><span>${icon("bolt")}${E.en}</span><span>${E.hand.length} cards</span><span>${E.deck.length} deck</span></div></div>
    <div class="sd-round"><small>Round</small><b>${Math.min(G.round,MAX_ROUNDS)}<span>/${MAX_ROUNDS}</span></b><button class="sd-x" id="sdHelp" title="How to play">?</button><button class="sd-x" id="sdQuit" title="Leave">${icon("close")}</button></div>`;
  o.querySelector(".sd-me").innerHTML=`
    <div class="sd-who p">${capAvatar(P.cap,"md")}<div><small>You</small><b>${esc(MC?MC.name:"Captain")}</b></div><div class="sd-pts">${pips(P.pts)}</div></div>
    <div class="sd-en"><small>${WORLD.energyName}</small><b>${P.en}</b><span>${P.deck.length} in deck</span></div>
    <button class="sd-cmd${P.cmdUsed?" used":""}" id="sdCmd" ${P.cmdUsed||G.turn!=="p"?"disabled":""} title="${esc(cmdDesc(P.cap))}"><small>Command</small><b>${esc(cmdOf(P.cap).name)}</b></button>
    <button class="sd-end" id="sdEnd" ${G.turn!=="p"||G.busy?"disabled":""}>${G.turn==="p"?"End turn":"Opponent…"}</button>`;
  o.querySelector(".sd-hand").innerHTML=P.hand.map((c,i)=>cardHTML(c,i,"p")).join("")||`<p class="sd-empty">No cards in hand.</p>`;
  o.querySelector(".sd-info").innerHTML=infoHTML();
  o.querySelector(".sd-log").innerHTML=G.log.slice(-3).map(l=>`<p class="${l.w}">${esc(l.t)}</p>`).join("");
  bindUI(); if(G&&G.tut) tutTick(); }
const pips=n=>`<b>${Math.min(n,WIN)}</b><span>/${WIN}</span>`;
function infoHTML(){ const s=G.sel; if(!s) return G.turn==="p"?`<p>Tap a piece to step or strike, or a card to play it.</p>`:`<p>The opponent is playing…</p>`;
  if(s.ci!=null){ const c=G.p.hand[s.ci]; if(!c) return ""; const d=UNITS[c.id];
    if(c.k==="sum"){ const st=stats(c.id), b=basicOf(c.id), ch=d.chase; return `<b>${esc(d.name)}</b><p>Summon onto your back two rows. Strike: <i>${esc(b.name)}</i> (${b.range==="melee"?"next to it":"up to 3 tiles"}${b.combo?", "+STATE_NAME[b.combo]:""}).${ch?` Chase: follows up on ${STATE_NAME[ch.on]} enemies next to it.`:""}</p>`; }
    const m=c.m; return `<b>${esc(m.name)}</b><p>${esc(d.name)} · ${m.range==="melee"?"next to them":m.area==="self"?"on self":"up to 3 tiles"}${m.combo?" · leaves the target "+STATE_NAME[m.combo]:""}${m.shield?" · shield":""}${m.kind==="ult"&&formOf(c.id)?" · transforms them":""}</p>`; }
  const q=G.pieces.find(o=>o.uid===s.pu); if(!q) return ""; const d=UNITS[q.id], b=basicOf(q.id);
  return `<b>${esc(q.form?formOf(q.id).name:d.name)}</b><p>${q.hp}/${q.max} HP · ${q.atk} ATK · ${q.armor} armour${Object.keys(q.st).map(k=>` · ${STATE_NAME[k]}: ${STATE_TIP[k]}`).join("")}${q.side==="p"?` · Strike: ${esc(b.name)}`:""}</p>`; }
function highlights(){ const h=hl0(); if(G&&G.tut) for(const k in h){ const [x,y]=k.split(",").map(Number); if(!tutAllow("tile",{x,y})) delete h[k]; } return h; }
function hl0(){ const h={}; if(!G||G.turn!=="p"||!G.sel) { if(G) CROWNS.forEach(()=>{}); return h; }
  const s=G.sel;
  if(s.ci!=null){ const c=G.p.hand[s.ci]; if(!c) return h;
    if(c.k==="sum"){ if(G.p.en>=stats(c.id).cost) homeRows("p").forEach(y=>{ for(let x=0;x<N;x++) if(!pieceAt(x,y)) h[x+","+y]="place"; }); return h; }
    const q=G.pieces.find(o=>o.uid===c.pu); if(!q||!q.alive||q.acted||G.p.en<moveCost(c.m)) return h;
    h[q.x+","+q.y]="from"; moveTargets(q,c.m).forEach(t=>h[t.x+","+t.y]=t.side==="p"?"ally":"tgt"); return h; }
  const q=G.pieces.find(o=>o.uid===s.pu); if(!q||q.side!=="p") return h; h[q.x+","+q.y]="from";
  stepsFor(q).forEach(([x,y])=>h[x+","+y]="step"); if(!q.acted) moveTargets(q,basicOf(q.id)).forEach(t=>h[t.x+","+t.y]="tgt"); return h; }

async function tapTile(x,y){ if(!G||G.turn!=="p"||G.busy||G.over) return; if(G.tut&&!tutAllow("tile",{x,y})) return; const s=G.sel, at=pieceAt(x,y), hl=highlights()[x+","+y];
  G.busy=true; try{
  if(s&&s.ci!=null){ const c=G.p.hand[s.ci];
    if(c&&c.k==="sum"&&hl==="place"){ G.sel=null; await doSummon("p",s.ci,x,y); return; }
    if(c&&c.k==="mv"&&at&&(hl==="tgt"||hl==="ally"||(hl==="from"&&["self","allies"].includes(c.m.area)))){ const q=G.pieces.find(o=>o.uid===c.pu); G.sel=null; await doMove(q,c.m,at,s.ci); return; }
    if(c&&c.k==="mv"&&at&&hl==="from"&&!["self","allies"].includes(c.m.area)){ return; } }
  if(s&&s.pu){ const q=G.pieces.find(o=>o.uid===s.pu);
    if(q&&hl==="step"){ await doStep(q,x,y); G.sel={pu:q.uid}; return; }
    if(q&&at&&hl==="tgt"){ G.sel=null; await doMove(q,basicOf(q.id),at,null); return; } }
  if(at&&at.side==="p"){ G.sel=(s&&s.pu===at.uid)?null:{pu:at.uid}; return; }
  if(at){ G.sel={pu:at.uid}; return; }
  G.sel=null;
  } finally { G.busy=false; render(); } }
function bindUI(){ const o=$s("std");
  o.querySelectorAll(".sd-card").forEach(b=>b.onclick=()=>{ if(G.turn!=="p"||G.busy) return; const i=+b.dataset.ci; if(G.tut&&!tutAllow("card",i)) return; G.sel=G.sel&&G.sel.ci===i?null:{ci:i}; render(); });
  const e=$s("sdEnd"); if(e) e.onclick=async()=>{ if(G.turn!=="p"||G.busy) return; if(G.tut&&!tutAllow("end")) return; G.busy=true; G.sel=null; render(); try{ await endTurn("p"); } finally{ G.busy=false; render(); } };
  const c=$s("sdCmd"); if(c) c.onclick=async()=>{ if(G.turn!=="p"||G.busy||G.p.cmdUsed||G.tut) return; if(!confirmCmd()) return; G.busy=true; try{ await useCmd("p"); } finally{ G.busy=false; render(); } };
  const q=$s("sdQuit"); if(q) q.onclick=()=>{ if(G.tut){ tutEnd(false); return; } if(G.over||confirm("Leave this match? It counts as a loss.")) closeStd(); };
  const h=$s("sdHelp"); if(h) h.onclick=()=>helpBox(); }
const confirmCmd=()=>true;

/* ---------- little effects ---------- */
function pcEl(q){ return $s("std")&&$s("std").querySelector(`[data-pu="${q.uid}"]`); }
function fx(k,q,txt){ if(G.fast) return; requestAnimationFrame(()=>{ const el=pcEl(q); if(!el) return;
  if(k==="hop"||k==="drop"||k==="hit"||k==="ko"){ el.classList.remove(k); void el.offsetWidth; el.classList.add(k); if(k!=="ko") setTimeout(()=>el.classList.remove(k),600); }
  if(txt){ const n=document.createElement("span"); n.className="sd-num "+k; n.textContent=txt; el.querySelector(".sd-up").appendChild(n); setTimeout(()=>n.remove(),1000); } }); }
function banner(t,sub,w,big,chase){ if(G.fast) return; const o=$s("std"); if(!o) return; const b=document.createElement("div");
  b.className=`sd-ban ${w}${big?" big":""}${chase?" chase":""}`; b.innerHTML=`<small>${esc(sub)}</small><b>${esc(t)}</b>`; o.appendChild(b); setTimeout(()=>b.remove(),1100); }
function turnFlash(t){ const o=$s("std"); if(!o) return; const b=document.createElement("div"); b.className="sd-turn"; b.textContent=t; o.appendChild(b); setTimeout(()=>b.remove(),900); }
async function formFlip(q,F){ if(G.fast) return; const o=$s("std"); const b=document.createElement("div"); b.className="sd-flip";
  b.innerHTML=`<div class="sd-fc"><div class="f a">${r2face(q.id,"r2-face")}<b>${esc(UNITS[q.id].name)}</b></div><div class="f b"><img src="${F.src}" alt=""><b>${esc(F.name)}</b></div></div>`;
  o.appendChild(b); await sleep(1500); b.remove(); render(); }
function log(w,t){ G.log.push({w,t}); }

/* ---------- layout: size the board to its box ---------- */
function tilePolys(){ const P=homog(G.skin.quad); let h="";
  for(let y=0;y<N;y++) for(let x=0;x<N;x++){ const pts=[P(x,y),P(x+1,y),P(x+1,y+1),P(x,y+1)].map(p=>p.map(v=>v.toFixed(1)).join(",")).join(" "); h+=`<polygon data-x="${x}" data-y="${y}" points="${pts}"/>`; }
  return h; }
function propsHTML(){ const K=G.skin;
  return WALLS.map(([x,y])=>`<div class="sd-prop wall" data-x="${x}" data-y="${y}"><img alt="" src="${K.block}"></div>`).join("")+
    CROWNS.map(([x,y])=>`<div class="sd-prop crown" data-x="${x}" data-y="${y}" style="--ct:${K.ct}"><img alt="" src="${K.crown}"><i class="hl"></i></div>`).join(""); }
let GEO=null;
const CROWN_AR=.78, BLOCK_AR=1.33;   // sprite height / width
function fitBoard(){ const o=$s("std"); if(!o||!G) return; const box=o.querySelector(".sd-stage"), map=o.querySelector(".sd-map"); if(!box||!map) return;
  const W=box.clientWidth, H=box.clientHeight, K=G.skin, key=W+"x"+H+K.bg; if(GEO&&GEO.key===key) return;
  const P=homog(K.quad), xs=K.quad.map(p=>p[0]), top=K.quad[0][1], bot=K.quad[2][1];
  const bw=Math.max(...xs)-Math.min(...xs), head=(K.quad[1][0]-K.quad[0][0])/N*1.25;   // room for the back row's heads
  const sc=Math.min(W*0.98/bw,H*0.97/(bot-top+head+18));
  const cx=(Math.max(...xs)+Math.min(...xs))/2, ox=W/2-cx*sc, oy=(H-(bot-top+head)*sc)/2-(top-head)*sc;
  Object.assign(map.style,{width:K.W*sc+"px",height:K.H*sc+"px",left:ox+"px",top:oy+"px"});
  const tw=y=>(P(N,y)[0]-P(0,y)[0])/N*sc;
  GEO={key,sc,P,tw,pt:(x,y)=>{ const p=P(x,y); return [p[0]*sc,p[1]*sc]; }};
  o.style.setProperty("--t",Math.round(tw(2.5))+"px");
  map.querySelectorAll(".sd-prop").forEach(el=>{ const x=+el.dataset.x, y=+el.dataset.y, crown=el.classList.contains("crown");
    const w=tw(y+1)*(crown?1.0:1.02), [fx,fy]=GEO.pt(x+.5,y+1), h=w*(crown?CROWN_AR:BLOCK_AR);
    Object.assign(el.style,{left:(fx-w/2)+"px",top:(fy-h+w*.02)+"px",width:w+"px",zIndex:10+y*2}); }); }
const liftAt=(x,y)=>isCrown(x,y)&&GEO?GEO.tw(y+1)*CROWN_AR*(1-G.skin.ct)*0.95:0;

/* ---------- open / close ---------- */
function openMatch(capId,tier){ closeStd(true); _u=0;
  const deck=myDeck(), lead=myLeader(deck);
  G={p:null,e:null,pieces:[],log:[],round:1,turn:"p",sel:null,tier,capId,over:false,skin:skinOf(capId)};
  G.p=mkSide("p",deck,S.captain||"cap5",lead);
  const od=oppDeck(capId); G.e=mkSide("e",od,capId,od.find(id=>!UNITS[id].minion)||od[0]); G.e.hard=tier===2; G.e.easy=tier===0;
  // both sides open with 4 cards, at least 2 of them summons
  for(const sd of [G.p,G.e]){ sd.deck.sort((a,b)=>0); draw(sd,4); }
  G.e.hand.push(...G.e.deck.splice(0,1));   // going second: one extra card
  const o=document.createElement("div"); o.id="std";
  o.innerHTML=`<div class="sd-bg"></div><div class="sd-top"></div>
    <div class="sd-stage"><div class="sd-map"><img class="sd-mapbg" alt="" src="${G.skin.bg}"><svg class="sd-tiles" viewBox="0 0 ${G.skin.W} ${G.skin.H}" preserveAspectRatio="none">${tilePolys()}</svg><div class="sd-pieces">${propsHTML()}</div></div><div class="sd-log"></div></div>
    <div class="sd-side"><div class="sd-info"></div><div class="sd-hand"></div><div class="sd-me"></div></div>`;
  document.body.appendChild(o); document.body.classList.add("std-on");
  o.querySelector(".sd-tiles").addEventListener("click",e=>{ const t=e.target.closest("[data-x]"); if(t) tapTile(+t.dataset.x,+t.dataset.y); });
  o.querySelector(".sd-pieces").addEventListener("click",e=>{ const c=e.target.closest(".sd-prop.crown"); if(c&&!e.target.closest(".sd-pc")){ tapTile(+c.dataset.x,+c.dataset.y); return; } const p=e.target.closest(".sd-pc"); if(!p) return; const q=G.pieces.find(z=>z.uid===p.dataset.pu);
    if(q&&G.turn==="p"){ const hl=highlights(), own=hl[q.x+","+q.y];   // a piece standing in front of a lit tile: the tap goes to the tile behind it
      if(!own||own==="from"){ const t=document.elementsFromPoint(e.clientX,e.clientY).map(el=>el.closest&&el.closest(".sd-prop.crown,.sd-tiles polygon")).find(el=>el&&hl[el.dataset.x+","+el.dataset.y]&&hl[el.dataset.x+","+el.dataset.y]!=="from");
        if(t){ e.stopPropagation(); tapTile(+t.dataset.x,+t.dataset.y); return; } } }
    if(q) { e.stopPropagation(); tapTile(q.x,q.y); } });
  addEventListener("resize",render);
  startTurn("p"); }
function closeStd(silent){ GEO=null; const o=$s("std"); if(o) o.remove(); document.body.classList.remove("std-on"); removeEventListener("resize",render);
  if(!silent&&G&&!G.over){ SD().played=(SD().played||0)+1; save(); } G=null; if(!silent&&typeof renderHub==="function") renderHub(); }
async function finish(who,why){ if(G.over) return; G.over=true; G.winner=who; if(G.sim) return; render(); const s=SD(); s.played=(s.played||0)+1;
  const C=capOf(G.capId), first=who==="p"&&!s.wins[G.capId]; let gold=0;
  if(who==="p"){ s.wins[G.capId]=(s.wins[G.capId]||0)+1; gold=first?300:80; S.gold+=gold; }
  const beaten=Object.keys(s.wins).length, foilNow=who==="p"&&!s.foil&&beaten>=3; if(foilNow) s.foil=1;
  const allNow=who==="p"&&beaten>=oppList().length&&!s.all; if(allNow) s.all=1;
  save(); if(typeof refreshTop==="function") refreshTop();
  await sleep(G.fast?0:700);
  const o=$s("std"); if(!o) return; const b=document.createElement("div"); b.className="sd-over "+(who==="p"?"win":who==="e"?"lose":"draw");
  const line=who==="p"?(C&&C.lose?C.lose[Math.floor(Math.random()*C.lose.length)]:""):(C&&C.win?C.win[Math.floor(Math.random()*C.win.length)]:"");
  b.innerHTML=`<div class="sd-ob"><small>${why==="Time"?"Time's up":why==="Wipe"?"No pieces left":"First to "+WIN+" points"}</small><h2>${who==="p"?"Victory":who==="e"?"Defeat":"Draw"}</h2>
    <p class="sc">${G.p.pts} – ${G.e.pts}</p>${C&&line?`<div class="sd-oq">${capAvatar(G.capId,"md")}<span><b>${esc(C.name)}</b>${esc(line)}</span></div>`:""}
    ${gold?`<p class="rw">${icon("gold")} +${gold} ${WORLD.currency}${first?" · first win against "+esc(C.name):""}</p>`:""}
    ${foilNow?`<p class="rw">${icon("gem")} Shiny card frames unlocked for your whole deck</p>`:""}${allNow?`<p class="rw">${icon("crown")} You've beaten every captain in the Standoff</p>`:""}
    <div class="sd-ob-b"><button class="r2-cta" id="sdAgain"><span>Play again</span></button><button class="r2-cta ghost" id="sdBack"><span>Back</span></button></div></div>`;
  o.appendChild(b); $s("sdAgain").onclick=()=>openMatch(G.capId,G.tier); $s("sdBack").onclick=()=>closeStd(true)||renderHub(); }
function helpBox(){ const o=$s("std"); const b=document.createElement("div"); b.className="sd-over help";
  b.innerHTML=`<div class="sd-ob"><h2>How to play</h2><ul>
    <li><b>Win:</b> first to ${WIN} points. Each Crown tile you still hold at the start of your turn scores 1, so the other side gets one turn to knock you off it. Knocking out an enemy piece scores 1.</li>
    <li><b>${WORLD.energyName}:</b> 3 on your first turn, 1 more each turn after (up to 6), plus 1 for every Crown tile you hold.</li>
    <li><b>Summon</b> a hero card onto your back two rows. Their skills and ultimate join your deck, and you draw one right away.</li>
    <li><b>Each piece, each turn:</b> step 1 tile, and either strike for free or play one of its move cards.</li>
    <li><b>Chase:</b> leave an enemy Knocked Down, Staggered or Airborne, and any ally next to it with a matching Chase hits it for free. Chases can chain.</li>
    <li><b>Elements</b> work like the main game. Your Leader has +2 HP and powers up pieces of their element.</li>
    <li><b>Ultimates</b> transform heroes that have a form.</li>
    <li><b>Command:</b> your captain's once-per-match order.</li></ul>
    <div class="sd-ob-b"><button class="r2-cta" id="sdHx"><span>Got it</span></button></div></div>`;
  o.appendChild(b); $s("sdHx").onclick=()=>b.remove(); b.onclick=e=>{ if(e.target===b) b.remove(); }; }

/* ---------- the menu: deck and opponents ---------- */
function deckDialog(){ let deck=myDeck(), lead=myLeader(deck); const own=POOL().filter(id=>S.owned[id]);
  const box=document.createElement("div"); box.id="sdDeck"; box.className="sd-over menu"; document.body.appendChild(box);
  const draw_=()=>{ box.innerHTML=`<div class="sd-ob wide"><button class="sd-x close" id="sdDx">${icon("close")}</button><h2>Your deck</h2>
    <p class="hint">${deck.length}/${DECK_MAX} cards · pick ${DECK_MIN} to ${DECK_MAX}. Tap the crown to choose your Leader.</p>
    <div class="sd-dk">${own.map(id=>{ const d=UNITS[id], s=stats(id), on=deck.includes(id);
      return `<div class="sd-dc${on?" on":""}" style="--ec:${EL[d.el].color}"><button class="pick" data-id="${id}">${r2face(id,"r2-face")}<b>${esc(d.name)}</b><small>${s.cost} · ${s.hp} HP · ${s.atk} ATK</small></button>${on&&!d.minion?`<button class="ld${lead===id?" on":""}" data-ld="${id}" title="Leader">${CROWN}</button>`:""}</div>`; }).join("")}</div>
    <div class="sd-ob-b"><button class="r2-cta" id="sdDok" ${deck.length<DECK_MIN?"disabled":""}><span>Save deck</span></button><button class="r2-cta ghost" id="sdDauto"><span>Auto fill</span></button></div></div>`;
    box.querySelectorAll("[data-id]").forEach(b=>b.onclick=()=>{ const id=b.dataset.id; if(deck.includes(id)) deck=deck.filter(x=>x!==id); else if(deck.length<DECK_MAX) deck.push(id); if(!deck.includes(lead)) lead=deck.find(x=>!UNITS[x].minion); draw_(); });
    box.querySelectorAll("[data-ld]").forEach(b=>b.onclick=()=>{ lead=b.dataset.ld; draw_(); });
    $s("sdDx").onclick=()=>box.remove(); $s("sdDauto").onclick=()=>{ deck=defaultDeck(); lead=myLeader(deck); draw_(); };
    $s("sdDok").onclick=()=>{ SD().deck=deck.slice(); SD().leader=lead; save(); box.remove(); renderHub(); }; };
  draw_(); }
window.stdCard=function(){ const s=SD(), open=stdOpen();
  if(!open) return `<div class="sd-entry lock"><div class="sd-eic">${icon("lock")}</div><div><small>Mini game</small><b>Crown Standoff</b><p>Finish the story to unlock a tactics card game with your heroes.</p></div></div>`;
  const deck=myDeck(), opps=oppList();
  return `<div class="sd-entry${s.seen?"":" new"}"><div class="sd-eh"><div><small>Mini game${s.seen?"":" · New"}</small><b>Crown Standoff</b><p>Summon heroes onto a 5×5 board, play their moves as cards, and hold the Crown tiles.</p></div>
      <div class="sd-eb"><button class="ar-rf" data-stddeck>${icon("formation")} Deck · ${deck.length}</button><button class="ar-rf" data-stdtut>Tutorial</button><button class="ar-rf" data-stdhelp>How to play</button></div></div>
    <div class="sd-opps">${opps.map((c,i)=>{ const w=s.wins[c.id]||0, T=["Easy","Normal","Hard"][oppTier(i)];
      return `<button class="sd-op${w?" won":""}" data-stdvs="${c.id}" data-tier="${oppTier(i)}">${capAvatar(c.id,"md")}<span><b>${esc(c.name)}</b><small>${T}${w?` · ${w} win${w>1?"s":""}`:""}</small><em>${esc(cmdOf(c.id).name)}</em></span></button>`; }).join("")}</div></div>`; };
const INTRO=[
  {who:"rcap1", side:"r", text:"So the crown's back together, and you're still standing. Good. I was getting bored."},
  {who:"me", text:"Bored? We just fought the Hollow King."},
  {who:"rcap1", side:"r", text:"Exactly. Now the Ring needs something new. The captains play a game in the old courtyard. Five by five tiles, three crowns in the middle."},
  {who:"rcap1", side:"r", text:"You don't swing a sword. You call your heroes onto the board and give the orders. Hold the crowns, win the game."},
  {who:"me", text:"And you think you'll beat me at it."},
  {who:"rcap1", side:"r", text:"I think every captain in the Ring wants to try. Pick your deck. We'll be waiting."}];
async function firstOpen(){ const s=SD(); if(s.seen) return; s.seen=1; save(); await playScene(INTRO,"art/bg/bg6_throne.webp","Crown Standoff"); renderHub(); }
document.addEventListener("click",async e=>{
  const v=e.target.closest("[data-stdvs]"); if(v){ if(!SD().seen) await firstOpen(); if(!SD().tut) openTutorial(); else openMatch(v.dataset.stdvs,+v.dataset.tier); return; }
  if(e.target.closest("[data-stdtut]")){ if(!SD().seen) await firstOpen(); openTutorial(); return; }
  if(e.target.closest("[data-stddeck]")){ if(!SD().seen) await firstOpen(); deckDialog(); return; }
  if(e.target.closest("[data-stdhelp]")){ const o=document.createElement("div"); o.id="std"; o.className="helponly"; document.body.appendChild(o); helpBox(); o.querySelector("#sdHx").onclick=()=>o.remove(); return; }
});
/* ---------- the guided first match ---------- */
function tutPick(){ const pool=POOL(), drawn=id=>!/^data:/.test(heroArt(id)||UNITS[id].figFull||"data:");
  const heroes=pool.filter(id=>drawn(id)&&!UNITS[id].minion).sort((a,b)=>(b===S.leader)-(a===S.leader));
  for(const A of heroes){ for(const m of cardMoves(A)){ if(m.kind!=="skill"||!m.combo||!m.power||m.shield||m.heal||moveCost(m)>4) continue;
      const B=heroes.find(b=>b!==A&&UNITS[b].chase&&UNITS[b].chase.on===m.combo); if(B) return {A,B,m}; } }
  return null; }
function tutSteps(T){ const nA=UNITS[T.A].name, nB=UNITS[T.B].name, st=STATE_NAME[T.m.combo], P=()=>G.pieces.find(q=>q.uid===T.pa), D=()=>G.pieces.find(q=>q.uid===T.du);
  const ci=f=>G.p.hand.findIndex(f), sumA=c=>c&&c.k==="sum"&&c.id===T.A, sumB=c=>c&&c.k==="sum"&&c.id===T.B, mvA=c=>c&&c.k==="mv"&&c.m===T.m;
  const card=f=>`.sd-hand .sd-card[data-ci="${ci(f)}"]`, tile=(x,y)=>isCrown(x,y)?`.sd-prop.crown[data-x="${x}"][data-y="${y}"]`:`.sd-tiles polygon[data-x="${x}"][data-y="${y}"]`;
  return [
   {t:`Welcome to Crown Standoff. You win by scoring points, and the gold platforms are the Crowns. Hold one at the start of your turn to score 1. Knocking out an enemy piece scores 1 too. First to ${WIN} wins.`,next:true},
   {t:`Your hand holds hero cards. The number in the corner is the ${WORLD.energyName} it costs. Tap ${esc(nA)}'s card.`,hi:()=>[card(sumA)],ok:(k,a)=>k==="card"&&sumA(G.p.hand[a]),done:()=>!!G.sel&&G.sel.ci===ci(sumA)},
   {t:`Heroes join on your two back rows. Put ${esc(nA)} on the glowing tile in front of the middle Crown.`,hi:()=>[tile(2,3)],ok:(k,a)=>(k==="tile"&&a.x===2&&a.y===3)||(k==="card"&&sumA(G.p.hand[a])),done:()=>{ const q=G.pieces.find(q=>q.id===T.A&&q.side==="p"); if(q) T.pa=q.uid; return !!q; }},
   {t:`${esc(nA)}'s skills and ultimate just joined your deck as cards. Now summon ${esc(nB)} on the tile to the left.`,hi:()=>[G.sel&&G.sel.ci===ci(sumB)?tile(1,3):card(sumB)],ok:(k,a)=>(k==="card"&&sumB(G.p.hand[a]))||(k==="tile"&&a.x===1&&a.y===3),done:()=>G.pieces.some(q=>q.id===T.B&&q.side==="p")},
   {t:`New pieces need a turn to get ready. Tap End Turn.`,hi:()=>["#sdEnd"],ok:k=>k==="end",done:()=>G.turn==="p"&&G.p.turns>=2,
     leave:()=>{ G.p.hand=G.p.hand.filter(c=>!(c.k==="mv"&&c.m===T.m)); G.p.hand.unshift({k:"mv",id:T.A,m:T.m,u:uidN(),pu:T.pa}); }},
   {t:`The enemy held the middle Crown at the start of their turn, so they scored 1. Knock them off. Tap ${esc(nA)}'s <b>${esc(T.m.name)}</b> card.`,hi:()=>[card(mvA)],ok:(k,a)=>k==="card"&&mvA(G.p.hand[a]),done:()=>!!G.sel&&G.sel.ci===ci(mvA)},
   {t:`Now tap the enemy on the Crown. ${esc(T.m.name)} leaves them <b>${st}</b>.`,hi:()=>[tile(2,2)],ok:(k,a)=>(k==="tile"&&a.x===2&&a.y===2)||(k==="card"&&mvA(G.p.hand[a])),done:()=>!D().alive},
   {t:`Chase! ${esc(nB)} was standing next to the ${st} enemy, so they followed up for free and knocked it out. That scores 1. Every hero has a Chase that reacts to one state, and chases can chain.`,next:true},
   {t:`Each piece can also step one tile per turn. Tap ${esc(nA)}, then the Crown in front of them.`,hi:()=>[G.sel&&G.sel.pu===T.pa?tile(2,2):`.sd-pc[data-pu="${T.pa}"] .sd-up`],ok:(k,a)=>k==="tile"&&((a.x===P().x&&a.y===P().y)||(a.x===2&&a.y===2)),done:()=>P().x===2&&P().y===2},
   {t:`Stay on it until your next turn and it scores. Tap End Turn.`,hi:()=>["#sdEnd"],ok:k=>k==="end",done:()=>G.turn==="p"&&G.p.turns>=3},
   {t:`You held the Crown: +1. ${WORLD.energyName} grows each turn, plus 1 for every Crown you hold. A piece can also strike for free: tap it, then a red enemy. Your captain's Command can be used once per match. You're ready.${SD().tut?"":" Finishing gives <b>+100 gold</b>."}`,next:true,last:true}]; }
function tutAllow(k,a){ const T=G.tut, s=T.steps[T.i]; return !!(s&&s.ok&&s.ok(k,a)); }
function tutTick(){ const T=G.tut, o=$s("std"); if(!o) return; let s=T.steps[T.i];
  if(s&&s.done&&s.done()){ if(s.leave) s.leave(); T.i++; setTimeout(render,0); return; }
  o.querySelectorAll(".sd-pulse").forEach(e=>e.classList.remove("sd-pulse"));
  let c=o.querySelector(".sd-coach"); if(!c){ c=document.createElement("div"); c.className="sd-coach"; o.querySelector(".sd-stage").appendChild(c); }
  if(!s||G.turn!=="p"||G.busy){ c.classList.add("hide"); return; } c.classList.remove("hide");
  const me=S.captain||"cap5", C=capOf(me)||{name:"Captain"};
  if(c.dataset.i!==String(T.i)){ c.dataset.i=T.i;
    c.innerHTML=`${capAvatar(me,"md")}<div class="tx"><small>${esc(C.name)} · ${T.i+1}/${T.steps.length}</small><p>${s.t}</p>
      <div class="bt">${s.next?`<button class="r2-cta" data-tnext><span>${s.last?"Finish":"Next"}</span></button>`:""}${s.last?"":`<button class="sd-skip" data-tskip>Skip tutorial</button>`}</div></div>`;
    const n=c.querySelector("[data-tnext]"); if(n) n.onclick=()=>{ if(s.last) return tutEnd(true); T.i++; render(); };
    const k=c.querySelector("[data-tskip]"); if(k) k.onclick=()=>tutEnd(false); }
  (s.hi?s.hi():[]).forEach(sel=>{ const e=o.querySelector(sel); if(e) e.classList.add("sd-pulse"); }); }
function tutEnd(done){ const s=SD(), first=done&&!s.tut; s.tut=1; if(first) S.gold+=100; save(); if(typeof refreshTop==="function") refreshTop();
  closeStd(true); if(typeof renderHub==="function") renderHub(); }
function openTutorial(){ const T=tutPick(); if(!T){ helpBox(); return; }
  openMatch(oppList()[0].id,0);
  const mins=POOL().filter(id=>UNITS[id].minion&&id!==T.A&&id!==T.B), D=mins.find(id=>!/^data:/.test(heroArt(id)||UNITS[id].figFull||"data:"))||mins[0]||T.B;
  G.tut=T; T.i=0; T.steps=tutSteps(T);
  G.p.deck=[]; G.p.hand=[{k:"sum",id:T.A,u:uidN()},{k:"sum",id:T.B,u:uidN()}]; G.p.leader=T.A; G.p.en=6;
  G.e.deck=[]; G.e.hand=[]; G.e.leader=null;
  const d=newPiece(D,"e",2,2); d.hp=d.max=20; d.tut=true; G.pieces.push(d); T.du=d.uid;
  render(); }
/* test hooks for local checks: STD.sim plays computer against computer */
function flipBoard(){ const g=G; [g.p,g.e]=[g.e,g.p]; g.pieces.forEach(q=>{ q.side=q.side==="p"?"e":"p"; q.y=N-1-q.y; }); g.turn=g.turn==="p"?"e":"p"; }
window.STD={ tut:openTutorial, tutPick, setWin:v=>WIN=v, open:openMatch, get G(){ return G; }, stats, oppDeck, myDeck, close:closeStd, cmd:CMD,
  async sim(n=20,tierE=1,tierP=1,cap){ const res={p:0,e:0,draw:0,rounds:[],pts:[],stall:0};
    for(let i=0;i<n;i++){ openMatch(cap||oppList()[0].id,tierE); const me=G; me.fast=true; me.sim=true; let guard=0;
      while(!me.over&&guard++<200){ if(me.turn==="p"){ flipBoard(); me._noEnd=true; me.tier=tierP; await aiTurn(); me._noEnd=false; me.tier=tierE; flipBoard(); if(!me.over) await endTurn("p"); } else await sleep(0); }
      if(guard>=200) res.stall++;
      res[me.winner||"draw"]++; res.rounds.push(me.round); res.pts.push(me.p.pts+"-"+me.e.pts); }
    closeStd(true); return res; } };
})();
