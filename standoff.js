/* =================================================================
   CROWN STANDOFF: the tactics card game, unlocked after the story.
   A 5x5 board. Each side builds a deck of 12 heroes and minions.
   Summoning a hero puts their skills and ultimate into your deck as cards.
   Hold the 3 Crown tiles in the middle row to score; first to 9 wins.
   Uses the main game's heroes, elements, chase states, captains and art.
================================================================= */
(function(){
const STD_CSS='body.std-on{overflow:hidden}\n#std{position:fixed;inset:0;z-index:5000;display:grid;grid-template:"top top" auto "stage side" minmax(0,1fr)/minmax(0,1fr) minmax(300px,360px);background:radial-gradient(120% 90% at 40% 45%,#2a2638 0%,#141220 55%,#08070d 100%);color:#fff;font-family:var(--U);-webkit-user-select:none;user-select:none;--A:52deg}\n#std.helponly{display:block;background:rgba(8,7,13,.6)}\n.sd-bg{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(115deg,rgba(255,255,255,.018) 0 2px,transparent 2px 22px)}\n.sd-top{grid-area:top;position:relative;z-index:3;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 14px;background:linear-gradient(#000c,#0000)}\n.sd-who{display:flex;align-items:center;gap:8px;min-width:0}\n.sd-who small{display:block;font:600 11px/1 var(--U);letter-spacing:.14em;text-transform:uppercase;color:#a9a4c4}\n.sd-who>div:not(.sd-pts)>b{display:block;font:400 19px/1 var(--H);text-transform:uppercase;letter-spacing:.03em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:150px}\n.sd-who.e>div:not(.sd-pts)>b{color:#ff8f7a}.sd-who.p>div:not(.sd-pts)>b{color:#8fd2ff}\n.sd-pts{display:flex;align-items:baseline;gap:1px;margin-left:4px;padding:3px 9px;background:#000;border:2px solid var(--y);transform:skewX(-12deg)}\n.sd-pts b{font:400 22px/1 var(--H);color:var(--y)}.sd-pts span{font:400 16px/1 var(--H);color:#a7a3c2}\n.sd-mini{display:flex;gap:8px;margin-left:6px;font:700 14px/1 var(--U);color:#c9c4e2}.sd-mini span{display:flex;align-items:center;gap:3px}\n.sd-mini .ico,.sd-en .ico{width:12px;height:12px}\n.sd-round{display:flex;align-items:center;gap:6px}\n.sd-round small{font:600 11px/1 var(--U);letter-spacing:.14em;text-transform:uppercase;color:#a9a4c4}\n.sd-round b{font:400 22px/1 var(--H);margin-right:6px}.sd-round b span{font-size:16px;color:#a7a3c2}\n.sd-x{width:32px;height:32px;padding:0;display:grid;place-items:center;background:#000;color:#fff;border:2px solid #fff4;font:800 17px/1 var(--U);cursor:pointer;transform:skewX(-10deg)}\n.sd-x .ico{width:14px;height:14px}.sd-x:hover{border-color:var(--y);color:var(--y)}\n.sd-coach{position:absolute;left:10px;right:10px;top:8px;z-index:40;display:flex;gap:10px;align-items:flex-start;max-width:560px;margin:0 auto;padding:10px 12px;background:rgba(8,7,13,.93);border:2px solid var(--y);box-shadow:0 8px 24px #000a;animation:sdCoach .25s ease}\n.sd-coach.hide{display:none}\n.sd-coach.low{top:auto;bottom:8px}\n.sd-coach.arrow{margin-right:14px}\n.sd-coach.arrow::after{content:"";position:absolute;right:-22px;bottom:14px;border:11px solid transparent;border-left:13px solid var(--y);filter:drop-shadow(0 0 6px var(--y));animation:sdNudge .7s infinite alternate}\n@keyframes sdNudge{to{transform:translateX(6px)}}\n.sd-score.sd-pulse{animation:sdPulseBox .8s infinite alternate}@keyframes sdPulseBox{to{box-shadow:0 0 0 2px var(--y),0 0 18px var(--y)}}\n@media (max-width:640px){.sd-coach.arrow{margin-right:auto}.sd-coach.arrow::after{right:auto;left:18%;bottom:-24px;border:11px solid transparent;border-top:13px solid var(--y);margin-left:-11px;animation:sdNudgeD .7s infinite alternate}@keyframes sdNudgeD{to{transform:translateY(6px)}}}\n.sd-coach .cap-av{flex:none}\n.sd-coach .tx{min-width:0;flex:1}\n.sd-coach small{display:block;font:700 12px/1 var(--U);letter-spacing:.14em;text-transform:uppercase;color:var(--y)}\n.sd-coach p{margin:4px 0 0;font:500 16px/1.35 var(--U);color:#eeeaf8}\n.sd-coach p b{color:#ffe08a}\n.sd-coach .bt{display:flex;gap:12px;align-items:center;justify-content:flex-end;margin-top:6px}\n.sd-coach .bt:empty{display:none}\n.sd-coach .r2-cta{padding:6px 18px;font-size:17px}\n.sd-back{margin-right:auto;padding:6px 14px;background:#000;border:1px solid #fff6;color:#fff;font:700 14px/1 var(--U);text-transform:uppercase;letter-spacing:.06em;cursor:pointer}.sd-back:hover{border-color:#fff}\n.sd-skip{background:none;border:0;color:#a9a4c4;font:600 14px var(--U);text-decoration:underline;cursor:pointer;padding:4px}\n@keyframes sdCoach{from{opacity:0;transform:translateY(-8px)}}\n.sd-card.sd-pulse,#sdEnd.sd-pulse{animation:sdPulseB .9s infinite alternate;z-index:2}\n@keyframes sdPulseB{from{box-shadow:0 0 0 2px #fff,0 0 8px #f2c13a88}to{box-shadow:0 0 0 4px #fff,0 0 24px #f2c13acc}}\n.sd-tiles polygon.sd-pulse{stroke:#fff!important;stroke-width:4!important;animation:sdPulseT .8s infinite alternate}\n@keyframes sdPulseT{from{fill:rgba(242,193,58,.15)}to{fill:rgba(242,193,58,.55)}}\n.sd-prop.crown.sd-pulse .hl{animation:sdPulseH .8s infinite alternate}\n@keyframes sdPulseH{from{box-shadow:inset 0 0 0 3px #fff;background:rgba(242,193,58,.12)}to{box-shadow:inset 0 0 0 5px #fff;background:rgba(242,193,58,.5)}}\n.sd-up.sd-pulse img{animation:sdPulseP .8s infinite alternate}\n.sd-score{display:flex;align-items:center;gap:8px;padding:3px 10px;background:#000c;border:2px solid #fff2;transform:skewX(-10deg);min-width:0}\n.sd-score .sc{display:flex;flex-direction:column;align-items:center;min-width:34px}.sd-score .sc small{font:700 10.5px/1 var(--U);letter-spacing:.12em;text-transform:uppercase;color:#a9a4c4}\n.sd-score .sc b{font:400 28px/1 var(--H)}.sd-score .sc.p b{color:#7fc4ff}.sd-score .sc.e b{color:#ff8f7a}\n.sd-score .mid{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:120px}.sd-score .mid small{font:700 10.5px/1 var(--U);letter-spacing:.14em;text-transform:uppercase;color:var(--y)}\n.sd-score .bars{position:relative;width:100%;height:8px;display:flex;justify-content:space-between;background:#ffffff14}.sd-score .bars i{display:block;height:100%;transition:width .4s}.sd-score .bars i.p{background:#3f8cff}.sd-score .bars i.e{background:#ff4a3a}\n.sd-score em{font:400 16px/1 var(--H);font-style:normal;text-transform:uppercase;letter-spacing:.06em;padding:2px 8px}.sd-score.p em{background:#3f8cff;color:#fff}.sd-score.e em{background:#ff4a3a;color:#fff}\n.sd-score.p{border-color:#3f8cff99}.sd-score.e{border-color:#ff4a3a99}\n.sd-score.bump-p .sc.p b,.sd-score.bump-e .sc.e b{animation:sdBump .8s ease}@keyframes sdBump{0%{transform:scale(1)}30%{transform:scale(1.7);color:#fff;text-shadow:0 0 12px var(--y)}100%{transform:scale(1)}}\n#std.turn-e .sd-stage{box-shadow:inset 0 0 0 3px #ff4a3a88,inset 0 0 40px #ff4a3a33}\n#std .sd-turn{display:grid;place-items:center;animation:sdTurn2 1.6s ease forwards}@keyframes sdTurn2{0%{opacity:0;transform:scale(1.15)}12%{opacity:1;transform:none}78%{opacity:1}100%{opacity:0}}.sd-turn>div{display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 40px;background:linear-gradient(90deg,transparent,#000d 20%,#000d 80%,transparent);width:100%}\n.sd-turn small{font:700 14px/1 var(--U);letter-spacing:.2em;color:#d5d1ea;text-shadow:none}.sd-turn b{font:400 clamp(34px,7vw,70px)/1 var(--H);color:#7fc4ff}.sd-turn.e b{color:#ff8f7a}.sd-turn span{font:600 15px var(--U);color:#d5d1ea;text-transform:none;text-shadow:none;letter-spacing:0}\n.sd-info .ic{float:right;font:700 12.5px/1.6 var(--U);color:#7fd0ff;letter-spacing:.04em}.sd-info p b{display:inline;margin:0;font:800 1em/inherit var(--U);text-transform:none;letter-spacing:0;color:#fff}.sd-info p.who{color:#a9a4c4}.sd-info p.tap{color:var(--y);font-weight:700}.sd-info p.tap:empty{display:none}.sd-info .et{display:inline;margin-right:6px;font-size:16px;color:#ff8f7a}\n.sd-info{max-height:38%;overflow:auto;scrollbar-width:thin}\n@media (max-width:640px){.sd-top{flex-wrap:wrap}.sd-score{order:3;flex-basis:100%;justify-content:center;transform:none;margin-top:4px}.sd-mini{display:none}}\n@media (max-height:520px) and (min-width:600px){.sd-score{padding:1px 8px;gap:6px}.sd-score .sc b{font-size:20px}.sd-score .mid{min-width:90px}.sd-score em{font-size:14px;padding:1px 6px}.sd-mini{display:none}.sd-info p{font-size:13px}}\n.sd-en.sd-pulse,#sdCmd.sd-pulse{animation:sdPulseB .9s infinite alternate;outline:2px solid #fff;outline-offset:3px}\n.sd-pc.lunge .sd-up{animation:sdLunge 1s ease}\n@keyframes sdLunge{0%{translate:0 0}35%{translate:var(--lx) var(--ly)}55%{translate:var(--lx) var(--ly)}100%{translate:0 0}}\n.sd-pc.lunge .sd-up img{filter:drop-shadow(0 0 3px #fff) drop-shadow(0 0 14px var(--y))!important}\n.sd-trail{position:absolute;z-index:6;height:6px;transform-origin:0 50%;pointer-events:none;background:linear-gradient(90deg,transparent,#ffe08a 30%,#fff 60%,transparent);border-radius:3px;box-shadow:0 0 14px #f2c13a;animation:sdTrail 1.1s ease forwards}\n@keyframes sdTrail{0%{opacity:0;clip-path:inset(0 100% 0 0)}30%{opacity:1;clip-path:inset(0 0 0 0)}100%{opacity:0}}\n@keyframes sdPulseP{from{filter:drop-shadow(0 0 2px #fff)}to{filter:drop-shadow(0 0 3px #fff) drop-shadow(0 0 12px var(--y))}}\n@media (max-height:520px) and (min-width:600px){.sd-coach{top:4px;left:6px;right:6px;padding:6px 8px;gap:8px}.sd-coach .cap-av{width:30px!important;height:30px!important}.sd-coach p{font-size:14px;line-height:1.25}.sd-coach .bt{margin-top:3px}.sd-coach .r2-cta{padding:4px 14px;font-size:16px}}\n.sd-stage{grid-area:stage;position:relative;overflow:hidden;min-height:0;background:radial-gradient(90% 90% at 50% 45%,#1d1a24,#07060b)}\n.sd-map{position:absolute;left:0;top:0}\n.sd-mapbg{position:absolute;inset:0;width:100%;height:100%;display:block;-webkit-mask-image:radial-gradient(closest-side,#000 82%,transparent 100%);mask-image:radial-gradient(closest-side,#000 82%,transparent 100%);-webkit-mask-size:110% 118%;mask-size:110% 118%;-webkit-mask-position:center;mask-position:center;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}\n.sd-tiles{position:absolute;inset:0;width:100%;height:100%;overflow:visible}\n.sd-tiles polygon{fill:rgba(0,0,0,0);stroke:rgba(255,255,255,.16);stroke-width:1.4;vector-effect:non-scaling-stroke;cursor:pointer;transition:fill .15s}\n.sd-tiles .home-p{fill:rgba(70,150,255,.08)}.sd-tiles .home-e{fill:rgba(255,80,60,.08)}.sd-tiles .wall{pointer-events:none;stroke:none}\n.sd-tiles .step{fill:rgba(89,182,255,.32);stroke:#7cc6ff;stroke-width:3}\n.sd-tiles .tgt{fill:rgba(255,90,74,.34);stroke:#ff6a5a;stroke-width:3}\n.sd-tiles .ally{fill:rgba(87,224,143,.3);stroke:#57e08f;stroke-width:3}\n.sd-tiles .place{fill:rgba(242,193,58,.3);stroke:#f2c13a;stroke-width:3;animation:sdPulse 1.1s infinite alternate}\n.sd-tiles .from{fill:rgba(255,255,255,.18);stroke:#fff;stroke-width:3}\n@keyframes sdPulse{to{fill-opacity:.55}}\n.sd-pieces{position:absolute;inset:0;pointer-events:none}\n.sd-prop{position:absolute;pointer-events:none}\n.sd-prop img{display:block;width:100%;height:auto}\n.sd-prop.wall img{filter:drop-shadow(calc(var(--t)*.1) calc(var(--t)*.05) calc(var(--t)*.06) rgba(0,0,0,.55))}\n.sd-prop.wall{transition:opacity .2s}.sd-prop.wall.behind{opacity:.68}\n.sd-prop.crown{pointer-events:auto;cursor:pointer}\n.sd-prop.crown img{filter:drop-shadow(calc(var(--t)*.06) calc(var(--t)*.04) calc(var(--t)*.05) rgba(0,0,0,.5)) drop-shadow(0 0 calc(var(--t)*.08) rgba(242,193,58,.35))}\n.sd-prop .hl{position:absolute;left:7%;right:7%;top:5%;height:calc(var(--ct)*100% - 9%);border-radius:6px;pointer-events:none}\n.sd-prop.step .hl{background:rgba(89,182,255,.3);box-shadow:inset 0 0 0 3px #7cc6ff}\n.sd-prop.tgt .hl{background:rgba(255,90,74,.32);box-shadow:inset 0 0 0 3px #ff6a5a}\n.sd-prop.ally .hl{background:rgba(87,224,143,.3);box-shadow:inset 0 0 0 3px #57e08f}\n.sd-prop.from .hl{background:rgba(255,255,255,.16);box-shadow:inset 0 0 0 3px #fff}\n.sd-pc{position:absolute;width:0;height:0;transition:left .26s ease,top .26s ease}\n.sd-base{position:absolute;left:calc(var(--pw)*-.34);top:calc(var(--pw)*-.12);width:calc(var(--pw)*.68);height:calc(var(--pw)*.24);border-radius:50%;background:radial-gradient(closest-side,var(--sc) 0 45%,transparent 78%);opacity:.85}\n.sd-pc.p{--sc:#3f8cff}.sd-pc.e{--sc:#ff4a3a}\n.sd-up{position:absolute;left:calc(var(--pw)*-.5);bottom:calc(var(--pw)*-.03);width:var(--pw);height:calc(var(--pw)*1.35);cursor:pointer;touch-action:none;pointer-events:auto}\n.sd-up img{position:absolute;left:0;bottom:0;width:100%;height:100%;object-fit:contain;object-position:50% 100%;filter:drop-shadow(0 0 1px #000) drop-shadow(0 3px 3px #0008);transform-origin:50% 100%}\n.sd-up img.fl{transform:scaleX(-1)}\n.sd-pc.sel .sd-up img{filter:drop-shadow(0 0 2px #fff) drop-shadow(0 0 6px var(--y))}\n.sd-pc.tgt .sd-up img{filter:drop-shadow(0 0 2px #fff) drop-shadow(0 0 7px #ff5a4a)}\n.sd-pc.tired .sd-up img{filter:grayscale(.6) brightness(.8) drop-shadow(0 3px 3px #0008)}\n.sd-bar{position:absolute;left:6%;right:6%;top:-4px;height:7px;background:#000;border:1px solid #000;box-shadow:0 0 0 1px #fff3}\n.sd-bar i{position:absolute;left:0;top:0;bottom:0;background:var(--sc)}\n.sd-pc.e .sd-bar i{background:#ff5a4a}.sd-pc.p .sd-bar i{background:#4fd18a}\n.sd-bar em{position:absolute;right:-2px;top:-15px;font:800 italic 14px/1 var(--U);color:#fff;text-shadow:0 1px 2px #000,0 0 3px #000}\n.sd-tags{position:absolute;left:12%;top:-18px;display:flex;gap:2px}\n.sd-acts{position:absolute;left:50%;top:6px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:2px;pointer-events:auto;z-index:2}\n.sd-acts .ar,.sd-acts .sr{display:flex;gap:3px}\n.sd-kit{position:absolute;z-index:35;width:190px;padding:6px;background:rgba(10,9,16,.95);border:2px solid var(--y);box-shadow:0 8px 22px #000b;display:flex;flex-direction:column;gap:4px;animation:sdCoach .18s ease}\n.sd-kit .kh{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:0 2px}\n.sd-kit .kh{cursor:grab;touch-action:none}.sd-kit.drag{cursor:grabbing;box-shadow:0 12px 30px #000e;opacity:.96}.sd-kit.drag,.sd-kit.drag *{cursor:grabbing}\n.sd-kit .kg{flex:none;width:12px;height:20px;opacity:.7;background:radial-gradient(circle,#fff 1.3px,transparent 1.6px) 0 0/6px 6px}\n.sd-kit:not(.wide) .kh{flex-wrap:wrap;row-gap:4px}.sd-kit:not(.wide) .kh .kx{order:1}.sd-kit:not(.wide) .kh .sd-chz{order:2}\n.sd-kit .kh b{flex:1 1 60px;min-width:0;font:400 17px/1 var(--H);text-transform:uppercase;letter-spacing:.03em;color:var(--y);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.sd-kit .kx{width:24px;height:24px;display:grid;place-items:center;padding:0;background:#000;border:1px solid #fff4;color:#fff;cursor:pointer}\n.sd-kit .kx .ico{width:12px;height:12px}\n.sd-kit .kr{display:flex;align-items:center;gap:7px;width:100%;padding:5px 6px;text-align:left;background:#1c1a28;border:1px solid #ffffff22;color:#fff;cursor:pointer;font-family:var(--U)}\n.sd-kit .kr:hover{border-color:#fff8}\n.sd-kit .kr.on{background:#3a2f10;border-color:var(--y);box-shadow:inset 0 0 0 1px var(--y)}\n.sd-kit .kr.dis .kt b{color:#b7b2cc}\n.sd-kit .kr.out{opacity:.5;cursor:default}\n.sd-kit .kr.ult{border-left:3px solid #c98bff}\n.sd-kit .kc{flex:none;width:24px;height:24px;display:grid;place-items:center;border-radius:50%;background:#000;border:2px solid var(--y);color:var(--y);font:400 17px/1 var(--H)}\n.sd-kit .kc.free{border-color:#8fd2ff;color:#8fd2ff}\n.sd-kit .kt{min-width:0;display:flex;flex-direction:column;gap:2px}\n.sd-kit .kt b{font:800 16px/1.1 var(--U);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.sd-kit .kt small{font:600 14px/1.15 var(--U);color:#c9c4e2}\n.sd-kit .kt em{font:700 13px/1.1 var(--U);font-style:normal;color:#ff9b8a}\n.sd-kit.dock{right:auto}\n.sd-kit.wide{width:auto!important;right:4px;z-index:60;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4px}\n.sd-kit .kr{min-width:0}\n.sd-kit.wide .kh{grid-column:1/-1}\n.sd-kit.wide .kn{grid-column:1/-1}\n.sd-kit.wide .kt small,.sd-kit.wide .kt em{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#std.kitw .sd-info{visibility:hidden}\n.sd-kit .kn em{font-style:normal;font-weight:800;color:#ff9b8a}\n.sd-kit .kn{margin:0;padding:0 2px;font:600 14px/1.25 var(--U);color:#c9c4e2}\n@media (max-height:520px){.sd-kit .kt small,.sd-kit .kt em{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sd-kit .kr.dis:not(.on) .kt small{display:none}.sd-kit .kh b{max-width:110px}}\n@media (max-height:380px){.sd-kit{width:148px!important}}\n@media (max-height:520px){.sd-kit{width:160px;padding:4px;gap:3px}.sd-kit .kh b{font-size:16px}.sd-kit .kr{padding:3px 5px}.sd-kit .kt b{font-size:15px}.sd-kit .kt small{font-size:12.5px}.sd-kit .kt em{font-size:12.5px}.sd-kit .kc{width:20px;height:20px;font-size:16px}.sd-kit .kx{width:20px;height:20px}}\n.sd-acts .stt{color:#fff;font-weight:900}\n.sd-acts .stt.knockdown{background:#c2561f}\n.sd-acts .stt.stagger{background:#7a4fc4}\n.sd-acts .stt.launch{background:#1b8fba}\n.sd-acts .stt.shield{background:#2d5f9e;color:#dff0ff}.sd-acts span{cursor:help}.sd-acts.sd-pulse{outline:2px solid var(--y);outline-offset:2px;animation:sdPulseBox .8s infinite alternate}\n.sd-tipb{position:absolute;z-index:45;width:210px;padding:8px 10px;background:rgba(8,7,13,.96);border:2px solid var(--y);box-shadow:0 6px 18px #000b;pointer-events:none;animation:sdCoach .2s ease}.sd-tipb small{display:block;font:700 11px/1 var(--U);letter-spacing:.12em;text-transform:uppercase;color:#a9a4c4}.sd-tipb b{display:block;margin:3px 0 2px;font:400 17px/1 var(--H);text-transform:uppercase;color:var(--y)}.sd-tipb.moved b,.sd-tipb.acted b{color:#b9b4cc}.sd-tipb.done b{color:#9be39b}\n.sd-tipb.itm{border-color:var(--ic);width:230px;z-index:70}.sd-tipb.itm b{color:var(--ic)}.sd-tipb.itm .tk{margin-top:4px;color:#a9a4c4;font-size:12.5px}.sd-tipb.wait b{color:#a9d8ff}.sd-tipb p{margin:0;font:500 14.5px/1.3 var(--U);color:#e4e0f4}#std .sd-tipb{display:block!important;text-align:left}#std .sd-tipb>*{display:block!important;width:auto!important;float:none!important}\n@media (max-height:520px),(max-width:640px){.sd-tipb{width:180px;padding:6px 8px}.sd-tipb p{font-size:13px}}.sd-acts:empty{display:none}\n.sd-acts span{display:flex;align-items:center;gap:2px;padding:1px 4px 1px 3px;font:800 11px/1.2 var(--U);text-transform:uppercase;letter-spacing:.03em;white-space:nowrap;border:1px solid #000;box-shadow:0 1px 3px #000a}\n.sd-acts svg{width:9px;height:9px;fill:currentColor}\n.sd-acts .ok{background:#f2c13a;color:#1a1408}.sd-acts .used{background:#2a2734e6;color:#8d88a4;text-decoration:line-through}.sd-acts .done{background:#2a2734e6;color:#9be39b}.sd-acts .wait{background:#2a2734e6;color:#a9d8ff}\n@media (max-height:520px),(max-width:640px){.sd-acts span{font-size:9.5px;padding:0 3px 0 2px}.sd-acts svg{width:7px;height:7px}}\n.sd-tags span{font:800 10px/1 var(--U);padding:2px 3px;background:#000;color:#fff;border:1px solid #fff5}\n.sd-tags .ld{border-color:var(--y);color:var(--y);padding:1px 2px}.sd-tags .ld svg,.sd-tags .ld .ico{width:9px;height:9px}\n#std svg.cr,#sdDeck svg.cr,.sd-entry svg.cr{fill:currentColor;width:11px;height:11px;flex:none}.sd-card small svg.cr{fill:var(--y)}.sd-tags .ld{display:grid;place-items:center;width:15px;height:13px}\n.sd-tags .knockdown{background:#7a3f1b}.sd-tags .stagger{background:#5b3a8f}.sd-tags .launch{background:#1f6f8f}\n.sd-pc.hop .sd-up img{animation:sdHop .3s ease}\n@keyframes sdHop{40%{transform:translateY(-14%)}}\n.sd-pc.drop .sd-up img{animation:sdDrop .42s cubic-bezier(.3,1.4,.6,1)}\n@keyframes sdDrop{0%{transform:translateY(-60%);opacity:0}100%{transform:none;opacity:1}}\n.sd-pc.hit .sd-up img{animation:sdHit .45s}\n@keyframes sdHit{0%,100%{translate:0}20%{translate:-6% 0;filter:brightness(2.2)}40%{translate:5% 0}60%{translate:-3% 0;filter:brightness(1.6)}}\n.sd-pc.dead .sd-up{transition:opacity .8s ease .15s;opacity:0}.sd-pc.dead .sd-up img{transition:transform .5s ease;transform:rotate(75deg) translateY(10%)}.sd-pc.dead .sd-base{opacity:0;transition:opacity .4s}\n.sd-num{position:absolute;left:50%;top:15%;transform:translateX(-50%);font:400 calc(var(--t)*.4)/1 var(--H);color:#fff;text-shadow:0 2px 0 #000,0 0 6px #000;animation:sdNum 1s ease forwards;pointer-events:none;z-index:3}\n.sd-num.hit{color:#ffdf5a}.sd-num.heal{color:#7dffad}.sd-num.shield{color:#9fd6ff}.sd-num.crown{color:var(--y)}\n@keyframes sdNum{0%{opacity:0;margin-top:10px}15%{opacity:1}100%{opacity:0;margin-top:-34px}}\n.sd-log{position:absolute;left:12px;bottom:10px;z-index:2;max-width:min(360px,60%);pointer-events:none}\n.sd-log p{margin:2px 0;font:600 14px/1.25 var(--U);color:#cfcae6;text-shadow:0 1px 2px #000}.sd-log p.e{color:#ffb3a6}.sd-log p.p{color:#b8e3ff}\n.sd-side{grid-area:side;position:relative;z-index:3;display:flex;flex-direction:column;gap:8px;min-height:0;padding:8px 12px 12px 4px}\n.sd-info{flex:none;padding:8px 10px;background:#0009;border-left:3px solid var(--y);min-height:44px}\n.sd-info b{display:block;font:400 18.5px/1.1 var(--H);text-transform:uppercase;letter-spacing:.03em}\n.sd-info p{margin:3px 0 0;font:500 14.5px/1.3 var(--U);color:#d5d1ea}\n.sd-hand{flex:1;min-height:0;overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:8px;align-content:start;padding:2px 2px 4px;scrollbar-width:thin}\n.sd-empty{color:#a7a3c2;font:600 15px var(--U);grid-column:1/-1}\n.sd-card{position:relative;display:flex;flex-direction:column;align-items:stretch;padding:5px;background:linear-gradient(160deg,#25212f,#15131d);border:2px solid color-mix(in srgb,var(--ec) 70%,#000);color:#fff;text-align:left;cursor:pointer;transition:transform .12s,box-shadow .12s;min-width:0;overflow:hidden}\n.sd-card:hover{transform:translateY(-2px)}\n.sd-card.on{border-color:var(--y);box-shadow:0 0 0 2px var(--y),0 6px 16px #f2c13a55;transform:translateY(-3px)}\n.sd-card.dis{opacity:.45;filter:grayscale(.5)}\n.sd-card.dis:has(.sd-why){opacity:.8}.sd-card.dis:has(.sd-why) .sd-art{opacity:.55}\n.sd-why{position:absolute;left:30px;right:4px;top:7px;padding:2px 3px;background:#c8281ee6;color:#fff;font:800 12px/1.15 var(--U);font-style:normal;text-align:center;text-transform:uppercase;letter-spacing:.03em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transform:skewX(-8deg)}\n.sd-info p.no{color:#ff9a8a;font-weight:700}\n.sd-en span.full{color:#ff9a8a;font-weight:800}\n.sd-card.mv{background:linear-gradient(160deg,#1d2433,#11141d)}\n.sd-card.mv.ult{border-color:#f2c13a;background:linear-gradient(160deg,#3a2c12,#16110a)}\n.sd-cost{position:absolute;left:3px;top:3px;z-index:2;width:22px;height:22px;display:grid;place-items:center;background:#000;border:2px solid #7fd0ff;border-radius:50%;font:400 17px/1 var(--H);color:#7fd0ff}\n.sd-card.sum .sd-cost{border-color:var(--y);color:var(--y)}\n.sd-art{position:relative;display:block;aspect-ratio:1/.78;overflow:hidden;background:color-mix(in srgb,var(--ec) 35%,#000)}\n.sd-art .sd-mart{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 40%}\n.sd-art .r2-face{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;margin:0!important;border:0!important}\n.sd-shape{position:absolute;right:3px;bottom:3px;width:20px;height:20px;padding:2px;background:#000c;border:1px solid #fff4}\n.sd-shape svg{display:block;width:100%;height:100%;fill:#ff8a6a}\n.sd-tiles .reach{fill:rgba(255,79,216,.26);stroke:#ff8ae8;stroke-width:2.5}\n.sd-chz{display:inline-block;vertical-align:middle;margin:0 4px;padding:2px 8px;border-radius:4px;font:800 13px/1.2 var(--fd,inherit);letter-spacing:.03em;text-transform:uppercase;color:#fff;background:#c2561f;box-shadow:0 0 0 1.5px rgba(255,255,255,.35) inset;white-space:nowrap}\n.sd-chz.stagger{background:#7a4fc4}.sd-chz.launch{background:#1b8fba}\n.sd-kit .kh .sd-chz{margin:0 auto 0 6px;font-size:11.5px;padding:2px 6px}\n.sd-tiles .thr{fill:rgba(255,79,216,.24);stroke:#ff8ae8;stroke-width:2}\n.sd-tiles .mvr{fill:rgba(64,118,255,.36);stroke:#7fa6ff;stroke-width:2}\n.sd-prop.thr .hl{background:rgba(255,79,216,.26);box-shadow:inset 0 0 0 2px #ff8ae8}\n.sd-prop.mvr .hl{background:rgba(64,118,255,.34);box-shadow:inset 0 0 0 2px #7fa6ff}\n.sd-prop.reach .hl{background:rgba(255,79,216,.26);box-shadow:inset 0 0 0 2px #ff8ae8}\n.sd-art:has(.sd-noart) .sd-shape{display:none}\n.sd-noart{position:absolute;inset:0;display:flex;align-items:center;gap:6%;padding:6% 7%;background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--ec) 22%,#0c0b12) 0 7px,color-mix(in srgb,var(--ec) 12%,#0c0b12) 7px 14px);box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--ec) 80%,#000),inset 0 0 0 4px #0009}\n.sd-noart.ult{box-shadow:inset 0 0 0 2px #f2c13a,inset 0 0 0 4px #0009,inset 0 0 18px #f2c13a55}\n.sd-noart .na-face{position:absolute;right:5%;top:7%;width:30%;aspect-ratio:1;border-radius:50%;overflow:hidden;border:2px solid color-mix(in srgb,var(--ec) 80%,#000);opacity:.9}\n.sd-noart .na-face .r2-face{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;margin:0!important;border:0!important}\n.sd-noart .na-shape{flex:none;width:38%;aspect-ratio:1;padding:4%;background:#000b;border:1px solid #fff3}\n.sd-noart .na-shape svg{display:block;width:100%;height:100%;fill:#ff8a6a}\n.sd-noart.ult .na-shape svg{fill:#f2c13a}\n.sd-noart .na-tx{display:flex;flex-direction:column;gap:1px;min-width:0;padding-top:30%}\n.sd-card .sd-noart .na-shape{margin-top:14%}\n@media (max-height:520px),(max-width:640px){.sd-why{top:3px;font-size:10px;padding:1px 2px}.sd-noart .na-tx b{font-size:12.5px}.sd-noart .na-tx em{font-size:9.5px}}\n.sd-noart .na-tx b{font:400 15px/1 var(--H);text-transform:uppercase;color:#fff;margin:0!important}\n.sd-noart .na-tx em{font:700 10.5px/1.1 var(--U);font-style:normal;color:#d5d1ea;white-space:nowrap}\n.sd-noart .na-tx u{text-decoration:none;font:800 9.5px/1.2 var(--U);color:#ffd58a;text-transform:uppercase;white-space:nowrap}\n.sd-card b{display:block;margin-top:4px;font:400 16px/1.05 var(--H);text-transform:uppercase;letter-spacing:.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.sd-card small{display:flex;align-items:center;gap:3px;margin-top:2px;font:700 12px/1.1 var(--U);color:#bdb8d6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.sd-card small .ico,.sd-card small svg{width:10px;height:10px;flex:none}\n.sd-card.foil::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 20%,rgba(255,255,255,.28) 35%,rgba(120,220,255,.25) 45%,rgba(255,120,220,.22) 55%,transparent 70%);background-size:250% 100%;animation:sdFoil 3.5s linear infinite;mix-blend-mode:screen}\n@keyframes sdFoil{from{background-position:120% 0}to{background-position:-120% 0}}\n.sd-me{flex:none;display:grid;grid-template-columns:auto 1fr;grid-template-areas:"who en" "cmd end";gap:6px 8px;align-items:center}\n.sd-me .sd-who{grid-area:who}.sd-en{grid-area:en;justify-self:end;display:flex;align-items:baseline;gap:5px}\n.sd-en small{font:600 13px/1 var(--U);letter-spacing:.14em;text-transform:uppercase;color:#a9a4c4}.sd-en b{font:400 36px/1 var(--H);color:#7fd0ff}.sd-en span{font:800 20px var(--U);color:#fff;margin-left:8px;letter-spacing:.02em}\n.sd-cmd{grid-area:cmd;display:flex;flex-direction:column;align-items:flex-start;padding:5px 10px;background:#000;border:2px solid #b48cff;color:#fff;cursor:pointer;transform:skewX(-10deg);text-align:left;min-width:0}\n.sd-cmd small{font:600 10.5px/1 var(--U);letter-spacing:.12em;text-transform:uppercase;color:#c9b6ff}.sd-cmd b{font:400 16px/1.1 var(--H);text-transform:uppercase;white-space:nowrap}\n.sd-cmd.used,.sd-cmd:disabled{opacity:.4;cursor:default}\n.sd-end{grid-area:end;height:44px;background:var(--y);color:#000;border:0;font:400 20px/1 var(--H);letter-spacing:.04em;text-transform:uppercase;transform:skewX(-10deg);cursor:pointer;box-shadow:4px 4px 0 #000}\n.sd-end:disabled{background:#3a3648;color:#a7a3c2;box-shadow:none;cursor:default}\n.sd-ban{position:absolute;left:0;right:0;top:38%;z-index:20;display:flex;flex-direction:column;align-items:center;pointer-events:none;animation:sdBan 1.1s ease forwards}\n.sd-ban b{padding:6px 26px;background:#000d;border-top:3px solid #59b6ff;border-bottom:3px solid #59b6ff;font:400 clamp(22px,4vw,40px)/1 var(--H);text-transform:uppercase;letter-spacing:.04em;transform:skewX(-10deg)}\n.sd-ban small{font:700 14px/1 var(--U);letter-spacing:.16em;text-transform:uppercase;color:#d5d1ea;margin-bottom:4px;text-shadow:0 1px 3px #000}\n.sd-ban.e b{border-color:#ff5a4a}.sd-ban.big b{font-size:clamp(28px,5.5vw,56px);border-color:var(--y);color:var(--y)}\n.sd-ban.chase{top:28%}.sd-ban.chase b{font-size:clamp(18px,3vw,28px);border-color:#f2c13a;color:#ffe08a}\n@keyframes sdBan{0%{opacity:0;transform:translateX(-40px)}15%{opacity:1;transform:none}80%{opacity:1}100%{opacity:0;transform:translateX(30px)}}\n.sd-turn{position:absolute;inset:0;z-index:20;display:grid;place-items:center;font:400 clamp(34px,7vw,70px)/1 var(--H);color:var(--y);text-transform:uppercase;text-shadow:0 4px 0 #000,0 0 30px #000;pointer-events:none;animation:sdTurn .9s ease forwards}\n@keyframes sdTurn{0%{opacity:0;transform:scale(1.3)}20%{opacity:1;transform:none}75%{opacity:1}100%{opacity:0}}\n.sd-flip{position:absolute;inset:0;z-index:25;display:grid;place-items:center;background:#000a;perspective:900px;pointer-events:none}\n.sd-fc{position:relative;width:min(220px,40vw);aspect-ratio:3/4;transform-style:preserve-3d;animation:sdFlip 1.5s ease forwards}\n.sd-fc .f{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;background:linear-gradient(160deg,#2a2438,#100e16);border:3px solid var(--y);overflow:hidden}\n.sd-fc .f.a .r2-face{position:absolute!important;inset:0!important;width:100%!important;height:100%!important}\n.sd-fc .f.b{transform:rotateY(180deg);background:radial-gradient(circle at 50% 40%,#5a3b10,#100e16)}\n.sd-fc .f.b img{position:absolute;inset:4% 0 14%;width:100%;height:82%;object-fit:contain}\n.sd-fc .f b{position:relative;z-index:2;width:100%;padding:6px;text-align:center;background:#000c;font:400 18px/1 var(--H);text-transform:uppercase;color:var(--y)}\n@keyframes sdFlip{0%{transform:scale(.6) rotateY(0)}25%{transform:scale(1) rotateY(0)}55%{transform:rotateY(180deg)}85%{transform:rotateY(180deg)}100%{transform:rotateY(180deg) scale(1.08);opacity:0}}\n.sd-over{position:absolute;inset:0;z-index:30;display:grid;place-items:center;padding:14px;background:rgba(5,4,10,.78);overflow:auto}\n#sdDeck.sd-over{position:fixed;z-index:5100}\n.sd-ob{position:relative;width:min(440px,100%);max-height:100%;overflow:auto;padding:18px 20px;background:linear-gradient(160deg,#1f1b29,#0e0c14);border:2px solid #fff2;border-top:4px solid var(--y);text-align:center}\n.sd-ob.wide{width:min(900px,100%);text-align:left}\n.sd-ob h2{margin:2px 0 6px;font:400 clamp(30px,5vw,46px)/1 var(--H);text-transform:uppercase;letter-spacing:.03em}\n.sd-ob>small{font:700 12.5px/1 var(--U);letter-spacing:.16em;text-transform:uppercase;color:#a9a4c4}\n.sd-over.win h2{color:var(--y)}.sd-over.lose h2{color:#ff8f7a}\n.sd-ob .sc{margin:0 0 8px;font:400 30px/1 var(--H)}\n.sd-oq{display:flex;align-items:center;gap:10px;margin:8px auto;max-width:340px;text-align:left;padding:8px;background:#0007}\n.sd-oq b{display:block;font:400 17px/1 var(--H);text-transform:uppercase}.sd-oq span{font:500 15px/1.3 var(--U);color:#d5d1ea}\n.sd-ob .rw{display:flex;align-items:center;justify-content:center;gap:6px;margin:6px 0;font:700 16px var(--U);color:var(--y)}.sd-ob .rw .ico{width:16px;height:16px}\n.sd-ob ul{margin:6px 0 10px;padding-left:18px;text-align:left}.sd-ob li{margin:5px 0;font:500 15.5px/1.35 var(--U);color:#dcd8ee}\n.sd-ob .hint{margin:0 0 10px;font:600 15px var(--U);color:#bdb8d6}\n.sd-ob-b{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px}\n.sd-x.close{position:absolute;right:10px;top:10px}\n.sd-dk{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px}\n.sd-dc{position:relative}\n.sd-dc .pick{width:100%;display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px;background:#16131e;border:2px solid #fff1;color:#fff;cursor:pointer;opacity:.55}\n.sd-dc.on .pick{opacity:1;border-color:var(--ec);box-shadow:inset 0 0 0 1px var(--ec)}\n.sd-dc .pick .r2-face{width:58px!important;height:58px!important}\n.sd-dc .pick b{font:400 16px/1 var(--H);text-transform:uppercase;text-align:center}.sd-dc .pick small{font:600 12px var(--U);color:#bdb8d6}\n.sd-dc .ld{position:absolute;right:4px;top:4px;width:24px;height:24px;padding:0;display:grid;place-items:center;background:#000;border:1px solid #fff4;color:#777;cursor:pointer}\n.sd-dc .ld.on{border-color:var(--y);color:var(--y);background:#3a2c08}.sd-dc .ld svg,.sd-dc .ld .ico{width:13px;height:13px}\n.sd-entry{margin:0 0 14px;padding:14px 16px;background:linear-gradient(120deg,#2a2112,#16131e 60%);border:2px solid #f2c13a55;border-left:4px solid var(--y)}\n.sd-entry.new{box-shadow:0 0 0 2px #f2c13a,0 0 22px #f2c13a55}\n.sd-entry.lock{display:flex;gap:12px;align-items:center;opacity:.75;border-color:#fff2;border-left-color:#777;background:#15131c}\n.sd-eic{width:40px;height:40px;display:grid;place-items:center;background:#000;border:1px solid #fff3}.sd-eic .ico{width:20px;height:20px}\n.sd-entry small{font:700 12.5px/1 var(--U);letter-spacing:.16em;text-transform:uppercase;color:var(--y)}\n.sd-entry b{display:block;margin:3px 0 2px;font:400 26px/1 var(--H);text-transform:uppercase;letter-spacing:.03em}\n.sd-entry p{margin:0;font:500 15.5px/1.35 var(--U);color:#d5d1ea}\n.sd-eh{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap}\n.sd-eb{display:flex;gap:8px;flex-wrap:wrap}\n.sd-opps{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px;margin-top:12px}\n.sd-op{display:flex;align-items:center;gap:8px;padding:6px 8px;background:#0008;border:1px solid #fff2;color:#fff;cursor:pointer;text-align:left;min-width:0}\n.sd-op:hover{border-color:var(--y)}\n.sdt{display:flex;flex-direction:column;gap:14px}\n.sdt-hero{display:flex;gap:16px;justify-content:space-between;align-items:stretch;padding:18px 20px;background:linear-gradient(120deg,#2a2112,#16131e 65%);border:2px solid #f2c13a55;border-left:5px solid var(--y)}\n.sdt-hero.new{box-shadow:0 0 0 2px #f2c13a,0 0 22px #f2c13a55}\n.sdt-hx{min-width:0}.sdt-hx small{font:700 12.5px/1 var(--U);letter-spacing:.16em;text-transform:uppercase;color:var(--y)}\n.sdt-hx>b{display:block;margin:4px 0;font:400 clamp(28px,4vw,42px)/1 var(--H);text-transform:uppercase;letter-spacing:.03em}\n.sdt-hx p{margin:0;max-width:560px;font:500 16px/1.4 var(--U);color:#d5d1ea}\n.sdt-hb{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-top:14px}\n.sd-play.big{padding:12px 34px;font-size:24px;box-shadow:0 0 20px #f2c13a55}.sd-play.big svg,.sd-play.big .ico{width:19px;height:19px}\n.sdt-next{font:600 15px var(--U);color:#bdb8d6}.sdt-next b{color:#fff}\n.sdt-side{display:flex;flex-direction:column;gap:8px;align-items:stretch;min-width:150px}\n.sdt-rec{margin-top:auto;padding:8px 10px;background:#0007;text-align:center}.sdt-rec b{display:block;font:400 26px/1 var(--H);color:var(--y)}.sdt-rec small{font:600 12.5px var(--U);color:#bdb8d6;letter-spacing:.06em;text-transform:uppercase}\n.sdt-opps{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}\n.sdt-op{position:relative;display:flex;align-items:center;gap:12px;padding:10px 44px 10px 12px;background:linear-gradient(120deg,#1d1a27,#121019);border:1px solid #fff2;border-left:3px solid #fff3;color:#fff;cursor:pointer;text-align:left;min-width:0}\n.sdt-op:hover{border-color:var(--y)}.sdt-op.won{border-left-color:#57e08f}\n.sdt-op.t0{border-left-color:#57c987}.sdt-op.t1{border-left-color:#f2c13a}.sdt-op.t2{border-left-color:#ff6a5a}\n.sdt-op .cap-av{flex:none;width:52px;height:52px}\n.sdt-oi{min-width:0}.sdt-oi b{display:block;font:400 21px/1 var(--H);text-transform:uppercase}\n.sdt-oi small{display:block;margin-top:3px;font:700 14px var(--U)}.sdt-op.t0 small{color:#7fe3a0}.sdt-op.t1 small{color:#ffd166}.sdt-op.t2 small{color:#ff8a7a}\n.sdt-oi em{display:block;margin-top:2px;font:600 italic 14px var(--U);color:#c9b6ff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.sdt-op .sd-go{position:absolute;right:12px;top:50%;transform:translateY(-50%);display:grid;place-items:center;width:26px;height:26px;background:#fff1;border-radius:50%;color:var(--y)}\n.sdt-op .sd-go svg,.sdt-op .sd-go .ico{width:12px;height:12px;fill:currentColor}.sdt-op:hover .sd-go{background:var(--y);color:#15131c}\n.sdt-deck{padding:12px 14px;background:#0006;border:1px solid #fff1}\n.sdt-dh{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;font:600 16px var(--U);color:#d5d1ea}.sdt-dh b{color:#fff}\n.sdt-dh .sd-play svg,.sdt-dh .sd-play .ico{fill:none;stroke:currentColor}\n.sdt-dl{display:grid;grid-template-columns:repeat(auto-fill,minmax(74px,1fr));gap:8px}\n.sdt-dc{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;padding:5px;background:#16131e;border:1px solid color-mix(in srgb,var(--ec) 60%,#000)}\n.sdt-dc.ld{border-color:var(--y);box-shadow:inset 0 0 0 1px var(--y)}\n.sdt-dc .r2-face{width:52px!important;height:52px!important}\n.sdt-dc small{max-width:100%;font:400 14px/1 var(--H);text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n@media (max-width:640px){.sdt-hero{flex-direction:column}.sdt-side{flex-direction:row;flex-wrap:wrap}.sdt-rec{margin:0 0 0 auto}.sdt-opps{grid-template-columns:1fr}}\n@media (min-width:1500px) and (min-height:600px){.r2.sdt{zoom:1.15}}\n@media (min-width:1800px) and (min-height:600px){.r2.sdt{zoom:1.3}}\n@media (min-width:2300px) and (min-height:800px){.r2.sdt{zoom:1.5}}\n@media (max-width:760px){#nav button[data-tab]{font-size:10.5px!important;letter-spacing:0!important;padding-left:0!important;padding-right:0!important;min-width:0}}\n@media (max-height:520px) and (min-width:600px){.sdt-hero{padding:12px 14px}.sdt-hx>b{font-size:28px}.sd-play.big{padding:9px 24px;font-size:19px}.sdt-opps{grid-template-columns:repeat(auto-fill,minmax(200px,1fr))}.sdt-op .cap-av{width:40px;height:40px}}\n.sd-play{display:inline-flex;align-items:center;gap:7px;padding:9px 22px;background:var(--y);color:#15131c;border:0;cursor:pointer;font:400 18px/1 var(--H);text-transform:uppercase;letter-spacing:.04em;clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%)}\n.sd-play:hover{filter:brightness(1.1)}\n.sd-play svg,.sd-play .ico{width:15px;height:15px;fill:currentColor}\n.sd-pick{margin:12px 0 -4px;font:700 12.5px/1 var(--U);letter-spacing:.16em;text-transform:uppercase;color:#bdb8d6}\n.sd-op{position:relative;padding-right:36px}\n.sd-op .sd-go{position:absolute;right:8px;top:50%;transform:translateY(-50%);display:grid;place-items:center;width:22px;height:22px;background:#fff1;border-radius:50%;color:var(--y)}\n.sd-op .sd-go svg,.sd-op .sd-go .ico{width:11px;height:11px;fill:currentColor}\n.sd-op:hover .sd-go{background:var(--y);color:#15131c}\n.sd-op.t0 small{color:#7fe3a0}.sd-op.t1 small{color:#ffd166}.sd-op.t2 small{color:#ff8a7a}.sd-op.won{border-color:#57e08f66}\n.sd-op span{min-width:0}.sd-op b{display:block;margin:0;font:400 18.5px/1 var(--H);text-transform:uppercase}\n.sd-op small{display:block;font:600 12.5px var(--U);letter-spacing:.04em;text-transform:none;color:#bdb8d6}\n.sd-op em{display:block;font:600 italic 12.5px var(--U);color:#c9b6ff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n/* short sideways phone: top bar above the board, everything else in the side column */\n@media (max-height:520px) and (min-width:600px){\n  #std{grid-template:"top side" auto "stage side" minmax(0,1fr)/minmax(0,1fr) minmax(250px,290px)}\n  .sd-top{padding:5px 10px}.sd-who .cap-av{width:28px!important;height:28px!important}.sd-who>div:not(.sd-pts)>b{font-size:17px;max-width:110px}\n  .sd-pts{padding:2px 7px}.sd-pts b{font-size:17px}.sd-mini{display:none}.sd-round small{display:none}.sd-round b{font-size:17px}.sd-x{width:28px;height:28px}\n  .sd-side{padding:6px 8px 6px 0;gap:6px}.sd-info{padding:5px 8px;min-height:0}.sd-info b{font-size:16px}.sd-info p{font-size:13px;line-height:1.2;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n  .sd-hand{grid-template-columns:repeat(3,1fr);gap:5px}.sd-card{padding:3px}.sd-card b{font-size:14px;margin-top:2px}.sd-card small{font-size:10.5px}.sd-cost{width:18px;height:18px;font-size:15px}\n  .sd-me{gap:5px 6px}.sd-me .sd-who>div:not(.sd-pts){display:none}.sd-me .sd-who .cap-av{width:26px!important;height:26px!important}.sd-en b{font-size:30px}.sd-en span{font-size:17px}.sd-end{height:36px;font-size:18.5px}.sd-cmd b{font-size:15px}\n  .sd-log{display:none}\n  .sd-ob{padding:12px 14px}.sd-ob h2{font-size:26px}.sd-ob li{font-size:14.5px;margin:3px 0}\n}\n/* upright phone: top bar, board, then the hand and buttons below */\n@media (max-width:700px) and (orientation:portrait){\n  #std{grid-template:"top" auto "stage" minmax(0,1fr) "side" auto/100%}\n  .sd-top{flex-wrap:wrap;padding:6px 8px}.sd-who>div:not(.sd-pts)>b{font-size:17px;max-width:96px}.sd-mini{display:none}.sd-round small{display:none}\n  .sd-side{padding:6px 8px 10px;gap:6px}.sd-info{min-height:0;padding:5px 8px}.sd-info p{font-size:13px}\n  .sd-hand{display:flex;overflow-x:auto;overflow-y:hidden;flex:none;padding-bottom:6px}.sd-card{flex:none;width:86px}\n  .sd-log{display:none}\n  .sd-opps{grid-template-columns:1fr 1fr}.sd-eh{flex-direction:column}\n}\n';
(function(){ const st=document.createElement('style'); st.id='stdCss'; st.textContent=STD_CSS; document.head.appendChild(st); })();
let NX=5, NY=5; let WIN=9, MAX_ROUNDS=14; const HAND_MAX=7, DECK_MIN=8, DECK_MAX=12;
const STD_VER=5;   // online play: both players need the same rules version
/* board layouts: Crowns stay on the middle row and walls mirror top to bottom, so both sides get the same board */
const LAYOUTS={
  courtyard:{name:"Courtyard",crowns:[[0,2],[2,2],[4,2]],walls:[]},
  bridge:{name:"The Bridge",crowns:[[1,2],[2,2],[3,2]],walls:[]},
  pillars:{name:"Twin Crowns",crowns:[[1,2],[3,2]],walls:[]}};
/* SIEGE (test mode): each side has a Keep behind its back row and 2 Towers. Break the enemy Keep to win.
   Crown tiles become Forges: they give Spirit, not points. */
const SIEGE={name:"Siege Field",n:7,crowns:[[1,3],[3,3],[5,3]],walls:[[2,3],[4,3]],towers:[["e",2,1],["e",4,1],["p",2,5],["p",4,5]]};
/* RELIC BRIDGE: The Bridge stretched to 5 wide by 7 deep. Units join only on their back row and march in.
   Item tiles give a boost to the unit that steps on them. One starts on each side behind a block; every 3 rounds a side's item
   changes if nobody took it, or a new one drops on a random tile in that side's back two rows. Anyone can take either item. */
const RELIC={name:"Relic Bridge",w:5,h:7,crowns:[[1,3],[2,3],[3,3]],walls:[[0,3],[4,3]],start:{p:[0,4],e:[4,2]}};
const RELIC_WIN=12, RELIC_ROUNDS=18, RELIC_CAP=3, RELIC_EN=4;   // Spirit: 3 on turn 1, then 4, +1 while holding any Crown (3 units out means less to spend on)   // at most 3 units per side on the board; swap to bring in another   // longer than classic, so items come back a few times
let winBase=null;   // the classic target while a Relic Bridge match has raised WIN
const ITEM_EVERY=3, AEGIS_TURNS=2, MARK_TURNS=2, HORN_DMG=2;
const ITEMS={
  horn:{name:"Rally Horn",icon:"horn",col:"#ffc24a",tip:`Right away, every one of your units can step 1 extra tile this turn and deals +${HORN_DMG} damage this turn.`},
  aegis:{name:"Aegis Shard",icon:"shield",col:"#7fd8ff",tip:`Leader only. Your Leader takes half damage for ${AEGIS_TURNS} rounds. Other units can walk over it without taking it.`},
  mark:{name:"Warden's Mark",icon:"seal",col:"#c48bff",tip:`For ${MARK_TURNS} turns this unit's hits knock enemies back 1 tile. If a unit stands behind them, that unit takes half the hit as recoil.`}};
const ITEM_KEYS=Object.keys(ITEMS);
const itemAt=(x,y)=>G&&G.items?["p","e"].map(w=>G.items[w]).find(it=>it&&it.x===x&&it.y===y)||null:null;
const canTake=(q,it)=>!!it&&(it.type!=="aegis"||q.lead);
const KEEP_HP=30, TOWER_HP=12, TOWER_DMG=3, TOWER_RANGE=2, SIEGE_ROUNDS=14, SIEGE_STEP=2;
let CROWNS=LAYOUTS.courtyard.crowns, WALLS=LAYOUTS.courtyard.walls;
const isCrown=(x,y)=>CROWNS.some(c=>c[0]===x&&c[1]===y);
const isWall=(x,y)=>WALLS.some(c=>c[0]===x&&c[1]===y)||!!(G&&G.towers&&G.towers.some(t=>t.hp>0&&t.x===x&&t.y===y));
/* arena rules: one twist per match in ladder, champion and daily matches */
const RULES={
  shift:{name:"Shifting Crowns",desc:"From round 4, one Crown goes dark every 3 rounds and scores nothing. A different one each time."},
  surge:{name:"Spirit Surge",desc:"Both sides get 1 extra {E} every turn."},
  high:{name:"High Crown",desc:"The middle Crown scores 2 points instead of 1."},
  bounty:{name:"Bounty",desc:"Knocking out a unit scores 2 points instead of 1."}};
const ruleDesc=r=>RULES[r]?RULES[r].desc.replace("{E}",WORLD.energyName):"";
const darkCrown=()=>{ if(!G||G.rule!=="shift"||G.round<4||CROWNS.length<2) return null; return CROWNS[Math.floor((G.round-4)/3)%CROWNS.length]; };
const scores=(x,y)=>{ if(!isCrown(x,y)) return false; const d=darkCrown(); return !(d&&d[0]===x&&d[1]===y); };
const crownVal=(x,y)=>G&&G.rule==="high"&&x===2&&y===2?2:1;
/* seeded random numbers, so two players online shuffle the same way */
let RNG=Math.random; const rnd=()=>RNG();
function seeded(a){ return function(){ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const hashStr=s=>[...String(s)].reduce((a,c)=>(Math.imul(a,31)+c.charCodeAt(0))|0,7);
/* map skins: painted arena + block and Crown sprites. quad = the board's four floor corners in the painting (TL TR BR BL);
   bt / ct = how much of the block / Crown sprite is top face (the rest is the front face) */
const SK=(n,o)=>Object.assign({bg:`art/std/${n}_bg.webp`,block:`art/std/${n}_block.webp`,crown:`art/std/${n}_crown.webp`,W:1152,H:864,quad:[[250,235],[905,235],[1040,755],[115,755]],bt:.56,ct:.78},o);
const SKINS={rooftop:SK("rooftop"),forge:SK("forge",{ct:.8}),throne:SK("throne",{ct:.76,quad:[[225,312],[930,312],[1050,738],[105,738]]}),
  /* Relic Bridge only: a painted 5x7 marble arena with the Crowns painted in (the Crown sprite is empty, so heroes stand flat) */
  marble:SK("marble",{sq:1,W:1344,H:756,block:"art/std/throne_block.webp",ct:1,quad:[[371,74],[975,74],[1055,704],[289,704]]})};
const SKIN_OF={cap3:"forge",cap4:"forge",cap6:"throne",cap7:"throne"};
const skinOf=cap=>SKINS[SKIN_OF[cap]]||SKINS.rooftop;
function homog(q){ const src=[[0,0],[NX,0],[NX,NY],[0,NY]], A=[], b=[];
  src.forEach(([x,y],k)=>{ const [u,v]=q[k]; A.push([x,y,1,0,0,0,-u*x,-u*y]); b.push(u); A.push([0,0,0,x,y,1,-v*x,-v*y]); b.push(v); });
  for(let c=0;c<8;c++){ let m=c; for(let r=c+1;r<8;r++) if(Math.abs(A[r][c])>Math.abs(A[m][c])) m=r; [A[c],A[m]]=[A[m],A[c]]; [b[c],b[m]]=[b[m],b[c]];
    for(let r=0;r<8;r++){ if(r===c) continue; const f=A[r][c]/A[c][c]; for(let k=c;k<8;k++) A[r][k]-=f*A[c][k]; b[r]-=f*b[c]; } }
  const h=b.map((v,k)=>v/A[k][k]); return (x,y)=>{ const w=h[6]*x+h[7]*y+1; return [(h[0]*x+h[1]*y+h[2])/w,(h[3]*x+h[4]*y+h[5])/w]; }; }
/* animation speed: Normal, Fast or Faster (the tutorial always runs at Normal) */
const SPEEDS=[["Normal",1],["Fast",.6],["Faster",.35]];
const SPD=()=>G&&!G.tut?(SD().speed||1):1;
const sleep=ms=>new Promise(z=>setTimeout(z,ms*SPD()));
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
  cap1:{name:"Blood Pit", desc:"Your units deal +2 damage until the end of this turn."},
  cap2:{name:"Dune Run", desc:"Every one of your units may step again this turn."},
  cap3:{name:"Still Water", desc:"Draw 3 cards."},
  cap4:{name:"Raise the Banner", desc:"All your units gain a 4 point shield."},
  cap5:{name:"Rush Delivery", desc:"Gain 3 {E}."},
  cap6:{name:"Fade", desc:"Heal all your units 4 and clear their bad states."},
  cap7:{name:"Frost Toll", desc:"Every enemy unit on a Crown tile takes 3 damage and is Knocked Down."},
};
const cmdOf=c=>CMD[c]||CMD.cap5;
const cmdDesc=c=>cmdOf(c).desc.replace("{E}",WORLD.energyName);

/* ---------- save data ---------- */
function SD(){ S.std=S.std||{}; const s=S.std; s.wins=s.wins||{}; s.champ=s.champ||{}; s.loss=s.loss||{}; return s; }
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
  const li=deck.findIndex(c=>c.id===leader); if(li>0) deck.unshift(deck.splice(li,1)[0]);   // the Leader always starts in hand; the rest are drawn at random
  return {who,cap,leader,deck,hand:[],pile:[],pts:0,en:0,cmdUsed:false,turns:0,bonus:0};
}
let _u=0; const uidN=()=>"c"+(++_u);
function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(rnd()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
/* the hand limit counts hero cards only: skill cards live in each hero's skill panel */
const heroN=sd=>sd.hand.filter(c=>c.k==="sum").length;
function draw(sd,n){ const got=[]; for(let i=0;i<n;i++){ if(!sd.deck.length||(sd.deck[0].k==="sum"&&heroN(sd)>=HAND_MAX)) break; const c=sd.deck.shift(); sd.hand.push(c); got.push(c); } return got; }
const side=w=>w==="p"?G.p:G.e, foe=w=>w==="p"?"e":"p";
const pieceAt=(x,y)=>G.pieces.find(q=>q.alive&&q.x===x&&q.y===y);
const piecesOf=w=>G.pieces.filter(q=>q.alive&&q.side===w);
const cheb=(a,b)=>Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));
/* skill reach: 1 tile all around (diagonals too), and past that only in straight lines: up, down, left, right */
const inReach=(ax,ay,bx,by,r)=>{ const dx=Math.abs(ax-bx), dy=Math.abs(ay-by), d=Math.max(dx,dy); return d>0&&d<=r&&(d<=1||dx===0||dy===0); };
const inB=(x,y)=>x>=0&&y>=0&&x<NX&&y<NY&&!isWall(x,y);
const homeRows=w=>G&&G.relic?(w==="p"?[NY-1]:[0]):w==="p"?[NY-2,NY-1]:[0,1];

function newPiece(id,w,x,y){ const s=stats(id), lead=side(w).leader===id, hb=(lead?2:0)+(side(w).hard?2:0)+(side(w).champ?2:0);
  return {uid:uidN(),id,side:w,x,y,hp:s.hp+hb,max:s.hp+hb,atk:s.atk,armor:s.armor,el:UNITS[id].el,shield:0,
    st:{},stepped:true,acted:true,fresh:true,form:false,alive:true,lead}; }

/* ---------- rules: targets and damage ---------- */
function stepsFor(q){ if(q.stepped||q.st.knockdown) return [];
  if(G&&G.siege){ const seen=new Set([q.x+","+q.y]), out=[]; let fr=[[q.x,q.y]];
    for(let d=0;d<SIEGE_STEP;d++){ const nx=[]; for(const [x0,y0] of fr) for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const x=x0+dx, y=y0+dy, k=x+","+y; if(seen.has(k)||!inB(x,y)||pieceAt(x,y)) continue; seen.add(k); out.push([x,y]); nx.push([x,y]); } fr=nx; }
    return out; }
  return [[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>[q.x+dx,q.y+dy]).filter(([x,y])=>inB(x,y)&&!pieceAt(x,y)); }
const RANGED=2; const reach=m=>m.range==="melee"?1:RANGED;
function moveTargets(q,m){ const A=m.area||"single";
  if(A==="self") return [q];
  if(A==="ally") return piecesOf(q.side).filter(o=>o===q||inReach(o.x,o.y,q.x,q.y,2));
  if(A==="allies") return [q];
  if(m.heal&&!m.power) return [q];
  return piecesOf(foe(q.side)).filter(o=>inReach(o.x,o.y,q.x,q.y,reach(m))); }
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
  if(G.horn&&G.horn===q.side) base+=HORN_DMG;
  if(t.st.launch) base*=1.5;
  return Math.max(1,Math.round(base-t.armor)); }
const areaMult=m=>["all","row","column","allies"].includes(m.area)?0.75:1;

/* ---------- actions ---------- */
async function doStep(q,x,y){ q.x=x; q.y=y; q.stepped=true; if(q.xstep>0){ q.xstep--; q.stepped=false; } fx("hop",q); snap(`${UNITS[q.id].name} moves.`); render(); await sleep(G.fast?0:260);
  if(G.relic) await takeItem(q); }
/* ---------- relic items ---------- */
async function takeItem(q){ const it=itemAt(q.x,q.y); if(!it||!q.alive) return;
  if(!canTake(q,it)){ if(q.side==="p"&&!G.fast) fx("crown",q,"Leader only"); return; }
  G.items[it.w]=null; G.itemBack[it.w]=G.round+ITEM_EVERY; const I=ITEMS[it.type], w=q.side, nm=UNITS[q.id].name; if(G.m&&w==="p") G.m.items=(G.m.items||0)+1;
  banner(I.name,nm,w,true); fx("shield",q,I.name);
  if(it.type==="horn"){ G.horn=w; piecesOf(w).forEach(o=>{ if(o.st.knockdown||o.fresh) return; if(o.stepped) o.stepped=false; else o.xstep=1; }); log(w,`${nm} takes the ${I.name}: every unit steps 1 extra tile and hits +${HORN_DMG} this turn.`); }
  else if(it.type==="aegis"){ q.aegis=AEGIS_TURNS; log(w,`${nm} takes the ${I.name}: half damage for ${AEGIS_TURNS} rounds.`); }
  else { q.mark=MARK_TURNS; log(w,`${nm} takes the ${I.name}: hits knock enemies back for ${MARK_TURNS} turns.`); }
  render(); await sleep(G.fast?0:700); }
/* each round: an item nobody took for 3 rounds changes; a taken one comes back 3 rounds after it was taken, on a random tile in that side's back two rows */
async function itemCycle(){ const news=[];
  for(const w of ["p","e"]){ const it=G.items[w];
    if(it){ if(G.round-it.at<ITEM_EVERY) continue; const k=ITEM_KEYS.filter(t=>t!==it.type); it.type=k[Math.floor(rnd()*k.length)]; it.at=G.round; news.push(it); continue; }
    if(G.itemBack[w]==null||G.round<G.itemBack[w]) continue;
    const rows=w==="p"?[NY-2,NY-1]:[0,1], free=[]; rows.forEach(y=>{ for(let x=0;x<NX;x++) if(inB(x,y)&&!pieceAt(x,y)&&!isCrown(x,y)) free.push([x,y]); });
    if(!free.length) continue; const [x,y]=free[Math.floor(rnd()*free.length)]; G.items[w]={w,type:ITEM_KEYS[Math.floor(rnd()*ITEM_KEYS.length)],x,y,at:G.round}; G.itemBack[w]=null; news.push(G.items[w]); }
  if(!news.length) return; log("p",`Items: ${news.map(it=>`${ITEMS[it.type].name} (${it.w==="p"?"your side":"enemy side"})`).join(", ")}.`);
  render(); if(!G.fast){ banner(news.map(it=>ITEMS[it.type].name).join(" · "),news.length>1?"New items":"New item","p",true); await sleep(900); } }
/* Warden's Mark: the hit enemy slides back 1 tile; a unit behind it takes half the hit instead */
function markPush(o,q,d){ const dx=Math.sign(o.x-q.x), dy=Math.sign(o.y-q.y); if(!dx&&!dy) return; const nx=o.x+dx, ny=o.y+dy, b=pieceAt(nx,ny);
  if(b){ const r=Math.max(1,Math.round(d/2)); hurt(b,r,null); log(q.side,`Recoil: ${UNITS[b.id].name} takes ${r}.`); }
  else if(inB(nx,ny)){ o.x=nx; o.y=ny; fx("hop",o); } }
async function doSummon(w,ci,x,y){ const sd=side(w), c=sd.hand[ci]; const s=stats(c.id); if(sd.en<s.cost) return false;
  if(w==="e"&&canFx()){ const g0=G; await revealEnemy(c,ci,x,y); if(G!==g0||G.over) return false; }
  sd.en-=s.cost; sd.hand.splice(ci,1); const q=newPiece(c.id,w,x,y); G.pieces.push(q);
  const mv=cardMoves(c.id).map(m=>({k:"mv",id:c.id,m,u:uidN(),pu:q.uid}));
  if(mv.length){ const first=mv.shift(); sd.hand.push(first);
    mv.forEach(card=>sd.deck.splice(Math.floor(rnd()*(sd.deck.length+1)),0,card)); }
  if(G.m&&w==="p") G.m.summons.push(c.id);
  log(w,`${UNITS[c.id].name} joins the board.${mv.length+1>1?" Their moves join the deck.":""}`);
  if(canFx()&&GEO){ G._rise.add(q.uid); render(); await portalRise(q); } else { render(); fx("drop",q); await sleep(G.fast?0:380); } return true; }
/* Relic Bridge swap: with 3 units out, a hero card replaces one of your units on its tile; the old unit's card goes back to the hand */
/* ask before a swap: a misplaced tap should not swap anyone out */
function swapAsk(ci,old){ const o=$s("std"), c=G.p.hand[ci]; if(!o||!c) return; o.querySelectorAll(".sd-ask").forEach(e=>e.remove());
  const b=document.createElement("div"); b.className="sd-ask"; const cost=stats(c.id).cost;
  b.innerHTML=`<div class="box"><small>Swap</small><p><b>${esc(UNITS[old.id].name)}</b> goes back to your hand and <b>${esc(UNITS[c.id].name)}</b> takes that tile, for <b>${cost}</b> ${esc(WORLD.energyName)}.</p><div class="bt"><button class="r2-cta" data-sy><span>Swap</span></button><button class="ar-rf" data-sn>Cancel</button></div></div>`;
  o.appendChild(b); const close=()=>b.remove();
  b.querySelector("[data-sn]").onclick=()=>{ close(); render(); };
  b.addEventListener("click",e=>{ if(e.target===b){ close(); render(); } });
  b.querySelector("[data-sy]").onclick=async()=>{ close(); if(G.over||G.turn!=="p"||G.busy) return; const ci2=G.p.hand.indexOf(c); if(ci2<0||!old.alive) return; G.sel=null; await doSwap("p",ci2,old); }; }
async function doSwap(w,ci,old){ const sd=side(w), c=sd.hand[ci]; if(!c||c.k!=="sum"||!old||!old.alive||old.side!==w||sd.en<stats(c.id).cost) return false;
  const x=old.x, y=old.y, oid=old.id; sd.hand=sd.hand.filter(k=>!(k.k==="mv"&&k.pu===old.uid)); sd.deck=sd.deck.filter(k=>!(k.k==="mv"&&k.pu===old.uid));
  old.alive=false; fx("ko",old); banner("Swap",`${UNITS[oid].name} out, ${UNITS[c.id].name} in`,w); render(); await sleep(G.fast?0:450);
  const ci2=sd.hand.indexOf(c), ok=await doSummon(w,ci2,x,y);
  const back={k:"sum",id:oid,u:uidN()}; if(heroN(sd)<HAND_MAX) sd.hand.push(back); else sd.deck.push(back);
  log(w,`${UNITS[oid].name} swaps out for ${UNITS[c.id].name}.`); render(); return ok; }
async function doMove(q,m,t,cardIdx){ const sd=side(q.side);
  if(cardIdx!=null&&q.side==="e"&&sd.hand[cardIdx]&&sd.en>=moveCost(m)&&canFx()){ const g0=G; await revealEnemy(sd.hand[cardIdx],cardIdx,t&&t.x!=null?t.x:q.x,t&&t.y!=null?t.y:q.y); if(G!==g0||G.over) return; }
  if(cardIdx!=null){ const c=sd.hand[cardIdx]; if(sd.en<moveCost(m)) return; sd.en-=moveCost(m); sd.hand.splice(cardIdx,1); }
  q.acted=true; banner(m.name,UNITS[q.id].name,q.side,m.kind==="ult");
  await sleep(G.fast?0:420);
  if(m.kind==="ult"&&!q.form){ const F=formOf(q.id); if(F||G.net){ q.form=true; q.max+=3; q.hp+=3; q.atk=Math.round((q.atk+1)*10)/10; if(F) await formFlip(q,F); } }
  const list=hitList(q,m,t), mult=areaMult(m);
  if(m.shield){ const amt=Math.round(m.shield*3); list.forEach(o=>{ o.shield+=amt; fx("shield",o,"+"+amt); shieldFx(o,q); }); log(q.side,`${UNITS[q.id].name}: ${m.name}, ${amt} shield.`); }
  if(m.heal&&!m.power){ list.forEach(o=>{ const h=Math.round(m.heal*4); o.hp=Math.min(o.max,o.hp+h); fx("heal",o,"+"+h); healFx(o,q); }); log(q.side,`${UNITS[q.id].name}: ${m.name}.`); }
  if(m.power){ const states=[], A=m.area||"single";
    if(t&&t.x!=null&&Math.max(Math.abs(t.x-q.x),Math.abs(t.y-q.y))>=2&&canFx()){ const g0=G; await boltFx(q,t); if(G!==g0||G.over) return; }
    if(["all","splash","front","row","column"].includes(A)&&t&&t.x!=null&&canFx()&&(A==="row"?waveFx(t.y,q):blastFx(t.x,t.y,q))){ const g0=G; G._area=true; await sleep(A==="row"?300:200); if(G!==g0||G.over) return; }
    try{ for(const o of list){ if(!o.alive) continue; const dd=dmgOf(q,m,o,mult); hurt(o,dd,q); if(o.alive&&m.combo){ o.st[m.combo]=2; states.push([o,m.combo]); }
      if(o.alive&&q.mark>0) markPush(o,q,dd); else { if(o.alive&&m.pull) shove(o,q,-1); if(o.alive&&m.push) shove(o,q,1); } if(o.st.launch&&m.combo!=="launch") delete o.st.launch; } } finally{ if(G) G._area=false; }
    log(q.side,`${UNITS[q.id].name}: ${m.name}${list.length>1?` hits ${list.length}`:""}.`);
    render(); await sleep(G.fast?0:450);
    await chains(q.side,states,new Set([q.uid]));
  }
  render(); await checkEnd(); }
function shove(o,q,dir){ const dx=Math.sign(o.x-q.x)*dir, dy=Math.sign(o.y-q.y)*dir, nx=o.x+dx, ny=o.y+dy; if(inB(nx,ny)&&!pieceAt(nx,ny)){ o.x=nx; o.y=ny; } }
function hurt(o,d,by){ if(o.aegis>0&&d>0) d=Math.ceil(d/2); if(o.tut) d=G._chasing?Math.max(d,o.hp+o.shield):Math.min(d,Math.max(0,o.hp-1)); let left=d; if(o.shield){ const a=Math.min(o.shield,left); o.shield-=a; left-=a; }
  o.hp-=left; fx("hit",o,"-"+d); if(by) impactFx(o,by); if(o.hp<=0){ o.hp=0; o.alive=false; ko(o,by); } }
function ko(o,by){ const w=o.side, sd=side(w);
  sd.hand=sd.hand.filter(c=>!(c.k==="mv"&&c.pu===o.uid)); sd.deck=sd.deck.filter(c=>!(c.k==="mv"&&c.pu===o.uid));
  const v=G.rule==="bounty"?2:1; side(foe(w)).pts+=v; if(G.m&&foe(w)==="p") G.m.kos++; fx("ko",o); log(foe(w),`${UNITS[o.id].name} is knocked out. +${v} point${v>1?"s":""}.`); }
/* chase combos: allies next to a target in the right state follow up for free */
async function chains(w,states,used,depth=0){ if(depth>3) return;
  for(const [t,stt] of states){ if(!t.alive) continue;
    const helpers=piecesOf(w).filter(a=>!used.has(a.uid)&&cheb(a,t)<=1&&UNITS[a.id].chase&&UNITS[a.id].chase.on===stt);
    for(const a of helpers){ if(!t.alive) break; used.add(a.uid); const ch=UNITS[a.id].chase, slow=G.tut?2.2:1.4;
      if(G.tut&&w==="p"&&!G.tut.chased){ G.tut.chased=1; await tutPause(a,t,stt); }
      await cutIn(a,ch,w,stt); lunge(a,t); await sleep(G.fast?0:300*slow);
      G._chasing=true; const cd=dmgOf(a,{power:ch.power||0.8},t); hurt(t,cd,a); G._chasing=false; if(t.alive&&a.mark>0) markPush(t,a,cd); log(w,`Chase! ${UNITS[a.id].name}: ${ch.name}.`); if(G.m&&w==="p") G.m.chases++;
      const nx=[]; if(t.alive&&ch.applies){ t.st[ch.applies]=2; nx.push([t,ch.applies]); }
      render(); await sleep(G.fast?0:520*slow); await chains(w,nx,used,depth+1); } } }
/* chase cut-in: a slanted band sweeps across the board and the hero slides in from its side with the chase's name */
async function cutIn(a,ch,w,stt){ if(G.fast) return; const o=$s("std"), stg=o&&o.querySelector(".sd-stage"); if(!stg) return;
  stg.querySelectorAll(".sd-cut").forEach(x=>x.remove()); const A=pieceArt(a), side=a.side==="p"?"p":"e", flip=A.flip;   // pieceArt already turns your heroes to face right and the enemy's to face left
  const b=document.createElement("div"); b.className="sd-cut "+side; const d=Math.round((G.tut?1500:950)*Math.max(.7,SPD()));
  b.innerHTML=`<div class="kb"><img alt="" src="${A.src}" style="${flip?"transform:skewY(6deg) scaleX(-1)":""}"><div class="kt"><small>Chase · ${esc(ST_NAME[stt]||stt)}</small><b>${esc(ch.name)}</b><span>${esc(UNITS[a.id].name)}</span></div></div>`;
  b.style.setProperty("--cd",d+"ms"); stg.appendChild(b); setTimeout(()=>b.remove(),d+60); await sleep(d*.62); }
/* the chasing piece glows and lunges at its target, with a gold trail between them */
function lunge(a,t){ if(G.fast) return; const A=pcEl(a), T=pcEl(t), o=$s("std"); if(!A||!T||!o) return;
  const ra=A.getBoundingClientRect(), rt=T.getBoundingClientRect(), dx=(rt.left-ra.left)*.45, dy=(rt.top-ra.top)*.45;
  A.style.setProperty("--lx",dx+"px"); A.style.setProperty("--ly",dy+"px"); A.classList.remove("lunge"); void A.offsetWidth; A.classList.add("lunge"); setTimeout(()=>A.classList.remove("lunge"),1100);
  const st=o.querySelector(".sd-stage"), rs=st.getBoundingClientRect(), L=document.createElement("div"); L.className="sd-trail";
  const x1=ra.left-rs.left, y1=ra.top-rs.top-ra.height*0, x2=rt.left-rs.left, y2=rt.top-rs.top, len=Math.hypot(x2-x1,y2-y1);
  L.style.cssText=`left:${x1}px;top:${y1-20}px;width:${len}px;transform:rotate(${Math.atan2(y2-y1,x2-x1)}rad)`; st.appendChild(L); setTimeout(()=>L.remove(),1200); }
async function useCmd(w){ const sd=side(w); if(sd.cmdUsed) return; sd.cmdUsed=true; if(G.m&&w==="p") G.m.cmd=true; const c=sd.cap, C=cmdOf(c);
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
async function startTurn(w){ const sd=side(w); sd.turns++; G.turn=w; G.blood=null; G.horn=null; G.sel=null;
  piecesOf(w).forEach(q=>{ q.xstep=0; if(q.aegis) q.aegis--; });
  if(w==="e"&&!G.sim){ G.rec=[]; G.recLog=G.log.length; snap("start"); }
  if(w==="p"&&G.rec){ G.recap=G.rec.length>1?{frames:G.rec,lines:G.log.slice(G.recLog).filter(l=>l.w==="e"||/knocked out/.test(l.t)).map(l=>l.t)}:null; G.rec=null; }
  const hc=CROWNS.filter(([x,y])=>{ const q=pieceAt(x,y); return q&&q.side===w&&scores(x,y); }), held=hc.length, gain=hc.reduce((a,[x,y])=>a+crownVal(x,y),0);
  if(G.m&&w==="p") G.m.maxHeld=Math.max(G.m.maxHeld,held);
  if(held&&G.siege){ hc.forEach(([x,y])=>fx("crown",pieceAt(x,y),"+1 "+WORLD.energyName)); log(w,`Held ${held} Forge${held>1?"s":""}: +${held} ${WORLD.energyName}.`); }
  else if(held){ sd.pts+=gain; hc.forEach(([x,y])=>fx("crown",pieceAt(x,y),"+"+crownVal(x,y))); log(w,`Held ${held} Crown tile${held>1?"s":""}: +${gain}.`); if(await checkEnd()) return; }
  const surge=G.rule==="surge"?1:0;
  sd.en=(G.relic?Math.min(RELIC_EN+surge,2+sd.turns+surge)+Math.min(held,1):Math.min(6+surge,2+sd.turns+surge)+held)+(sd.hard?1:0)-(sd.easy&&sd.turns>1?1:0)+(G.siege?G.towers.filter(t=>t.side!==w&&!t.hp).length:0); const got=draw(sd,sd.turns===1?0:2), deal=w==="p"?(sd.turns===1?sd.hand.slice():got):[];
  piecesOf(w).forEach(q=>{ q.fresh=false; q.stepped=false; q.acted=false; if(q.st.knockdown===1) q.stepped=q.acted=true; if(q.st.stagger===1) q.acted=true; });
  if(deal.length&&canFx()) deal.forEach(c=>G._fly.add(c.u));
  render(); if(!G.fast){ turnFlash(w==="p"?"Your turn":"Enemy turn",w); } if(deal.length) animDraw(deal); }
async function endTurn(w){ if(G.over) return; const sd=side(w);
  if(G.siege){ const g0=G; await siegeEnd(w); if(G!==g0||G.over) return; }
  piecesOf(w).forEach(q=>{ q.xstep=0; if(q.mark) q.mark--; });
  // states tick down on the side that just finished its turn
  piecesOf(w).forEach(q=>{ for(const k in q.st){ q.st[k]--; if(q.st[k]<=0) delete q.st[k]; } });
  piecesOf(foe(w)).forEach(q=>{ for(const k in q.st){ if(q.st[k]===2) q.st[k]=1; } });
  render(); await sleep(G.fast?0:300); if(await checkEnd()) return;
  if(w!==G.first){ const d0=darkCrown(); G.round++; const d1=darkCrown(); if(d1&&d1!==d0&&!G.fast){ banner("A Crown goes dark",RULES.shift.name,"p"); await sleep(700); }
    if(G.relic&&!G.tut&&G.round<=MAX_ROUNDS){ const g0=G; await itemCycle(); if(G!==g0||G.over) return; } }
  if(G.round>MAX_ROUNDS&&G.siege){ return finish(G.keep.p>G.keep.e?"p":G.keep.p<G.keep.e?"e":"draw","Time"); }
  if(G.round>MAX_ROUNDS){ return finish(G.p.pts>G.e.pts?"p":G.p.pts<G.e.pts?"e":"draw","Time"); }
  const g0=G; await startTurn(foe(w)); if(G===g0&&foe(w)==="e"&&!G.net){ try{ await aiTurn(); } catch(err){ if(G===g0) throw err; } } }
async function checkEnd(){ if(G.over) return true; if(G.tut) return false;
  if(G.siege){ if(G.keep.e<=0||G.keep.p<=0){ await finish(G.keep.e<=0?"p":"e","Siege"); return true; } }
  else if(G.p.pts>=WIN||G.e.pts>=WIN){ await finish(G.p.pts>=WIN&&G.p.pts>=G.e.pts?"p":"e","Crowns"); return true; }
  for(const w of ["p","e"]){ const sd=side(w); if(sd.turns>=2&&!piecesOf(w).length&&!sd.hand.some(c=>c.k==="sum")&&!sd.deck.some(c=>c.k==="sum")){ await finish(foe(w),"Wipe"); return true; } }
  return false; }

/* ---------- siege: what happens when a side ends its turn ---------- */
const backRow=w=>w==="p"?0:NY-1;   // the row where w's units hit the enemy Keep
function towerEl(t){ const o=$s("std"); return o&&o.querySelector(`[data-tw="${t.i}"]`); }
function towerNum(t,txt,k){ if(G.fast) return; const el=towerEl(t); if(!el) return; const n=document.createElement("span"); n.className="sd-num "+(k||"hit"); n.textContent=txt; el.appendChild(n);
  el.classList.remove("hit"); void el.offsetWidth; el.classList.add("hit"); setTimeout(()=>{ n.remove(); el.classList.remove("hit"); },1000); }
function towerShot(t,q){ if(G.fast||!GEO) return; const st=$s("std")&&$s("std").querySelector(".sd-map"); if(!st) return;
  const [x1,y1]=GEO.pt(t.x+.5,t.y+.2), [x2,y2]=GEO.pt(q.x+.5,q.y+.5), L=document.createElement("div"); L.className="sd-tshot "+t.side;
  L.style.cssText=`left:${x1}px;top:${y1-GEO.tw(t.y)*.9}px;width:${Math.hypot(x2-x1,y2-y1+GEO.tw(t.y)*.9)}px;transform:rotate(${Math.atan2(y2-y1+GEO.tw(t.y)*.9,x2-x1)}rad)`; st.appendChild(L); setTimeout(()=>L.remove(),600); }
async function siegeEnd(w){ const o=foe(w), wait=ms=>sleep(G.fast?0:ms);
  for(const t of G.towers.filter(t=>t.side===w&&t.hp>0)){ if(G.over) return;
    const tg=piecesOf(o).filter(q=>cheb(q,t)<=TOWER_RANGE).sort((a,b)=>cheb(a,t)-cheb(b,t)||(a.hp+a.shield)-(b.hp+b.shield))[0]; if(!tg) continue;
    towerShot(t,tg); await wait(160); hurt(tg,TOWER_DMG,null); log(w,`A Tower hits ${UNITS[tg.id].name} for ${TOWER_DMG}.`); render(); await wait(380); }
  for(const q of piecesOf(w)){ if(G.over) return; if(q.st.knockdown) continue;
    const t=G.towers.filter(t=>t.side===o&&t.hp>0&&cheb(q,t)<=1).sort((a,b)=>a.hp-b.hp)[0];
    if(t){ const d=Math.max(1,Math.round(q.atk)); t.hp=Math.max(0,t.hp-d); lunge(q,{uid:"__"}); towerNum(t,"-"+d);
      if(!t.hp){ log(w,`A Tower falls. ${w==="p"?"You get":"The enemy gets"} +1 ${WORLD.energyName} every turn.`); banner("Tower down",w==="p"?`+1 ${WORLD.energyName} every turn`:`Enemy +1 ${WORLD.energyName} every turn`,w); render(); await wait(700); }
      else { log(w,`${UNITS[q.id].name} hits a Tower for ${d}.`); render(); await wait(320); } }
    if(q.y===backRow(w)){ const d=Math.max(1,Math.round(q.atk)); G.keep[o]=Math.max(0,G.keep[o]-d); G._bump=w; fx("crown",q,"Keep -"+d); log(w,`${UNITS[q.id].name} hits ${w==="p"?"the enemy":"your"} Keep for ${d}.`); render(); await wait(420);
      if(G.keep[o]<=0){ await checkEnd(); return; } } } }

/* ---------- the computer opponent ---------- */
/* each captain plays its own way */
const STYLE={
  cap1:{name:"Brawler",tip:"Hunts your units. Knockouts matter more to it than Crowns.",crown:.6,kill:1.8,adv:1},
  cap2:{name:"Rusher",tip:"Races for the Crowns with its cheapest units.",crown:1.8,kill:.8,cheap:1},
  cap3:{name:"Patient",tip:"Holds back and saves its skill cards for big hits.",crown:.9,skill:3,adv:-.5},
  cap4:{name:"Wall",tip:"Plants its units on the Crowns and won't step off.",crown:1.4,stay:1},
  cap5:{name:"Swarm",tip:"Floods the board with as many cheap units as it can.",cheap:1,crown:1.1},
  cap6:{name:"Skirmisher",tip:"Pulls hurt units back and strikes from range.",retreat:.45},
  cap7:{name:"Trapper",tip:"Sets up Knockdowns and chases.",combo:2.2}};
const styleOf=c=>Object.assign({crown:1,kill:1,adv:0,combo:1,skill:0},STYLE[c]||{});
const nearFoe=(q,x,y)=>{ let d=9; piecesOf(foe(q.side)).forEach(o=>{ d=Math.min(d,Math.max(Math.abs(o.x-x),Math.abs(o.y-y))); }); return d; };
function bestTarget(q,m){ let best=null; const Y=styleOf(side(q.side).cap);
  for(const t of moveTargets(q,m)){ if(m.shield||(m.heal&&!m.power)){ const v=m.shield?(q.hp<q.max*0.7?6:2):(t.max-t.hp); if(!best||v>best.v) best={t,v}; continue; }
    const list=hitList(q,m,t); let v=0;
    for(const o of list){ const d=dmgOf(q,m,o,areaMult(m)); v+=Math.min(d,o.hp+o.shield)+(d>=o.hp+o.shield?6*Y.kill:0)+(scores(o.x,o.y)?2:0);
      if(m.combo) v+=piecesOf(q.side).filter(a=>a!==q&&cheb(a,o)<=1&&UNITS[a.id].chase&&UNITS[a.id].chase.on===m.combo).length*4*Y.combo; }
    if(!best||v>best.v) best={t,v}; }
  return best; }
function siegeVal(q,x,y){ const w=q.side, o=foe(w); let v=0;
  if(y===backRow(w)) v+=9;
  if(G.towers.some(t=>t.side===o&&t.hp>0&&Math.max(Math.abs(t.x-x),Math.abs(t.y-y))<=1)) v+=6;
  if(scores(x,y)) v+=2;
  v-=Math.abs(backRow(w)-y)*0.9;
  const intr=piecesOf(o).filter(p=>p.y===backRow(o)); if(intr.some(p=>Math.max(Math.abs(p.x-x),Math.abs(p.y-y))<=1)) v+=5;
  return v; }
function crownGoal(q){ if(G.relic&&q.side==="e"){ const sk=itemPlan()[q.uid]; if(sk) return {x:sk.x,y:sk.y,d:Math.abs(q.x-sk.x)+Math.abs(q.y-sk.y)}; }
  if(G.siege){ let b=null;
    for(let y=0;y<NY;y++) for(let x=0;x<NX;x++){ if(!inB(x,y)) continue; const o=pieceAt(x,y); if(o&&o!==q) continue; const v=siegeVal(q,x,y); if(v<=1) continue; const d=Math.abs(q.x-x)+Math.abs(q.y-y), sc=v-d*1.5; if(!b||sc>b.sc) b={x,y,d,sc}; }
    return b; }
  const live=CROWNS.filter(([x,y])=>scores(x,y)), free=live.filter(([x,y])=>{ const o=pieceAt(x,y); return !o||o.side!==q.side||o===q; });
  const tg=free.length?free:live.length?live:CROWNS; let b=null;
  for(const [x,y] of tg){ const d=Math.abs(q.x-x)+Math.abs(q.y-y); if(!b||d<b.d) b={x,y,d}; } return b; }
/* the AI's step choice: try every tile it can reach and score it */
function aiPickStep(q,tier,Y,sd,seek){ const ox=q.x, oy=q.y; let pick=null;
      for(const [x,y] of [[ox,oy],...stepsFor(q)]){ q.x=x; q.y=y; let v=0;
        sd.hand.forEach(c=>{ if(c.k==="mv"&&c.pu===q.uid&&moveCost(c.m)<=sd.en){ const b=bestTarget(q,c.m); if(b) v=Math.max(v,b.v); } });
        const b=bestTarget(q,basicOf(q.id)); if(b) v=Math.max(v,b.v);
        if(G.relic){ const it=itemAt(x,y); if(it&&canTake(q,it)&&!(x===ox&&y===oy)) v+=8; }
        if(G.siege) v+=siegeVal(q,x,y)*(tier===2?1.1:0.9);
        else if(seek) v-=(Math.abs(x-seek.x)+Math.abs(y-seek.y))*2.2; else if(scores(x,y)) v+=(tier===2?7:5)*Y.crown; else { const g=crownGoal(q); if(g) v-=g.d*(tier===2?1.2:0.8)*Y.crown; }
        const threat=piecesOf("p").filter(o=>cheb(o,q)<=1).length; v-=threat*(q.hp<=4?3:0.5);
        const nf=nearFoe(q,x,y); if(Y.adv) v-=nf*0.7*Y.adv;
        if(Y.stay&&x===ox&&y===oy&&scores(ox,oy)) v+=6;
        if(Y.retreat&&q.hp<=q.max*Y.retreat) v+=nf*2.5;
        if(!pick||v>pick.v+0.01) pick={x,y,v}; }
      q.x=ox; q.y=oy; return pick; }
/* which enemy unit goes for which item: its own side's item if it is near, the player's only if it is very close */
function itemPlan(){ const out={}, used=new Set();
  for(const it of [G.items.e,G.items.p].filter(Boolean)){ let b=null;
    for(const q of piecesOf("e")){ if(used.has(q.uid)||!canTake(q,it)||q.st.knockdown) continue; const d=Math.abs(q.x-it.x)+Math.abs(q.y-it.y);
      if(d>(it.w==="e"?4:2)||(scores(q.x,q.y)&&d>1)) continue; if(!b||d<b.d) b={q,d}; }
    if(b){ used.add(b.q.uid); out[b.q.uid]=it; } }
  return out; }
async function aiTurn(){ if(G.tut){ await sleep(900); if(!G.over) await endTurn("e"); return; } const sd=G.e, tier=G.tier, Y=styleOf(sd.cap); await sleep(G.fast?0:600);
  const sloppy=()=>tier===0&&Math.random()<0.45;
  const mkAct=q=>async()=>{ if(q.acted||!q.alive) return false; let best=null;
      sd.hand.forEach((c,i)=>{ if(c.k!=="mv"||c.pu!==q.uid||moveCost(c.m)>sd.en) return; const b=bestTarget(q,c.m); if(b&&b.v>(c.m.kind==="ult"?9:4)+Y.skill&&(!best||b.v>best.v)) best={...b,i,m:c.m}; });
      if(best&&!sloppy()){ await doMove(q,best.m,best.t,best.i); return true; }
      const bm=basicOf(q.id), b=bestTarget(q,bm); if(b&&b.v>0){ await doMove(q,bm,b.t,null); return true; } return false; };
  // summon onto the home tile closest to a free crown
  let tries=0;
  while(tries++<4&&!G.over){ const cs=sd.hand.map((c,i)=>({c,i})).filter(o=>o.c.k==="sum"&&stats(o.c.id).cost<=sd.en);
    if(!cs.length||piecesOf("e").length>=(G.relic?RELIC_CAP:5)) break;
    cs.sort((a,b)=>(stats(b.c.id).cost-stats(a.c.id).cost)); const pick=tier===0||Y.cheap?cs[cs.length-1]:cs[0];
    const tiles=[]; for(const y of homeRows("e")) for(let x=0;x<NX;x++) if(inB(x,y)&&!pieceAt(x,y)&&!itemAt(x,y)) tiles.push([x,y]);
    if(!tiles.length) break; const mid=(NX-1)/2; tiles.sort((a,b)=>(Math.abs(a[0]-mid)+ (a[1]===1?0:1))-(Math.abs(b[0]-mid)+(b[1]===1?0:1)));
    const [x,y]=tiles[Math.floor(Math.random()*Math.min(3,tiles.length))]; await doSummon("e",pick.i,x,y); if(sd.en<2) break; }
  // Relic Bridge: with a full board, swap a badly hurt unit for a fresh hero
  if(G.relic&&capFull("e")&&!G.over&&tier>0){ const weak=piecesOf("e").filter(q=>!q.fresh&&q.hp<=q.max*0.35).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];
    const pk=sd.hand.map((c,i)=>({c,i})).filter(o=>o.c.k==="sum"&&stats(o.c.id).cost<=sd.en-1).sort((a,b)=>stats(b.c.id).hp-stats(a.c.id).hp)[0];
    if(weak&&pk&&stats(pk.c.id).hp>weak.hp+2) await doSwap("e",pk.i,weak); }
  // command
  if(!sd.cmdUsed&&!G.over&&tier>0){ const mine=piecesOf("e"), theirs=piecesOf("p"); const c=sd.cap;
    const good=c==="cap7"?theirs.filter(q=>isCrown(q.x,q.y)).length>=2:c==="cap6"?mine.filter(q=>q.hp<q.max*0.5).length>=2:c==="cap4"?mine.length>=3&&theirs.length>=2:c==="cap3"?sd.hand.length<=2:c==="cap1"?mine.length>=3:c==="cap2"?mine.length>=3:sd.en<=2&&sd.hand.length>=2;
    if(good&&sd.turns>=3) await useCmd("e"); }
  // each piece: card move, else step toward a crown, then strike
  const P0=G.relic?itemPlan():{};
  for(const q of piecesOf("e").sort((a,b)=>((P0[b.uid]?1:0)-(P0[a.uid]?1:0))||(a.y-b.y))){ if(G.over) return; if(!q.alive) continue;
    const act=mkAct(q), seek=G.relic?itemPlan()[q.uid]:null;
    if(seek&&!q.stepped&&!q.st.knockdown){ const st0=stepsFor(q).find(([x,y])=>x===seek.x&&y===seek.y); if(st0) await doStep(q,st0[0],st0[1]); if(G.over) return; }
    if(await act()) { /* acted first, then step onto a crown if one is next to it */ const st=G.siege?stepsFor(q).filter(([x,y])=>siegeVal(q,x,y)>siegeVal(q,q.x,q.y)).sort((a,b)=>siegeVal(q,b[0],b[1])-siegeVal(q,a[0],a[1]))[0]:(G.relic&&stepsFor(q).find(([x,y])=>{ const it=itemAt(x,y); return it&&canTake(q,it); }))||stepsFor(q).find(([x,y])=>scores(x,y)); if(st&&q.alive&&!(Y.stay&&scores(q.x,q.y))&&!(Y.retreat&&q.hp<=q.max*Y.retreat)) await doStep(q,st[0],st[1]); continue; }
    if(G.over) return;
    if(tier>0&&!q.stepped&&!q.st.knockdown){ const ox=q.x, oy=q.y, pick=aiPickStep(q,tier,Y,sd,seek);
      if(pick&&(pick.x!==ox||pick.y!==oy)) await doStep(q,pick.x,pick.y); else q.stepped=true;
      await act(); continue; }
    const onCrown=G.siege?q.y===backRow(q.side):scores(q.x,q.y);
    if(!onCrown&&!q.stepped){ const g=crownGoal(q), opts=stepsFor(q);
      if(g&&opts.length){ opts.sort((a,b)=>(Math.abs(a[0]-g.x)+Math.abs(a[1]-g.y))-(Math.abs(b[0]-g.x)+Math.abs(b[1]-g.y)));
        const cur=Math.abs(q.x-g.x)+Math.abs(q.y-g.y), nx=opts[0]; if(Math.abs(nx[0]-g.x)+Math.abs(nx[1]-g.y)<cur||sloppy()) await doStep(q,nx[0],nx[1]); } }
    await act(); }
  // Rally Horn: units with a step left take it
  if(G.relic&&G.horn==="e") for(const q of piecesOf("e")){ if(G.over) return; if(!q.alive||q.stepped||q.st.knockdown||q.fresh) continue; const ox=q.x, oy=q.y, pick=aiPickStep(q,Math.max(1,tier),Y,sd,null);
    if(pick&&(pick.x!==ox||pick.y!==oy)) await doStep(q,pick.x,pick.y); await mkAct(q)(); }
  if(!sd.cmdUsed&&!G.over&&tier>0&&sd.turns>=6&&Math.random()<0.5) await useCmd("e");
  if(!G.over&&!G._noEnd) await endTurn("e"); }

/* ---------- screen ---------- */
const $s=id=>document.getElementById(id);
/* why a card can't be played right now: [short tag, full sentence] or null */
function whyNot(c){ const sd=G.p, d=UNITS[c.id];
  if(G.turn!=="p") return ["Enemy turn","Wait for your turn."];
  if(c.k==="sum"){ const st=stats(c.id); if(sd.en<st.cost) return [`Need ${st.cost} ${WORLD.energyName}`,`You have ${sd.en} ${WORLD.energyName}; this hero costs ${st.cost}. You get more each turn.`];
    if(capFull("p")) return null;
    if(!homeFree()) return ["No free tile",G.relic?"Your back row is full. Move a hero forward to make room.":"Your back two rows are full. Move a hero forward to make room."]; return null; }
  const q=G.pieces.find(o=>o.uid===c.pu), n=esc(d.name), cost=moveCost(c.m);
  if(!q||!q.alive) return ["Hero is out",`${n} is not on the board.`];
  if(q.acted){ if(q.fresh) return ["Not ready",`${n} arrived this turn. Heroes need one turn to get ready, then they can use skills.`];
    if(q.st.knockdown) return ["Knocked Down",`${n} is Knocked Down and can't move or act this turn.`];
    if(q.st.stagger) return ["Staggered",`${n} is Staggered and can't act this turn.`];
    return ["Action used",`${n} already used its action this turn. Each hero gets one action per turn: a free strike <i>or</i> a skill card. Try again next turn.`]; }
  if(sd.en<cost) return [`Need ${cost} ${WORLD.energyName}`,`You have ${sd.en} ${WORLD.energyName}; this skill costs ${cost}. You get more each turn, and +1 for each Crown you hold.`];
  if(!moveTargets(q,c.m).length) return ["Out of reach",`No enemy in reach. ${c.m.range==="melee"?`This skill needs an enemy right next to ${n}`:`This skill reaches enemies up to ${RANGED} tiles from ${n}`}. Move ${n} closer first${q.stepped?" (it already moved this turn)":""}.`];
  return null; }
const ACT_TIP={knockdown:["Knocked Down","This unit is on the ground. It can't move or act on its next turn. Chases that react to Knocked Down hit it for free."],
  stagger:["Staggered","This unit is reeling. It can move but can't act on its next turn. Chases that react to Staggered hit it for free."],
  launch:["Airborne","This unit is in the air. The next hit on it deals 50% more damage, then it lands. Chases that react to Airborne hit it for free."],
  shield:["Shield","Damage hits the shield first. When the shield runs out, the rest goes to HP."],
  move:["Move: ready","This hero can still step 1 tile this turn. Tap the hero, then a glowing tile."],
  moved:["Move: used","This hero already stepped this turn. It can move again next turn."],
  act:["Action: ready","This hero can still act this turn: a free strike on an enemy in reach, or one of its skill cards."],
  acted:["Action: used","This hero already struck or used a skill this turn. Each hero gets one action per turn."],
  done:["Done","This hero has used its move and its action. It is ready again next turn."],
  aegis:["Aegis Shard","This Leader takes half damage. The number is how many of its own turns the shard still lasts."],
  mark:["Warden's Mark","This unit's hits knock enemies back 1 tile. If a unit is behind them, that unit takes half the hit as recoil. The number is how many turns are left."],
  horn:["Rally Horn","The Rally Horn was blown this turn: these units can step 1 extra tile and deal +2 damage until the turn ends."],
  wait:["Ready next turn","This hero joined the board this turn. Heroes need one turn to get ready before they can move or act."]};
/* tapping an item tile: a bubble beside the item says what it does */
function itemPop(x,y){ const it=itemAt(x,y), o=$s("std"), stg=o; if(!it||!o) return; o.querySelectorAll(".sd-tipb").forEach(e=>e.remove());
  const I=ITEMS[it.type], b=document.createElement("div"); b.className="sd-tipb itm"; b.style.setProperty("--ic",I.col);
  b.innerHTML=`<small>${it.w==="p"?"Your side":"Enemy side"} · item</small><b>${esc(I.name)}</b><p>${I.tip}</p><p class="tk">Step a unit onto it to take it. Anyone can take either item.</p>`; stg.appendChild(b);
  const el=o.querySelector(`.sd-item[data-x="${x}"][data-y="${y}"]`)||o.querySelector(`.sd-tiles polygon[data-x="${x}"][data-y="${y}"]`); if(!el) return;
  const r=el.getBoundingClientRect(), R0=stg.getBoundingClientRect(), bw=b.offsetWidth, bh=b.offsetHeight;
  let bx=r.left-R0.left+r.width/2-bw/2, by=r.top-R0.top-bh-8;
  if(by<4){ by=r.top-R0.top+r.height/2-bh/2; const rt=r.right-R0.left+10, lf=r.left-R0.left-bw-10; bx=rt+bw<=R0.width-4?rt:lf>=4?lf:bx; }
  bx=Math.max(4,Math.min(R0.width-bw-4,bx)); by=Math.max(4,Math.min(R0.height-bh-4,by));
  b.style.left=bx+"px"; b.style.top=by+"px";
  const off=e=>{ b.remove(); document.removeEventListener("pointerdown",off,true); };
  setTimeout(()=>document.addEventListener("pointerdown",off,true),0); setTimeout(()=>b.isConnected&&b.remove(),7000); }
function actTip(span,q){ const o=$s("std"), stg=o&&o.querySelector(".sd-stage"); if(!stg) return; stg.querySelectorAll(".sd-tipb").forEach(e=>e.remove());
  const k=span.dataset.k, T=ACT_TIP[k]; if(!T) return; const b=document.createElement("div"); b.className="sd-tipb "+k;
  b.innerHTML=`<small>${esc(UNITS[q.id].name)}</small><b>${T[0]}</b><p>${T[1]}</p>`; stg.appendChild(b);
  const r=span.getBoundingClientRect(), R0=stg.getBoundingClientRect(), bw=b.offsetWidth, bh=b.offsetHeight;
  let x=r.left-R0.left+r.width/2-bw/2, y=r.top-R0.top-bh-8; if(y<4) y=r.bottom-R0.top+8; x=Math.max(4,Math.min(R0.width-bw-4,x));
  b.style.left=x+"px"; b.style.top=y+"px";
  const off=e=>{ if(e.target.closest&&e.target.closest(".sd-acts span")) return; b.remove(); document.removeEventListener("pointerdown",off,true); };
  setTimeout(()=>document.addEventListener("pointerdown",off,true),0); setTimeout(()=>b.isConnected&&b.remove(),6000); }
function cardHTML(c,i,w){ const sd=side(w), d=UNITS[c.id], e=EL[d.el];
  if(c.k==="sum"){ const s=stats(c.id), ok=G.turn==="p"&&sd.en>=s.cost&&canSum(), lead=sd.leader===c.id;
    return `<button class="sd-card sum${ok?"":" dis"}${G.sel&&G.sel.ci===i?" on":""}${frameCls()}" data-ci="${i}" style="--ec:${e.color}">
      <span class="sd-cost">${s.cost}</span><span class="sd-art">${r2face(c.id,"r2-face")}</span>
      <b>${esc(d.name)}</b><small>${lead?CROWN+" Leader · ":""}${icon("heal")}${s.hp+(lead?2:0)} ${icon("swords")}${s.atk}</small>${!ok&&G.turn==="p"&&whyNot(c)?`<em class="sd-why">${esc(whyNot(c)[0])}</em>`:""}</button>`; }
  const q=G.pieces.find(o=>o.uid===c.pu), ok=G.turn==="p"&&q&&q.alive&&!q.acted&&sd.en>=moveCost(c.m)&&moveTargets(q,c.m).length;
  return `<button class="sd-card mv ${c.m.kind}${ok?"":" dis"}${G.sel&&G.sel.ci===i?" on":""}${frameCls()}" data-ci="${i}" style="--ec:${e.color}">
    <span class="sd-cost">${moveCost(c.m)}</span><span class="sd-art">${moveArt(c.id,c.m)}<i class="sd-shape">${shapeSVG(c.m)}</i></span>
    <b>${esc(c.m.name)}</b><small>${c.m.kind==="ult"?"Ultimate · ":""}${esc(d.name)}</small>${!ok&&G.turn==="p"?`<em class="sd-why">${esc(whyNot(c)?whyNot(c)[0]:"")}</em>`:""}</button>`; }
/* painted skill card art: art/std/cards/<hero>_<n>.webp, n = the move's place among the hero's cards */
const CARD_ART=new Set(["agroth_1", "blue_1", "blue_2", "cap1_1", "cap1_2", "cap1_3", "cap2_1", "cap2_2", "cap2_3", "dracnis_1", "dracnis_2", "hattori_1", "hattori_2", "hattori_3", "hugo_1", "hugo_2", "hugo_3", "iron_sentry_1", "iron_sentry_2", "jex_1", "jex_2", "kindrix_1", "kindrix_2", "moses_1", "moses_2", "moses_3", "regalis_1", "regalis_2", "regalis_3", "reisu_1", "reisu_2", "reisu_3", "riven_1", "riven_2", "riven_3", "roy_1", "roy_2", "roy_3", "seal_keeper_1", "seal_keeper_2", "seal_keeper_3", "torch_1", "torch_2", "torch_3"]);
const AREA_SHORT={single:"One enemy",back:"One enemy",soaked:"One enemy",row:"Whole row",column:"Whole column",front:"Line of 3",all:"Burst 3x3",splash:"Cross",self:"Self",ally:"One ally",allies:"Team"};
const reachShort=m=>m.area==="self"||m.area==="allies"?"On self":m.area==="ally"?"Ally, 2 tiles":m.range==="melee"?"Melee":"Range "+RANGED;
function moveArt(id,m){ const k=id+"_"+(cardMoves(id).indexOf(m)+1); if(CARD_ART.has(k)) return `<img class="sd-mart" src="art/std/cards/${k}.webp" alt="" loading="lazy">`;
  const tags=[m.combo&&STATE_NAME[m.combo]?STATE_NAME[m.combo]:"",m.shield?"Shield":"",m.heal&&!m.power?"Heal":""].filter(Boolean);
  return `<span class="sd-noart ${m.kind==="ult"?"ult":""}"><span class="na-face">${r2face(id,"r2-face")}</span><i class="na-shape">${shapeSVG(m)}</i>
    <span class="na-tx"><b>${reachShort(m)}</b><em>${AREA_SHORT[m.area||"single"]||""}</em>${tags.map(t=>`<u>${t}</u>`).join("")}</span></span>`; }
function shapeSVG(m){ const A=m.area||"single", cells=[];
  const on=(x,y)=>cells.push(`<rect x="${x*6+1}" y="${y*6+1}" width="5" height="5" rx="1"/>`);
  if(A==="row") for(let x=0;x<3;x++) on(x,0); else if(A==="column") for(let y=0;y<3;y++) on(1,y);
  else if(A==="all") for(let x=0;x<3;x++) for(let y=0;y<3;y++) on(x,y); else if(A==="splash"){ on(1,0);on(0,1);on(1,1);on(2,1);on(1,2); }
  else if(A==="front"){ on(0,1);on(1,1);on(2,1); } else on(1,1);
  return `<svg viewBox="0 0 19 19">${cells.join("")}</svg>`; }
const capFull=w=>!!(G&&G.relic&&piecesOf(w).length>=RELIC_CAP);
const canSum=()=>capFull("p")?piecesOf("p").length>0:homeFree();
const homeFree=()=>homeRows("p").some(y=>[...Array(NX).keys()].some(x=>inB(x,y)&&!pieceAt(x,y)&&!itemAt(x,y)));
function pieceArt(q){ const F=q.form&&formOf(q.id); const src=F?F.src:(heroArt(q.id)||(UNITS[q.id].figFull)); const look=F?F.look:lookOf(q.id);
  const want=q.side==="p"?"r":"l"; return {src,flip:look!==want}; }

function render(){ if(!G||G.sim||!$s("std")) return; const o=$s("std"); fitBoard();
  // tiles
  const hl=highlights();
  o.querySelectorAll(".sd-tiles polygon").forEach(t=>{ const x=+t.dataset.x, y=+t.dataset.y, k=x+","+y; t.setAttribute("class",(isWall(x,y)?"wall":isCrown(x,y)?"crown":homeRows("p").includes(y)?"home-p":homeRows("e").includes(y)?"home-e":"")+(itemAt(x,y)?" itm":"")+(G.insItem===k?" itsel":"")+(hl[k]?" "+hl[k]:"")); });
  o.querySelectorAll(".sd-prop").forEach(el=>{ const x=+el.dataset.x, y=+el.dataset.y, k=x+","+y;
    if(el.classList.contains("wall")) el.classList.toggle("behind",!!pieceAt(x,y-1));
    else el.className="sd-prop crown"+(scores(x,y)?"":" dark")+(hl[k]?" "+hl[k]:""); });
  // pieces
  const lay=o.querySelector(".sd-pieces"), seen=new Set();
  for(const q of G.pieces){ let el=lay.querySelector(`[data-pu="${q.uid}"]`);
    if(!q.alive){ if(el&&!el.classList.contains("dead")){ el.classList.add("dead"); setTimeout(()=>el.isConnected&&el.classList.contains("dead")&&el.remove(),900); } continue; }
    if(el&&el.classList.contains("dead")){ el.remove(); el=null; }
    seen.add(q.uid); const A=pieceArt(q);
    if(!el){ el=document.createElement("div"); el.className="sd-pc "+q.side; el.dataset.pu=q.uid; el.innerHTML=`<div class="sd-base"></div><div class="sd-up"><img alt=""><div class="sd-bar"><i></i><em></em></div><div class="sd-tags"></div><div class="sd-acts"></div></div>`; lay.appendChild(el); }
    const im=el.querySelector("img"); if(im.getAttribute("src")!==A.src) im.src=A.src; im.classList.toggle("fl",A.flip);
    if(GEO){ const [px,py]=GEO.pt(q.x+.5,q.y+.55); el.style.left=px+"px"; el.style.top=(py-liftAt(q.x,q.y))+"px"; el.style.setProperty("--pw",(GEO.tw(q.y+.5)*(G.relic?(G.skin.sq?.92:.6):.72))+"px"); } el.style.zIndex=11+q.y*2;
    el.classList.toggle("pre",!!(G._rise&&G._rise.has(q.uid))); el.classList.toggle("sel",!!(G.sel&&G.sel.pu===q.uid)); el.classList.toggle("tired",q.side===G.turn&&q.acted&&q.stepped);
    el.classList.toggle("tgt",!!hl[q.x+","+q.y]&&/tgt|ally/.test(hl[q.x+","+q.y])); el.classList.toggle("swp",hl[q.x+","+q.y]==="swap");
    el.querySelector(".sd-bar i").style.width=Math.max(0,q.hp/q.max*100)+"%"; el.querySelector(".sd-bar em").textContent=q.hp+(q.shield?` +${q.shield}`:"");
    { const a=el.querySelector(".sd-acts"), mine=q.side==="p"&&G.turn==="p"&&q.alive;
      const ar=!mine?"":q.fresh?`<span class="wait" data-k="wait">Ready next turn</span>`:q.acted&&q.stepped?`<span class="done" data-k="done">${icon("check")}Done</span>`:
        `<span class="${q.stepped?"used":"ok"}" data-k="${q.stepped?"moved":"move"}"><svg viewBox="0 0 12 12"><path d="M2 6h7M6 2.5 9.5 6 6 9.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>Move</span><span class="${q.acted?"used":"ok"}" data-k="${q.acted?"acted":"act"}">${icon("swords")}Action</span>`;
      const sr=!q.alive?"":Object.keys(q.st).filter(k=>STATE_NAME[k]).map(k=>`<span class="stt ${k}" data-k="${k}">${STATE_NAME[k]}</span>`).join("")+(q.shield>0?`<span class="stt shield" data-k="shield">Shield ${q.shield}</span>`:"")+(q.aegis>0?`<span class="stt aegis" data-k="aegis">Aegis ${q.aegis}</span>`:"")+(q.mark>0?`<span class="stt mark" data-k="mark">Mark ${q.mark}</span>`:"")+(G.horn===q.side?`<span class="stt horn" data-k="horn">Rally</span>`:"");
      const html=(ar?`<div class="ar">${ar}</div>`:"")+(sr?`<div class="sr">${sr}</div>`:""); if(a._h!==html){ a._h=html; a.innerHTML=html; } }
    el.querySelector(".sd-tags").innerHTML=(q.lead?`<span class="ld">${CROWN}</span>`:"");
    el.style.setProperty("--ec",EL[q.el].color); }
  if(G.relic&&GEO){ const key=JSON.stringify(G.items)+GEO.key; if(lay._ik!==key){ lay._ik=key; lay.querySelectorAll(".sd-item").forEach(e=>e.remove());
    for(const it of [G.items.p,G.items.e]) if(it){ const I=ITEMS[it.type], [px,py]=GEO.pt(it.x+.5,it.y+.62), w=GEO.tw(it.y+.5)*.4, el=document.createElement("div");
      el.className="sd-item "+it.w+" "+it.type; el.dataset.x=it.x; el.dataset.y=it.y; el.style.cssText=`left:${px}px;top:${py}px;width:${w}px;z-index:${12+it.y*2};--ic:${I.col}`;
      el.innerHTML=`<i class="gl"></i><span class="ic">${icon(I.icon)}</span><b>${esc(I.name)}</b>`; lay.appendChild(el); } } }
  (G.towers||[]).forEach(t=>{ const el=lay.querySelector(`[data-tw="${t.i}"]`); if(!el) return; el.classList.toggle("down",!t.hp); el.querySelector(".tw-bar i").style.width=t.hp/TOWER_HP*100+"%"; el.querySelector(".tw-bar em").textContent=t.hp; });
  lay.querySelectorAll(".sd-pc").forEach(el=>{ if(!seen.has(el.dataset.pu)&&!el.classList.contains("dead")) el.remove(); });
  // bars
  const P=G.p, E=G.e, C=capOf(E.cap), MC=capOf(P.cap);
  if(G._sp!=null&&P.pts>G._sp) G._bump="p"; else if(G._se!=null&&E.pts>G._se) G._bump="e"; G._sp=P.pts; G._se=E.pts;
  o.querySelector(".sd-top").innerHTML=`
    <div class="sd-who e">${capAvatar(E.cap,"md")}<div><small>${G.net?"Friend":"Opponent"}${E.title?" · "+esc(E.title):""}${G.style?" · "+esc(G.style):""}</small><b>${esc(E.name||(C?C.name:"Captain"))}</b></div>
      <div class="sd-mini"><span>${icon("bolt")}${E.en}</span><span>${E.hand.length} hand</span><span>${E.deck.length} deck</span></div></div>
    ${G.siege?`<div class="sd-score siege ${G.turn}${G._bump?" bump-"+G._bump:""}"><div class="sc p"><small>You</small><b>${G.keep.p}</b></div>
      <div class="mid"><small>Siege · Keep HP</small><div class="bars"><i class="p" style="width:${G.keep.p/KEEP_HP*100}%"></i><i class="e" style="width:${G.keep.e/KEEP_HP*100}%"></i></div><em>${G.turn==="p"?"Your turn":"Enemy turn"}</em></div>
      <div class="sc e"><small>Enemy</small><b>${G.keep.e}</b></div></div>`:`<div class="sd-score ${G.turn}${G._bump?" bump-"+G._bump:""}"><div class="sc p"><small>You</small><b>${Math.min(P.pts,WIN)}</b></div>
      <div class="mid"><small>Score · first to ${WIN}</small><div class="bars"><i class="p" style="width:${Math.min(P.pts,WIN)/WIN*100}%"></i><i class="e" style="width:${Math.min(E.pts,WIN)/WIN*100}%"></i></div><em>${G.turn==="p"?"Your turn":"Enemy turn"}</em></div>
      <div class="sc e"><small>Enemy</small><b>${Math.min(E.pts,WIN)}</b></div></div>`}
    <div class="sd-round">${G.relic?`<button class="sd-rule" id="sdRule" title="How Relic Bridge works">Items ${itemsIn()}</button>`:""}${G.siege?`<button class="sd-rule" id="sdRule" title="How Siege works">Siege rules</button>`:""}${G.rule?`<button class="sd-rule" id="sdRule" title="${esc(ruleDesc(G.rule))}">${esc(RULES[G.rule].name)}</button>`:""}<small>Round</small><b>${Math.min(G.round,MAX_ROUNDS)}<span>/${MAX_ROUNDS}</span></b>${G.net&&G.net.left!=null?`<span class="sd-clock${G.net.left<=20?" low":""}">${G.net.left}s</span>`:""}<button class="sd-x" id="sdHelp" title="How to play">?</button><button class="sd-x" id="sdQuit" title="Match menu"><svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button></div>`;
  o.querySelector(".sd-me").innerHTML=`
    <div class="sd-who p">${capAvatar(P.cap,"md")}<div><small>You${P.title?" · "+esc(P.title):""}</small><b>${esc(MC?MC.name:"Captain")}</b></div></div>
    <div class="sd-en"><small>${WORLD.energyName}</small><b>${P.en}</b><span class="${heroN(P)>=HAND_MAX?"full":""}" title="Hero cards in your hand. Skill cards don't count.">Hand ${heroN(P)}/${HAND_MAX}</span></div>
    <button class="sd-cmd${P.cmdUsed?" used":""}" id="sdCmd" ${P.cmdUsed||G.turn!=="p"?"disabled":""} title="${esc(cmdDesc(P.cap))}"><small>Command</small><b>${esc(cmdOf(P.cap).name)}</b></button>
    <button class="sd-end" id="sdEnd" ${G.turn!=="p"||G.busy?"disabled":""}>${G.turn==="p"?"End turn":"Enemy turn…"}</button>`;
  o.classList.toggle("turn-e",G.turn==="e"); o.classList.toggle("siege",!!G.siege); o.classList.toggle("relic",!!G.relic); G._bump=null;
  if(G.siege) o.querySelectorAll(".sd-keep").forEach(el=>{ const w=el.classList.contains("e")?"e":"p"; el.querySelector("i").style.width=G.keep[w]/KEEP_HP*100+"%"; el.querySelector("b").innerHTML=`<span class="kl">${w==="e"?"Enemy":"Your"} </span>Keep ${G.keep[w]}`; });
  if(G._drag) o.querySelectorAll(".sd-hand .sd-card[data-ci]").forEach(b=>b.classList.toggle("on",!!(G.sel&&G.sel.ci===+b.dataset.ci))); else o.querySelector(".sd-hand").innerHTML=P.hand.map((c,i)=>c.k==="sum"?cardHTML(c,i,"p"):"").join("")||`<p class="sd-empty">No hero cards in hand. Tap a hero on the board to use its skills.</p>`;
  if(G._fly&&G._fly.size) P.hand.forEach((c,i)=>{ if(G._fly.has(c.u)){ const el=o.querySelector(`.sd-hand .sd-card[data-ci="${i}"]`); if(el) el.classList.add("sd-hid"); } });
  { let eh=o.querySelector(".sd-erow"); if(!eh){ if(PORTAL_ART&&!portalPre){ portalPre=1; [PORTAL_ART,IMPACT_ART,BLAST_ART,SHIELD_ART,WAVE_ART,BOLT_ART,HEAL_ART].forEach(u=>fetch(u).catch(()=>{})); } eh=document.createElement("div"); eh.className="sd-erow"; o.querySelector(".sd-stage").appendChild(eh); } eh.innerHTML=erowHTML(E);
    let pr=o.querySelector(".sd-prow"); if(!pr){ pr=document.createElement("div"); pr.className="sd-prow"; o.querySelector(".sd-stage").appendChild(pr); } pr.innerHTML=`${pileHTML(P,"p")}<small>Your deck</small>`; }
  o.querySelector(".sd-info").innerHTML=infoHTML(); kitPlace(o); clearTimeout(G._kitT); G._kitT=setTimeout(()=>{ if(G&&o.isConnected) kitPlace(o); },320);
  o.querySelector(".sd-log").innerHTML=G.log.slice(-3).map(l=>`<p class="${l.w}">${esc(l.t)}</p>`).join("")+(G.log.length>3?`<p class="more">Tap for the full log</p>`:"");
  { const ub=o.querySelector(".sd-ubar"), mine=G.pieces.filter(q=>q.alive&&q.side==="p"), my=G.turn==="p";
    const h=mine.map(q=>{ const st=!my?"":q.fresh?"wait":q.acted&&q.stepped?"done":"ok";
      return `<button class="sd-ub ${st}${G.sel&&G.sel.pu===q.uid?" sel":""}" data-ub="${q.uid}" aria-label="${esc(UNITS[q.id].name)}" style="--ec:${EL[q.el].color}"><img alt="" src="${pieceArt(q).src}" draggable="false"><i style="width:${Math.max(0,q.hp/q.max*100)}%"></i>${q.lead?`<b>${CROWN}</b>`:""}</button>`; }).join("");
    if(ub._h!==h&&!G._drag){ ub.innerHTML=h; ub._h=h; } }
  bindUI(); if(G&&G.tut) tutTick(); }
const pips=n=>`<b>${Math.min(n,WIN)}</b><span>/${WIN}</span>`;
const AREA_TXT={single:"one enemy",back:"one enemy",soaked:"one enemy",row:"every enemy in the target's row",column:"every enemy in the target's column",front:"the target and the enemies beside it",all:"the target and every enemy around it",splash:"the target and the enemies touching it",self:"itself",ally:"one ally within 2 tiles",allies:"itself and allies within 2 tiles"};
const rangeTxt=m=>m.area==="self"||m.area==="allies"?"":m.area==="ally"?"":m.range==="melee"?" next to it":` up to ${RANGED} tiles away`;
function moveInfo(m,atk,who){ const out=[], A=m.area||"single";
  if(m.power) out.push(`Hits <b>${AREA_TXT[A]||"one enemy"}</b>${rangeTxt(m)} for about <b>${Math.max(1,Math.round(atk*m.power))}</b> damage${A==="single"||A==="back"||A==="soaked"?"":" each"}.`);
  if(m.combo&&STATE_NAME[m.combo]) out.push(`Leaves the target <b>${STATE_NAME[m.combo]}</b>: it ${STATE_TIP[m.combo]}. Allies next to it with a matching Chase follow up for free.`);
  if(m.shield) out.push(`Gives <b>${AREA_TXT[A]||"itself"}</b> a <b>${Math.round(m.shield*3)}</b> point shield.`);
  if(m.heal&&!m.power) out.push(`Heals <b>${AREA_TXT[A]||"itself"}</b> for <b>${Math.round(m.heal*4)}</b> HP.`);
  if(m.kind==="ult"&&formOf(who)) out.push(`Transforms ${esc(UNITS[who].name)} into <b>${esc(formOf(who).name)}</b>.`);
  return out; }
function kitHero(){ if(!G||G.turn!=="p"||!G.sel||G.replaying||G.over) return null; const s=G.sel; let q=null;
  if(s.pu) q=G.pieces.find(o=>o.uid===s.pu); else if(s.ci!=null){ const c=G.p.hand[s.ci]; if(c&&c.k==="mv") q=G.pieces.find(o=>o.uid===c.pu); }
  return q&&q.alive&&q.side==="p"?q:null; }
const kitRange=m=>m.area==="self"||(m.heal&&!m.power)?"Self":m.area==="allies"?"All allies":m.area==="ally"?"Ally within 2":m.range==="melee"?"Melee, 1 tile":`Ranged, ${RANGED} tiles`;
function kitHTML(q){ const d=UNITS[q.id], s=G.sel, b=basicOf(q.id), st=m=>m.combo&&STATE_NAME[m.combo]?`, ${STATE_NAME[m.combo]}`:"";
  const bOk=!q.acted&&!q.fresh&&moveTargets(q,b).length;
  let h=`<div class="kh"><i class="kg" title="Drag to move"></i><b>${esc(d.name)}</b>${chaseTag(q.id)}<button class="kx" data-kx aria-label="Close">${icon("close")}</button></div>`;
  if(s.basic){ const wb=bOk?null:q.fresh?"Ready next turn":q.acted?"Already acted this turn":"No enemy in reach"; return h+`<button class="kr basic on" data-kb><span class="kc free">0</span><span class="kt"><b>${esc(b.name)}</b><small>Strike · ${kitRange(b)}${st(b)}</small></span></button><p class="kn">${wb?`<em>${esc(wb)}.</em> `:"Tap a lit enemy. "}Tap the strike again to go back.</p>`; }
  h+=`<button class="kr basic${bOk?"":" dis"}" data-kb><span class="kc free">0</span><span class="kt"><b>${esc(b.name)}</b><small>Strike · ${kitRange(b)}${st(b)}</small></span></button>`;
  const pick=s.ci!=null?G.p.hand[s.ci]:null; if(pick&&pick.k==="mv"){ const m=pick.m, okp=!q.acted&&!q.fresh&&G.p.en>=moveCost(m)&&moveTargets(q,m).length, wn=okp?null:whyNot(pick); return `<div class="kh"><b>${esc(d.name)}</b>${chaseTag(q.id)}<button class="kx" data-kx aria-label="Close">${icon("close")}</button></div><button class="kr ${m.kind} on" data-kci="${s.ci}"><span class="kc">${moveCost(m)}</span><span class="kt"><b>${esc(m.name)}</b><small>${m.kind==="ult"?"Ultimate · ":""}${kitRange(m)}${st(m)}</small></span></button><p class="kn">${wn?`<em>${esc(wn[0])}.</em> ${esc(wn[1]||"")}`:"Tap a lit target."} Tap the skill again to go back.</p>`; }
  cardMoves(q.id).forEach(m=>{ const ci=G.p.hand.findIndex(c=>c.k==="mv"&&c.pu===q.uid&&c.m===m), c=ci>=0?G.p.hand[ci]:null;
    const ok=c&&!q.acted&&!q.fresh&&G.p.en>=moveCost(m)&&moveTargets(q,m).length, why=!c?"In your deck":ok?"":((whyNot(c)||[""])[0]);
    h+=`<button class="kr ${m.kind}${ci>=0&&s.ci===ci?" on":""}${ok?"":" dis"}${c?"":" out"}" ${ci>=0?`data-kci="${ci}"`:"disabled"}><span class="kc">${moveCost(m)}</span><span class="kt"><b>${esc(m.name)}</b><small>${m.kind==="ult"?"Ultimate · ":""}${kitRange(m)}${st(m)}</small>${why?`<em>${esc(why)}</em>`:""}</span></button>`; });
  return h; }
function kitPlace(o){ let k=o.querySelector(".sd-kit"); const q=kitHero(); if(!q||G._drag){ if(k) k.remove(); o.classList.remove("kitw"); return; }
  const stg=o.querySelector(".sd-stage"); if(!stg) return;
  if(!k){ k=document.createElement("div"); k.className="sd-kit"; stg.appendChild(k); kitDrag(o,k);
    k.addEventListener("click",e=>{ e.stopPropagation(); if(!G||G.turn!=="p"||G.busy||G.replaying) return; const q=kitHero(); if(!q) return;
      if(e.target.closest("[data-kx]")){ if(G.tut) return; G.sel=null; render(); return; }
      if(e.target.closest("[data-kb]")){ if(G.tut&&!tutAllow("tile",{x:q.x,y:q.y})) return; G.sel=G.sel&&G.sel.basic?{pu:q.uid}:{pu:q.uid,basic:true}; render(); return; }
      const c=e.target.closest("[data-kci]"); if(c){ const i=+c.dataset.kci; if(G.tut&&!tutAllow("card",i)) return; G.sel=G.sel&&G.sel.ci===i?{pu:q.uid}:{ci:i}; render(); } }); }
  const html=kitHTML(q); if(k._h!==html){ k._h=html; k.innerHTML=html; }
  kitPos(o,k,q); kitOff(o,k); }
/* the panel goes beside the hero; a drag on its title bar moves it, and it stays moved for the rest of the match */
function kitOff(o,k){ const f=G.kitOff; k.style.transform=""; if(!f) return; const host=k.parentNode===o?o:o.querySelector(".sd-stage")||o;
  const H=host.getBoundingClientRect(), r=k.getBoundingClientRect(); const dx=Math.max(H.left+2-r.left,Math.min(H.right-2-r.right,f.x)), dy=Math.max(H.top+2-r.top,Math.min(H.bottom-2-r.bottom,f.y));
  k.style.transform=`translate(${Math.round(dx)}px,${Math.round(dy)}px)`; }
function kitDrag(o,k){ k.addEventListener("pointerdown",e=>{ const h=e.target.closest(".kh"); if(!h||e.target.closest("[data-kx],.sd-chz")||e.button>0) return; e.stopPropagation(); e.preventDefault();
    const f0=G.kitOff||{x:0,y:0}, x0=e.clientX, y0=e.clientY, id=e.pointerId; let moved=false; k.classList.add("drag"); try{ k.setPointerCapture(id); }catch(_){}
    const mv=ev=>{ if(ev.pointerId!==id||!G) return; const dx=ev.clientX-x0, dy=ev.clientY-y0; if(!moved&&Math.hypot(dx,dy)<4) return; moved=true; G.kitOff={x:f0.x+dx,y:f0.y+dy}; kitOff(o,k); };
    const end=ev=>{ if(ev.pointerId!==id) return; k.classList.remove("drag"); k.removeEventListener("pointermove",mv); k.removeEventListener("pointerup",end); k.removeEventListener("pointercancel",end);
      if(moved&&G){ const t=k.style.transform.match(/-?[\d.]+/g); if(t) G.kitOff={x:+t[0],y:+t[1]}; k._dragT=Date.now(); } };
    k.addEventListener("pointermove",mv); k.addEventListener("pointerup",end); k.addEventListener("pointercancel",end); });
  k.addEventListener("click",e=>{ if(k._dragT&&Date.now()-k._dragT<350){ e.stopPropagation(); e.preventDefault(); } },true); }
function kitPos(o,k,q){ const stg=o.querySelector(".sd-stage");
  const up=o.querySelector(`.sd-pc[data-pu="${q.uid}"] .sd-up`); if(!up) return;
  const R=stg.getBoundingClientRect(), r=up.getBoundingClientRect(), wide=innerHeight>innerWidth&&R.width<560; k.classList.toggle("wide",wide); o.classList.toggle("kitw",wide); if(wide){ k.classList.remove("dock"); k.style.right=""; }
  if(wide){ if(k.parentNode!==o) o.appendChild(k); const O=o.getBoundingClientRect(), kh=k.offsetHeight; let y=R.bottom-O.top-2; y=Math.max(4,Math.min(O.height-kh-70,y)); k.style.left="4px"; k.style.top=Math.round(y)+"px"; return; }
  const sd=o.querySelector(".sd-side"); if(!wide&&sd&&R.width<700&&innerWidth>innerHeight){ if(k.parentNode!==o) o.appendChild(k); k.classList.add("wide","dock"); o.classList.add("kitw"); const O=o.getBoundingClientRect(), S=sd.getBoundingClientRect(); k.style.left=Math.round(S.left-O.left+4)+"px"; k.style.right=Math.round(O.right-S.right+4)+"px"; k.style.top=Math.round(S.top-O.top+4)+"px"; return; }
  k.classList.remove("dock"); k.style.right=""; if(k.parentNode!==stg) stg.appendChild(k);
  const kw=k.offsetWidth, kh=k.offsetHeight;
  const gap=4+r.width*.6, L=r.left-R.left-kw-gap, Rt=r.right-R.left+gap, fitL=L>=4, fitR=Rt+kw<=R.width-4, outer=(r.left+r.width/2-R.left)<R.width/2?"l":"r";
  let x=outer==="l"?(fitL?L:fitR?Rt:4):(fitR?Rt:fitL?L:R.width-kw-4); x=Math.max(4,Math.min(R.width-kw-4,x));
  let y=r.top-R.top+r.height*.45-kh/2; y=Math.max(4,Math.min(R.height-kh-4,y)); k.style.left=Math.round(x)+"px"; k.style.top=Math.round(y)+"px"; }
function chaseTag(id){ const ch=UNITS[id]&&UNITS[id].chase; return ch&&STATE_NAME[ch.on]?`<span class="sd-chz ${ch.on}" title="Strikes for free when an enemy next to it is ${STATE_NAME[ch.on]}">Chase: ${STATE_NAME[ch.on]}</span>`:""; }
function unitInfo(q){ const d=UNITS[q.id], b=basicOf(q.id);
  return `<b>${esc(q.form?formOf(q.id).name:d.name)} ${chaseTag(q.id)} <button class="sd-rp" id="sdDet">${icon("info")} Details</button></b><p>${q.side==="p"?"":"Enemy · "}${q.hp}/${q.max} HP · ${q.atk} ATK · ${q.armor} armour${Object.keys(q.st).map(k=>` · ${STATE_NAME[k]}: ${STATE_TIP[k]}`).join("")}</p>${q.side==="p"?`<p>${q.stepped?(q.fresh?"Just arrived":"Moved"):"Can move 1 tile"} · ${q.acted?(q.fresh?"ready next turn":q.st.knockdown?"Knocked Down this turn":q.st.stagger?"Staggered this turn":"Action used"):`Free strike: <i>${esc(b.name)}</i>, about ${Math.max(1,Math.round(q.atk*(b.power||1)))} damage${rangeTxt(b)}`}</p>`:`<p>Strike: <i>${esc(b.name)}</i>${rangeTxt(b)}. Tap it again for its full card.</p>`}`; }
function infoHTML(){ const s=G.sel; if(!s&&G.insp&&!G.replaying){ const iq=G.pieces.find(o=>o.uid===G.insp&&o.alive); if(iq) return unitInfo(iq); } if(G.replaying) return `<b>Replay</b><p>Watching the enemy's last turn again.</p>`;
  if(!s){ if(G.turn!=="p") return `<p><b class="et">${G.net?"Friend's turn":"Enemy turn"}</b> ${G.net?"Your friend is playing.":"The enemy is moving."} Your turn comes next.</p>`;
    const R=G.recap; if(R&&R.lines.length) return `<b>${G.net?"Your friend's turn":"Enemy turn"} <button class="sd-rp" id="sdReplay">${icon("replay")} Replay</button></b><p class="rc">${R.lines.slice(-6).map(esc).join(" · ")}</p>`;
    if(G.relic&&G.insItem){ const it=itemAt(...G.insItem.split(",").map(Number)); if(it){ const I=ITEMS[it.type]; return `<b>${esc(I.name)} <span class="ic">${it.w==="p"?"Your side":"Enemy side"}</span></b><p>${I.tip}</p><p class="tap">Step a unit onto it to take it. Anyone can take either item.</p>`; } }
    return `<p>Tap one of your heroes to move it and open its skills. Tap a hero card on the right to place a new hero.${G.relic?" Tap an item tile to see what it does.":""}</p>`; }
  if(s.ci!=null){ const c=G.p.hand[s.ci]; if(!c) return ""; const d=UNITS[c.id];
    if(c.k==="sum"){ const st=stats(c.id), b=basicOf(c.id), ch=d.chase, mv=cardMoves(c.id);
      return `<b>${esc(d.name)} ${chaseTag(c.id)} <span class="ic">${st.cost} ${WORLD.energyName}</span></b><p>${capFull("p")?`Your board is full (${RELIC_CAP} units). Tap one of your units to <b>swap</b> it out: this hero takes its tile and that unit goes back to your hand.`:`Summon onto a glowing tile in your back ${G.relic?"row":"two rows"}.`} <b>${st.hp} HP</b>, <b>${st.atk} ATK</b>.</p>
        <p>Free strike: <i>${esc(b.name)}</i>, about <b>${Math.max(1,Math.round(st.atk*(b.power||1)))}</b> damage to one enemy${rangeTxt(b)}${b.combo?`, leaves it ${STATE_NAME[b.combo]}`:""}.</p>
        ${whyNot(c)?`<p class="no">Can't summon now: ${whyNot(c)[1]}</p>`:""}${ch&&STATE_NAME[ch.on]?`<p>Chase: attacks for free when an enemy next to it is ${STATE_NAME[ch.on]}.</p>`:""}${mv.length?`<p>Adds ${mv.map(m=>`<i>${esc(m.name)}</i>`).join(", ")} to your deck.</p>`:""}`; }
    const m=c.m, q=G.pieces.find(o=>o.uid===c.pu), atk=q?q.atk:stats(c.id).atk;
    return `<b>${esc(m.name)} <span class="ic">${moveCost(m)} ${WORLD.energyName}</span></b><p class="who">${m.kind==="ult"?"Ultimate · ":"Skill · "}${esc(d.name)}</p>${moveInfo(m,atk,c.id).map(t=>`<p>${t}</p>`).join("")}${whyNot(c)?`<p class="no">Can't use it now: ${whyNot(c)[1]}</p>`:`<p class="tap">Tap a glowing tile to use it.</p>`}`; }
  const q=G.pieces.find(o=>o.uid===s.pu); if(!q) return ""; return unitInfo(q); }
function highlights(){ const h=hl0(); if(G&&G.tut) for(const k in h){ const [x,y]=k.split(",").map(Number); if(!["reach","from","thr","mvr"].includes(h[k])&&!tutAllow("tile",{x,y})) delete h[k]; } return h; }
function reachTiles(q,m,h){ const A=m.area||"single"; if(A==="self"||A==="allies"||(m.heal&&!m.power)) return; const r=A==="ally"?2:reach(m);
  for(let x=0;x<NX;x++) for(let y=0;y<NY;y++){ if(inReach(x,y,q.x,q.y,r)&&!h[x+","+y]) h[x+","+y]="reach"; } }
function potSteps(q){ const s0=q.stepped, k0=q.st.knockdown; q.stepped=false; delete q.st.knockdown; try{ return stepsFor(q); } finally{ q.stepped=s0; if(k0) q.st.knockdown=k0; } }
function threatTiles(q,h,withMoves){ const ms=[basicOf(q.id),...cardMoves(q.id)].filter(m=>m&&!(m.area==="self"||m.area==="allies"||m.area==="ally"||(m.heal&&!m.power)));
  const r=ms.reduce((a,m)=>Math.max(a,reach(m)),0), from=[[q.x,q.y]], mv=withMoves?potSteps(q):[];
  mv.forEach(([x,y])=>{ if(!h[x+","+y]) h[x+","+y]="mvr"; from.push([x,y]); });
  if(r) from.forEach(([fx,fy])=>{ for(let x=0;x<NX;x++) for(let y=0;y<NY;y++){ const k=x+","+y; if(inReach(x,y,fx,fy,r)&&!h[k]&&!isWall(x,y)&&!(x===q.x&&y===q.y)) h[k]="thr"; } }); }
function hl0(){ const h={}; if(!G) return h;
  const iq=G.insp&&G.pieces.find(o=>o.uid===G.insp&&o.alive);
  if(iq&&!(G.turn==="p"&&G.sel)){ h[iq.x+","+iq.y]="from"; threatTiles(iq,h,true); return h; }
  if(G.turn!=="p"||!G.sel) return h;
  const s=G.sel;
  if(s.ci!=null){ const c=G.p.hand[s.ci]; if(!c) return h;
    if(c.k==="sum"){ if(G.p.en>=stats(c.id).cost&&capFull("p")){ piecesOf("p").forEach(q=>h[q.x+","+q.y]="swap"); return h; } if(G.p.en>=stats(c.id).cost) homeRows("p").forEach(y=>{ for(let x=0;x<NX;x++) if(inB(x,y)&&!pieceAt(x,y)&&!itemAt(x,y)) h[x+","+y]="place"; }); return h; }
    const q=G.pieces.find(o=>o.uid===c.pu); if(q&&q.alive&&(q.acted||G.p.en<moveCost(c.m))){ reachTiles(q,c.m,h); h[q.x+","+q.y]="from"; return h; } if(!q||!q.alive||q.acted||G.p.en<moveCost(c.m)) return h;
    reachTiles(q,c.m,h); h[q.x+","+q.y]="from"; moveTargets(q,c.m).forEach(t=>h[t.x+","+t.y]=t.side==="p"?"ally":"tgt"); return h; }
  const q=G.pieces.find(o=>o.uid===s.pu); if(!q) return h; h[q.x+","+q.y]="from"; if(q.side!=="p"){ threatTiles(q,h,true); return h; }
  if(s.basic){ const b=basicOf(q.id); if(!q.acted&&!q.fresh) moveTargets(q,b).forEach(t=>h[t.x+","+t.y]="tgt"); reachTiles(q,b,h); return h; }
  stepsFor(q).forEach(([x,y])=>h[x+","+y]="step"); if(!q.acted) moveTargets(q,basicOf(q.id)).forEach(t=>h[t.x+","+t.y]="tgt"); threatTiles(q,h,!q.stepped); return h; }

async function tapTile(x,y){ if(G&&!G.over&&!G.tut&&(G.turn!=="p"||G.replaying)){ const a0=pieceAt(x,y); if(!a0&&G.relic&&itemAt(x,y)){ itemPop(x,y); return; } if(a0&&G.insp===a0.uid) unitPop(a0); else G.insp=a0?a0.uid:null; render(); return; }
  if(!G||G.turn!=="p"||G.busy||G.over||G.replaying) return; if(G.tut&&!tutAllow("tile",{x,y})) return; const s=G.sel, at=pieceAt(x,y), hl=highlights()[x+","+y];
  const ii=G.insItem; G.insItem=null;
  G.busy=true; try{
  if(s&&s.ci!=null){ const c=G.p.hand[s.ci];
    if(c&&c.k==="sum"&&hl==="place"){ G.sel=null; await doSummon("p",s.ci,x,y); netSend({t:"sum",ci:s.ci,x,y}); return; }
    if(c&&c.k==="sum"&&hl==="swap"&&at){ swapAsk(s.ci,at); return; }
    if(c&&c.k==="mv"&&at&&(hl==="tgt"||hl==="ally"||(hl==="from"&&["self","allies"].includes(c.m.area)))){ const q=G.pieces.find(o=>o.uid===c.pu); G.sel=null; await doMove(q,c.m,at,s.ci); netSend({t:"mv",pu:q.uid,ci:s.ci,x,y}); return; }
    if(c&&c.k==="mv"&&at&&hl==="from"&&!["self","allies"].includes(c.m.area)){ return; } }
  if(s&&s.pu){ const q=G.pieces.find(o=>o.uid===s.pu);
    if(q&&hl==="step"){ await doStep(q,x,y); netSend({t:"step",pu:q.uid,x,y}); G.sel={pu:q.uid}; return; }
    if(q&&at&&hl==="tgt"){ G.sel=null; await doMove(q,basicOf(q.id),at,null); netSend({t:"mv",pu:q.uid,ci:null,x,y}); return; } }
  if(at&&at.side==="p"){ G.insp=null; G.sel=(s&&s.pu===at.uid)?null:{pu:at.uid}; return; }
  if(at){ if(G.tut){ G.sel={pu:at.uid}; return; } G.sel=null; if(G.insp===at.uid){ G.insp=null; unitPop(at); } else G.insp=at.uid; return; }
  if(G.relic&&!at&&itemAt(x,y)){ itemPop(x,y); if(!s) G.insItem=x+","+y; return; }
  G.sel=null; G.insp=null;
  } finally { if(G){ G.busy=false; render(); } } }
function bindUI(){ const o=$s("std");
  o.querySelectorAll(".sd-card").forEach(b=>b.onclick=()=>{ if(G.turn!=="p"||G.busy||G.replaying) return; const i=+b.dataset.ci; if(G.tut&&!tutAllow("card",i)) return; G.sel=G.sel&&G.sel.ci===i?null:{ci:i}; render(); });
  const e=$s("sdEnd"); if(e) e.onclick=async()=>{ if(G.turn!=="p"||G.busy) return; if(G.tut&&!tutAllow("end")) return; G.busy=true; G.sel=null; render(); try{ await endTurn("p"); if(G) netSend({t:"end"}); } finally{ if(G){ G.busy=false; render(); } } };
  const c=$s("sdCmd"); if(c) c.onclick=async()=>{ if(G.turn!=="p"||G.busy||G.p.cmdUsed||G.tut) return; if(!confirmCmd()) return; G.busy=true; try{ await useCmd("p"); if(G) netSend({t:"cmd"}); } finally{ if(G){ G.busy=false; render(); } } };
  const q=$s("sdQuit"); if(q) q.onclick=()=>{ if(G.tut){ tutEnd(false); return; } if(G.over){ closeStd(); return; } matchMenu(); };
  const h=$s("sdHelp"); if(h) h.onclick=()=>helpBox();
  const r=$s("sdReplay"); if(r) r.onclick=e=>{ e.stopPropagation(); replay(); };
  const dt=$s("sdDet"); if(dt) dt.onclick=e=>{ e.stopPropagation(); const id=G.sel?G.sel.pu:G.insp, q=id&&G.pieces.find(o=>o.uid===id); if(q) unitPop(q); };
  const ru=$s("sdRule"); if(ru) ru.onclick=()=>ruleBox();
  const lg=o.querySelector(".sd-log"); if(lg) lg.onclick=()=>logBox(); }
const confirmCmd=()=>true;

/* ---------- little effects ---------- */
function pcEl(q){ return $s("std")&&$s("std").querySelector(`[data-pu="${q.uid}"]`); }
function fx(k,q,txt){ if(G.fast) return; requestAnimationFrame(()=>{ const el=pcEl(q); if(!el) return;
  if(k==="hop"||k==="drop"||k==="hit"||k==="ko"){ el.classList.remove(k); void el.offsetWidth; el.classList.add(k); if(k!=="ko") setTimeout(()=>el.classList.remove(k),600); }
  if(txt){ const n=document.createElement("span"); n.className="sd-num "+k; n.textContent=txt; el.querySelector(".sd-up").appendChild(n); setTimeout(()=>n.remove(),1000); } }); }
function banner(t,sub,w,big,chase){ if(G.fast) return; const o=$s("std"); if(!o) return; const b=document.createElement("div");
  b.className=`sd-ban ${w}${big?" big":""}${chase?" chase":""}`; b.innerHTML=`<small>${esc(sub)}</small><b>${esc(t)}</b>`; o.appendChild(b); const d=G.tut?2000:1100*SPD(); b.style.animationDuration=d+"ms"; setTimeout(()=>b.remove(),d); }
function turnFlash(t,w){ const o=$s("std"); if(!o) return; o.querySelectorAll(".sd-turn").forEach(x=>x.remove()); const b=document.createElement("div"); b.className="sd-turn "+(w||"p");
  const sub=w==="e"?(G.net?"Your friend is playing. Watch the board.":"The enemy is moving. Watch the board."):"Move your units, play cards, then End Turn.";
  b.innerHTML=`<div><small>Round ${Math.min(G.round,MAX_ROUNDS)}${G.rule?" · "+esc(RULES[G.rule].name):""}</small><b>${esc(t)}</b><span>${sub}</span></div>`; o.appendChild(b); const d=1600*Math.max(.6,SPD()); b.style.animationDuration=d+"ms"; setTimeout(()=>b.remove(),d+50); }
async function formFlip(q,F){ if(G.fast) return; const o=$s("std"); const b=document.createElement("div"); b.className="sd-flip";
  b.innerHTML=`<div class="sd-fc"><div class="f a">${r2face(q.id,"r2-face")}<b>${esc(UNITS[q.id].name)}</b></div><div class="f b"><img src="${F.src}" alt=""><b>${esc(F.name)}</b></div></div>`;
  o.appendChild(b); await sleep(1500); b.remove(); render(); }
function log(w,t){ G.log.push({w,t,r:G.round}); if(G.turn==="e") snap(t); }

/* ---------- layout: size the board to its box ---------- */
function tilePolys(){ const P=homog(G.skin.quad); let h="";
  for(let y=0;y<NY;y++) for(let x=0;x<NX;x++){ const pts=[P(x,y),P(x+1,y),P(x+1,y+1),P(x,y+1)].map(p=>p.map(v=>v.toFixed(1)).join(",")).join(" "); h+=`<polygon data-x="${x}" data-y="${y}" points="${pts}"/>`; }
  return h; }
function propsHTML(){ const K=G.skin;
  return WALLS.map(([x,y])=>`<div class="sd-prop wall" data-x="${x}" data-y="${y}"><img alt="" src="${K.block}"></div>`).join("")+
    (G.towers||[]).map(t=>`<div class="sd-prop wall tower ${t.side}" data-x="${t.x}" data-y="${t.y}" data-tw="${t.i}"><img alt="" src="${K.block}"><div class="tw-bar"><i></i><em></em></div><b class="tw-tag">Tower</b></div>`).join("")+
    CROWNS.map(([x,y])=>`<div class="sd-prop crown" data-x="${x}" data-y="${y}" style="--ct:${K.ct}"><img alt="" src="${K.crown}"><i class="hl"></i></div>`).join(""); }
let GEO=null;
const CROWN_AR=.78, BLOCK_AR=1.33;   // sprite height / width
const DEP=()=>G&&G.relic&&!G.skin.sq?NX/NY:1;   // a deeper board has shallower rows, so props and heroes are drawn flatter / smaller
function fitBoard(){ const o=$s("std"); if(!o||!G) return; const box=o.querySelector(".sd-stage"), map=o.querySelector(".sd-map"); if(!box||!map) return;
  const ub=o.querySelector(".sd-ubar"), L=ub?ub.offsetLeft+ub.offsetWidth+2:0, W=box.clientWidth-L, H=box.clientHeight, K=G.skin, key=W+"x"+H+K.bg; if(GEO&&GEO.key===key) return;
  const P=homog(K.quad), xs=K.quad.map(p=>p[0]), top=K.quad[0][1], bot=K.quad[2][1];
  const bw=Math.max(...xs)-Math.min(...xs), head=(K.quad[1][0]-K.quad[0][0])/NX*1.25;   // room for the back row's heads
  const sc=Math.min(W*0.98/bw,H*0.97/(bot-top+head+18));
  const cx=(Math.max(...xs)+Math.min(...xs))/2, ox=L+W/2-cx*sc, oy=(H-(bot-top+head)*sc)/2-(top-head)*sc;
  Object.assign(map.style,{width:K.W*sc+"px",height:K.H*sc+"px",left:ox+"px",top:oy+"px"});
  const tw=y=>(P(NX,y)[0]-P(0,y)[0])/NX*sc;
  GEO={key,sc,P,tw,pt:(x,y)=>{ const p=P(x,y); return [p[0]*sc,p[1]*sc]; }};
  o.style.setProperty("--t",Math.round(tw(2.5))+"px");
  map.querySelectorAll(".sd-keep").forEach(el=>{ const top=el.classList.contains("e"), yy=top?0:NY, [x1,y1]=GEO.pt(0,yy), [x2]=GEO.pt(NX,yy); Object.assign(el.style,{left:x1+"px",width:(x2-x1)+"px",top:y1+"px"}); });
  map.querySelectorAll(".sd-prop").forEach(el=>{ const x=+el.dataset.x, y=+el.dataset.y, crown=el.classList.contains("crown");
    const w=tw(y+1)*(crown?1.0:1.02), [fx,fy]=GEO.pt(x+.5,y+1), h=w*(crown?CROWN_AR:BLOCK_AR)*DEP();
    Object.assign(el.style,{left:(fx-w/2)+"px",top:(fy-h+w*.02)+"px",width:w+"px",height:G.relic?h+"px":"",zIndex:10+y*2}); }); }
const liftAt=(x,y)=>isCrown(x,y)&&GEO?GEO.tw(y+1)*CROWN_AR*(1-G.skin.ct)*0.95*DEP():0;

/* ---------- open / close ---------- */
function openMatch(capId,tier,opts={}){ closeStd(true); _u=0;
  const siege=opts.mode==="siege", relic=opts.mode==="relic"; let L=siege?SIEGE:relic?RELIC:LAYOUTS[opts.layout]; if(!L){ const k=Object.keys(LAYOUTS); L=LAYOUTS[k[Math.floor(Math.random()*k.length)]]; }
  const rule=opts.rule||null; if(rule==="high"&&!L.crowns.some(c=>c[0]===2)) L=LAYOUTS.courtyard;
  NX=L.w||L.n||5; NY=L.h||L.n||5; CROWNS=L.crowns; WALLS=L.walls; MAX_ROUNDS=siege?SIEGE_ROUNDS:relic?RELIC_ROUNDS:14;
  if(winBase!=null){ WIN=winBase; winBase=null; } if(relic){ winBase=WIN; WIN=RELIC_WIN; }
  const n=opts.net; RNG=n?seeded(n.seed):Math.random;
  const skin=relic?SKINS.marble:opts.skin&&SKINS[opts.skin]?SKINS[opts.skin]:skinOf(capId), eq=equip();
  G={p:null,e:null,pieces:[],log:[],round:1,turn:"p",first:"p",sel:null,tier:Math.min(tier,2),tier0:tier,capId,over:false,skin,
    mode:opts.mode||"cap",rule,layout:L.name,champ:tier===3,m:{kos:0,chases:0,maxHeld:0,cmd:false,summons:[]},_fly:new Set(),_efly:-1,_rise:new Set()};
  if(relic){ G.relic=true; const t0=shuffle(ITEM_KEYS.slice()); /* random start spot on your half (not the entry row), mirrored for the enemy so both are equally far */ const spots=[]; for(let y=NY-3;y<=NY-2;y++) for(let x=0;x<NX;x++) if(inB(x,y)&&!isCrown(x,y)&&!isWall(x,y)) spots.push([x,y]); const [sx,sy]=spots.length?spots[Math.floor(rnd()*spots.length)]:L.start.p;
    G.items={p:{w:"p",type:t0[0],x:sx,y:sy,at:1},e:{w:"e",type:t0[1],x:NX-1-sx,y:NY-1-sy,at:1}}; G.itemBack={p:null,e:null}; }
  if(siege){ G.siege=true; G.keep={p:KEEP_HP,e:KEEP_HP}; G.towers=L.towers.map(([side,x,y],i)=>({i,side,x,y,hp:TOWER_HP})); }
  if(n){ const A=mkSide("p",n.A.deck,n.A.cap,n.A.leader), B=mkSide("e",n.B.deck,n.B.cap,n.B.leader);
    draw(A,4); draw(B,4); B.hand.push(...B.deck.splice(0,1));   // going second: one extra card
    const me=n.me==="A"?A:B, them=me===A?B:A, pm=n.me==="A"?n.A:n.B, pt=n.me==="A"?n.B:n.A;
    G.p=me; G.e=them; Object.assign(me,{title:pm.title,back:pm.back}); Object.assign(them,{name:pt.name,title:pt.title,back:pt.back});
    G.first=n.me==="A"?"p":"e"; G.turn=G.first; G.net={...n,flip:n.me==="B"}; G.deckIds=pm.deck.slice(); }
  else { const deck=myDeck(), lead=myLeader(deck);
    G.p=mkSide("p",deck,S.captain||"cap5",lead); Object.assign(G.p,{title:titleName(eq.title),back:eq.back}); G.deckIds=deck.slice();
    const od=oppDeck(capId); G.e=mkSide("e",od,capId,od.find(id=>!UNITS[id].minion)||od[0]); G.e.hard=tier>=2; G.e.easy=tier===0; G.e.champ=tier===3;
    G.e.title=tier===3?"Champion":""; G.style=styleOf(capId).name; G.e.back=CAP_BACK[capId]?capId:"royal";
    for(const sd of [G.p,G.e]) draw(sd,4);
    G.e.hand.push(...G.e.deck.splice(0,1)); }   // going second: one extra card
  const o=document.createElement("div"); o.id="std";
  o.innerHTML=`<div class="sd-bg"></div><div class="sd-top"></div>
    <div class="sd-stage"><div class="sd-map"><img class="sd-mapbg" alt="" src="${G.skin.bg}"><svg class="sd-tiles" viewBox="0 0 ${G.skin.W} ${G.skin.H}" preserveAspectRatio="none">${tilePolys()}</svg><div class="sd-pieces">${propsHTML()}</div>${G.siege?`<div class="sd-keep e"><b>Enemy Keep</b><i></i></div><div class="sd-keep p"><b>Your Keep</b><i></i></div>`:""}</div><div class="sd-log"></div><div class="sd-ubar"></div></div>
    <div class="sd-side"><div class="sd-info"></div><div class="sd-hand"></div><div class="sd-me"></div></div>`;
  document.body.appendChild(o); document.body.classList.add("std-on");
  o.querySelector(".sd-tiles").addEventListener("click",e=>{ const t=e.target.closest("[data-x]"); if(t) tapTile(+t.dataset.x,+t.dataset.y); });
  const litAt=(e,skip)=>{ if(G.turn!=="p") return null; const hl=highlights(); return document.elementsFromPoint(e.clientX,e.clientY).map(el=>el.closest&&el.closest(".sd-prop.crown,.sd-tiles polygon")).find(el=>el&&hl[el.dataset.x+","+el.dataset.y]&&!["from","reach","thr","mvr"].includes(hl[el.dataset.x+","+el.dataset.y])&&!(skip&&+el.dataset.x===skip.x&&+el.dataset.y===skip.y)); };
  o.querySelector(".sd-pieces").addEventListener("click",e=>{ const itm=e.target.closest(".sd-item"); if(itm){ e.stopPropagation(); tapTile(+itm.dataset.x,+itm.dataset.y); return; }   // tapping an item picture = tapping its tile
    const ac=e.target.closest(".sd-acts span"); if(ac&&G.sel){ const pp=ac.closest(".sd-pc"), qq=pp&&G.pieces.find(z=>z.uid===pp.dataset.pu), t=litAt(e,qq); if(t){ e.stopPropagation(); tapTile(+t.dataset.x,+t.dataset.y); return; } } if(ac){ const pp=ac.closest(".sd-pc"), qq=pp&&G.pieces.find(z=>z.uid===pp.dataset.pu); if(qq){ e.stopPropagation(); const was=G.sel&&G.sel.pu===qq.uid||G.insp===qq.uid; if(!was){ tapTile(qq.x,qq.y); return; } actTip(ac,qq); } return; } const c=e.target.closest(".sd-prop.crown"); if(c&&!e.target.closest(".sd-pc")){ tapTile(+c.dataset.x,+c.dataset.y); return; } const p=e.target.closest(".sd-pc"); if(!p) return; const q=G.pieces.find(z=>z.uid===p.dataset.pu);
    if(q&&G.turn==="p"){ const hl=highlights(), own=hl[q.x+","+q.y];   // a piece standing in front of a lit tile: the tap goes to the tile behind it
      if(!own||own==="from"){ const t=document.elementsFromPoint(e.clientX,e.clientY).map(el=>el.closest&&el.closest(".sd-prop.crown,.sd-tiles polygon")).find(el=>el&&hl[el.dataset.x+","+el.dataset.y]&&!["from","reach","thr","mvr"].includes(hl[el.dataset.x+","+el.dataset.y]));
        if(t){ e.stopPropagation(); tapTile(+t.dataset.x,+t.dataset.y); return; } } }
    if(q) { e.stopPropagation(); tapTile(q.x,q.y); } });
  o.querySelector(".sd-ubar").addEventListener("click",e=>{ const b=e.target.closest("[data-ub]"); if(!b||!G) return; e.stopPropagation(); const q=G.pieces.find(z=>z.uid===b.dataset.ub); if(!q||!q.alive) return; if(G.tut&&!tutAllow("tile",{x:q.x,y:q.y})) return; tapTile(q.x,q.y); });
  dragInit(o);
  addEventListener("resize",render);
  startTurn(G.first); }
// drag a card onto a tile, or drag one of your heroes to where it should go. Taps still work the same.
function dragInit(o){ let d=null;
  const can=()=>G&&!G.over&&!G.tut&&G.turn==="p"&&!G.busy&&!G.replaying;
  const tileAt=(cx,cy)=>{ for(const el of document.elementsFromPoint(cx,cy)){ const t=el.closest&&el.closest(".sd-tiles [data-x],.sd-prop.crown[data-x]"); if(t) return {x:+t.dataset.x,y:+t.dataset.y}; if(el.closest&&el.closest(".sd-side,.sd-top")) return null; } return null; };
  const hov=t=>{ o.querySelectorAll(".sd-tiles .dhov").forEach(p=>p.classList.remove("dhov")); if(!t) return; const p=o.querySelector(`.sd-tiles [data-x="${t.x}"][data-y="${t.y}"]`); if(p) p.classList.add("dhov"); };
  const stop=()=>{ if(d&&d.gh) d.gh.remove(); hov(null); d=null; if(G) G._drag=false; };
  o.addEventListener("dragstart",e=>e.preventDefault());
  o.addEventListener("pointerdown",e=>{ if(d||e.button>0||!can()) return; let src=null;
    const c=e.target.closest(".sd-hand .sd-card[data-ci]");
    if(c) src={ci:+c.dataset.ci,el:c};
    else { const b=e.target.closest("[data-ub]"), f=!b&&e.target.closest(".sd-pc .sd-up")&&e.target.closest(".sd-pc"), t=!b&&!f&&e.target.closest(".sd-tiles [data-x]"), q=b?G.pieces.find(z=>z.uid===b.dataset.ub):f?G.pieces.find(z=>z.uid===f.dataset.pu):t?pieceAt(+t.dataset.x,+t.dataset.y):null;
      if(q&&q.alive&&q.side==="p"&&!q.fresh) src={pu:q.uid,el:b||null,img:pieceArt(q).src}; }
    if(src) d={src,x0:e.clientX,y0:e.clientY,on:false,id:e.pointerId}; });
  o.addEventListener("pointermove",e=>{ if(!d||e.pointerId!==d.id) return;
    if(!d.on){ if(Math.hypot(e.clientX-d.x0,e.clientY-d.y0)<12) return; if(!can()){ stop(); return; }
      d.on=true; G._drag=true; const s=d.src; G.sel=s.ci!=null?{ci:s.ci}:{pu:s.pu}; render();
      let gh; if(s.ci!=null&&s.el){ const r=s.el.getBoundingClientRect(); gh=s.el.cloneNode(true); gh.style.width=r.width+"px"; gh.style.height=r.height+"px"; }
      else { gh=document.createElement("div"); gh.innerHTML=`<img alt="" src="${s.img}">`; gh.classList.add("unit"); }
      gh.classList.add("sd-ghost"); document.body.appendChild(gh); d.gh=gh; }
    e.preventDefault(); d.gh.style.left=e.clientX+"px"; d.gh.style.top=e.clientY+"px"; const t=tileAt(e.clientX,e.clientY), h=t&&highlights()[t.x+","+t.y]; hov(h&&h!=="from"&&h!=="reach"?t:null); });
  const up=e=>{ if(!d||e.pointerId!==d.id) return; const on=d.on; if(!on){ d=null; return; }
    o._dragT=Date.now(); const t=e.type==="pointerup"&&tileAt(e.clientX,e.clientY); stop();
    if(!G) return; const h=t&&highlights()[t.x+","+t.y];
    if(t&&h&&h!=="from"&&h!=="reach") tapTile(t.x,t.y); else render(); };
  o.addEventListener("pointerup",up); o.addEventListener("pointercancel",up);
  o.addEventListener("click",e=>{ if(o._dragT&&Date.now()-o._dragT<350){ e.stopPropagation(); e.preventDefault(); } },true); }
function closeStd(silent){ GEO=null; NX=NY=5; if(winBase!=null){ WIN=winBase; winBase=null; } const o=$s("std"); if(o) o.remove(); document.body.classList.remove("std-on"); removeEventListener("resize",render);
  if(G&&G.net&&G.net.gid===NET.gid) netClose();
  if(!silent&&G&&!G.over){ SD().played=(SD().played||0)+1; save(); } G=null; if(!silent&&typeof renderHub==="function") renderHub(); }
async function finish(who,why){ if(G.over) return; G.over=true; G.winner=who; G._why=why; G._wf=G._fl; if(G.sim) return; render(); const s=SD(); s.played=(s.played||0)+1;
  const C=capOf(G.capId), lines=G.net&&why==="Desync"?[]:progress(who,why);
  save(); if(typeof refreshTop==="function") refreshTop();
  await sleep(G.fast?0:700);
  const o=$s("std"); if(!o) return; o.querySelectorAll(".sd-wait,.sd-over").forEach(x=>x.remove()); const b=document.createElement("div"); b.className="sd-over "+(who==="p"?"win":who==="e"?"lose":"draw");
  const line=G.net?"":who==="p"?(C&&C.lose?C.lose[Math.floor(Math.random()*C.lose.length)]:""):(C&&C.win?C.win[Math.floor(Math.random()*C.win.length)]:"");
  const WHY={Siege:"Keep broken",Time:"Time's up",Wipe:"No units left",Surrender:"You gave up",Resign:"Your friend gave up",Left:"Your friend left",Desync:"Match stopped"};
  const again=G.mode==="ladder"?"Next ladder match":G.mode==="champ"?"Rematch":"Play again";
  b.innerHTML=`<div class="sd-ob"><small>${esc(modeName())} · ${WHY[why]||"First to "+WIN+" points"}</small><h2>${who==="p"?"Victory":who==="e"?"Defeat":why==="Desync"?"No result":"Draw"}</h2>
    <p class="sc">${G.siege?`Keeps ${G.keep.p} – ${G.keep.e}`:`${G.p.pts} – ${G.e.pts}`}</p>${why==="Desync"?`<p class="hint">${esc(G.net.broke||"")} This match doesn't count. Start a new room to play again.</p>`:""}
    ${G.net?`<div class="sd-oq">${capAvatar(G.e.cap,"md")}<span><b>${esc(G.e.name||"Your friend")}</b>${G.e.title?esc(G.e.title):"Friend match"}</span></div>`:C&&line?`<div class="sd-oq">${capAvatar(G.capId,"md")}<span><b>${esc(C.name)}</b>${esc(line)}</span></div>`:""}
    ${lines.map(l=>`<p class="rw">${l}</p>`).join("")}
    <div class="sd-ob-b">${G.net?"":`<button class="r2-cta" id="sdAgain"><span>${again}</span></button>`}<button class="r2-cta ghost" id="sdBack"><span>Back</span></button></div></div>`;
  o.appendChild(b); const ag=$s("sdAgain"); if(ag) ag.onclick=()=>{ const m=G.mode, c=G.capId, t=G.tier0; if(m==="ladder") ladderMatch(); else if(m==="champ") champMatch(c); else if(m==="siege") siegeMatch(); else if(m==="relic") relicMatch(); else openMatch(c,t); };
  $s("sdBack").onclick=()=>{ closeStd(true); renderHub(); }; }
function helpBox(){ const o=$s("std"); const b=document.createElement("div"); b.className="sd-over help";
  b.innerHTML=`<div class="sd-ob"><h2>How to play</h2><ul>
    <li><b>Reach:</b> melee skills hit the 8 tiles touching your hero, diagonals included. Ranged skills hit up to ${RANGED} tiles away in a straight line (up, down, left or right); diagonals reach only the next tile. Pick a card and the pink tiles show its reach.</li>
    <li><b>Cards:</b> you draw 2 cards at the start of each turn after your first, and can hold up to <b>${HAND_MAX}</b> hero cards. Skill cards don't count toward that: they go to each hero's skill panel. When you hold ${HAND_MAX} hero cards, the next hero card waits in your deck.</li>
    <li><b>Win:</b> first to ${WIN} points. Each Crown tile you still hold at the start of your turn scores 1, so the other side gets one turn to knock you off it. Knocking out an enemy unit scores 1.</li>
    <li><b>${WORLD.energyName}:</b> 3 on your first turn, 1 more each turn after (up to 6), plus 1 for every Crown tile you hold.</li>
    <li><b>Summon</b> a hero card onto your back two rows. Their skills and ultimate join your deck, and you draw one right away.</li>
    <li><b>Each unit, each turn:</b> a move and an action. Step 1 tile, and either strike for free or play one of its move cards.</li>
    <li><b>Chase:</b> leave an enemy Knocked Down, Staggered or Airborne, and any ally next to it with a matching Chase hits it for free. Chases can chain.</li>
    <li><b>Elements</b> work like the main game. Your Leader has +2 HP and powers up units of their element.</li>
    <li><b>Ultimates</b> transform heroes that have a form.</li>
    <li><b>Command:</b> your captain's once-per-match order.</li>
    <li><b>Boards:</b> the Crown tiles move around from match to match. ${G?`This one is <b>${esc(G.layout)}</b>.`:""}</li>
    <li><b>Arena rules:</b> ladder and Champion matches add one twist, shown next to the round counter. Tap it to read it.</li>
    <li><b>Match menu</b> (top right): the full battle log, a replay of the enemy's last turn, animation speed, and giving up.</li></ul>
    <div class="sd-ob-b"><button class="r2-cta" id="sdHx"><span>Got it</span></button></div></div>`;
  o.appendChild(b); $s("sdHx").onclick=()=>b.remove(); b.onclick=e=>{ if(e.target===b) b.remove(); }; }

/* ---------- the menu: deck and opponents ---------- */
/* ---------- the deck builder: collection on the left, deck list on the right, like a card game ---------- */
const ST_NAME={knockdown:"Knocked Down",stagger:"Staggered",launch:"Airborne"};
const DB_CSS=`
#sdDeck.db{display:block;padding:0;background:radial-gradient(120% 90% at 30% 20%,#221d31,#0b0a11 70%);overflow:hidden}
.db-wrap{position:absolute;inset:0;display:grid;grid-template:"hd hd" auto "col dk" minmax(0,1fr)/minmax(0,1fr) minmax(270px,330px)}
.db-hd{grid-area:hd;display:flex;align-items:center;gap:10px;padding:10px 14px;background:linear-gradient(#000c,#0006);border-bottom:2px solid #f2c13a55}
.db-hd h2{margin:0;font:400 26px/1 var(--H);text-transform:uppercase;letter-spacing:.03em}
.db-hd .sp{flex:1}
.db-cnt{padding:4px 10px;background:#000;border:2px solid var(--y);font:400 18px/1 var(--H);color:var(--y);transform:skewX(-10deg)}
.db-cnt.low{border-color:#ff6a5a;color:#ff8a7a}
.db-hb{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px;background:#000;border:2px solid #fff3;color:#fff;font:700 15px var(--U);letter-spacing:.06em;text-transform:uppercase;cursor:pointer}
.db-hb:hover{border-color:var(--y);color:var(--y)}.db-hb .ico{width:14px;height:14px}
.db-hb.go{background:var(--y);border-color:var(--y);color:#15131c}
.db-col{grid-area:col;display:flex;flex-direction:column;min-height:0;padding:10px 8px 10px 14px}
.db-fl{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px}
.db-fl small{font:700 12.5px/1 var(--U);letter-spacing:.14em;text-transform:uppercase;color:#a9a4c4;margin-right:2px}
.db-ch{display:inline-flex;align-items:center;gap:4px;height:28px;padding:0 10px;background:#0009;border:1px solid #fff2;color:#d5d1ea;font:700 14px var(--U);cursor:pointer}
.db-ch .ico{width:14px;height:14px}
.db-ch.on{border-color:var(--ec,var(--y));color:#fff;box-shadow:inset 0 0 0 1px var(--ec,var(--y));background:color-mix(in srgb,var(--ec,#f2c13a) 22%,#000)}
.db-grid{flex:1;min-height:0;overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:10px;align-content:start;padding:2px 4px 8px 2px;scrollbar-width:thin}
.db-card{position:relative;display:flex;flex-direction:column;padding:5px;background:linear-gradient(160deg,#25212f,#15131d);border:2px solid color-mix(in srgb,var(--ec) 70%,#000);color:#fff;text-align:left;cursor:pointer;min-width:0;transition:transform .12s}
.db-card:hover{transform:translateY(-2px)}
.db-card .sd-cost{border-color:var(--y);color:var(--y)}
.db-card .sd-art{aspect-ratio:1/.9}
.db-card b{display:block;margin-top:4px;font:400 16px/1.05 var(--H);text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.db-card small{display:flex;align-items:center;gap:4px;margin-top:2px;font:700 12.5px/1.1 var(--U);color:#bdb8d6;white-space:nowrap}
.db-card small .ico{width:10px;height:10px;flex:none}
.db-card .db-i{position:absolute;right:4px;top:4px;z-index:3;width:24px;height:24px;display:grid;place-items:center;padding:0;background:#000c;border:1px solid #fff5;border-radius:50%;color:#fff;font:800 italic 15px/1 Georgia,serif;cursor:pointer}
.db-card .db-i:hover{border-color:var(--y);color:var(--y)}
.db-card .db-i{font:800 17px/1 var(--U)}.db-card .db-i.on{background:var(--y);border-color:var(--y);color:#15131c}
.db-live{margin:0 0 8px;padding:6px 9px;background:#ffffff0d;border-left:3px solid #4f9bff;font:600 15px/1.4 var(--U)}.db-live.e{border-left-color:#ff5a4a}
.db-pop.sd-upop{position:fixed;z-index:2147483000}
.db-card.in{border-color:var(--y);box-shadow:0 0 0 1px var(--y)}
.db-card .db-in{white-space:nowrap;position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);z-index:2;display:none;padding:3px 9px;background:var(--y);color:#15131c;font:400 16px/1 var(--H);text-transform:uppercase;letter-spacing:.04em;box-shadow:0 2px 8px #000a}
.db-card.in .db-in{display:block}.db-card.in .sd-art{filter:brightness(.62)}
.db-card.full:not(.in){opacity:.45}
.db-card .db-mn{position:absolute;left:5px;bottom:46px;z-index:2;padding:2px 5px;background:#000c;font:700 10.5px/1 var(--U);letter-spacing:.08em;text-transform:uppercase;color:#c9c4e2}
.db-dk{grid-area:dk;display:flex;flex-direction:column;gap:8px;min-height:0;padding:10px 14px 12px 8px}
.db-pt{font:700 12.5px/1 var(--U);letter-spacing:.14em;text-transform:uppercase;color:#a9a4c4;display:flex;justify-content:space-between}
.db-ld{display:flex;align-items:center;gap:10px;padding:8px;background:linear-gradient(120deg,#3a2c12,#16110a);border:2px solid var(--y)}
.db-ld .r2-face{width:54px!important;height:54px!important;flex:none}
.db-ld b{display:flex;align-items:center;gap:5px;font:400 18px/1 var(--H);text-transform:uppercase}.db-ld b svg.cr{width:14px;height:14px;fill:var(--y)}
.db-ld p{margin:3px 0 0;font:500 14px/1.3 var(--U);color:#e6dcc2}
.db-list{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:4px;scrollbar-width:thin}
.db-row{display:flex;align-items:center;gap:7px;min-height:38px;padding:3px 4px 3px 0;background:linear-gradient(90deg,color-mix(in srgb,var(--ec) 30%,#000),#15131d 70%);border-left:3px solid var(--ec)}
.db-row .sd-cost{position:static;flex:none;margin-left:5px;border-color:var(--y);color:var(--y)}
.db-row .r2-face{width:30px!important;height:30px!important;flex:none}
.db-row .nm{flex:1;min-width:0;font:400 16px/1.05 var(--H);text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.db-row .nm small{display:block;font:600 12px/1.2 var(--U);text-transform:none;color:#bdb8d6}
.db-row button{flex:none;width:28px;height:28px;display:grid;place-items:center;padding:0;background:#000a;border:1px solid #fff3;color:#a9a4c4;cursor:pointer}
.db-row button:hover{border-color:var(--y);color:var(--y)}
.db-row button .ico,.db-row button svg{width:13px;height:13px}.db-row button svg.cr{fill:currentColor}
.db-row button.lon{border-color:var(--y);color:var(--y);background:#3a2c08}
.db-row.ld{box-shadow:inset 0 0 0 1px var(--y)}
.db-row.empty{background:none;border:1px dashed #fff2;border-left:3px dashed #fff2;color:#77738f;font:600 14px var(--U);padding-left:10px}
.db-row.need{border-color:#ff6a5a55;color:#ff9a8a}
.db-st{padding:8px 10px;background:#0008;border:1px solid #fff1}
.db-curve{display:flex;align-items:flex-end;gap:8px;height:54px;margin:6px 0 2px}
.db-curve div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:2px}
.db-curve i{display:block;width:100%;background:linear-gradient(#ffd35a,#c48a12);min-height:2px}
.db-curve em{font:400 15px/1 var(--H);font-style:normal;color:#fff}
.db-curve span{font:700 12.5px/1 var(--U);color:#a9a4c4}
.db-els{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;font:700 14px var(--U);color:#d5d1ea}
.db-els span{display:inline-flex;align-items:center;gap:3px}.db-els .ico{width:13px;height:13px}
.db-note{margin-top:6px;font:600 14px/1.35 var(--U);color:#bdb8d6}.db-note b{color:#fff}.db-note.bad{color:#ff9a8a}
.db-tabs{display:none}
/* card details */
.db-pop{position:absolute;inset:0;z-index:10;display:grid;place-items:center;padding:14px;background:#05040acc}
.db-pb{position:relative;width:min(720px,100%);max-height:100%;overflow:auto;display:grid;grid-template-columns:200px 1fr;gap:16px;padding:16px;background:linear-gradient(160deg,#1f1b29,#0e0c14);border:2px solid #fff2;border-top:4px solid var(--ec)}
.db-big{position:relative;display:flex;flex-direction:column;padding:6px;background:linear-gradient(160deg,#25212f,#15131d);border:3px solid var(--ec)}
.db-big .sd-cost{width:30px;height:30px;font-size:19px;border-color:var(--y);color:var(--y)}
.db-big .sd-art{aspect-ratio:1/1.05}
.db-big b{margin-top:6px;font:400 22px/1 var(--H);text-transform:uppercase}
.db-big small{font:600 14px var(--U);color:#bdb8d6}
.db-sts{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:8px}
.db-sts div{padding:5px 2px;background:#0009;text-align:center}.db-sts b{display:block;margin:0;font:400 18px/1 var(--H)}.db-sts span{font:700 10.5px/1 var(--U);letter-spacing:.08em;text-transform:uppercase;color:#a9a4c4}
.db-pr h3{margin:0 0 4px;font:400 22px/1 var(--H);text-transform:uppercase}
.db-pr>p{margin:0 0 10px;font:500 15px/1.4 var(--U);color:#d5d1ea}
.db-sk{display:flex;gap:10px;align-items:flex-start;padding:7px;margin-bottom:6px;background:#0008;border-left:3px solid #7fd0ff}
.db-sk.ult{border-left-color:var(--y)}
.db-sk .sd-art{flex:none;width:64px;aspect-ratio:1/.78}
.db-sk .sd-cost{position:static;display:inline-grid;width:20px;height:20px;font-size:16px;vertical-align:middle;margin-right:5px}
.db-sk b{font:400 17px/1.1 var(--H);text-transform:uppercase}
.db-sk p{margin:3px 0 0;font:500 14px/1.35 var(--U);color:#cfcae6}
.db-sk .tg{display:inline-block;margin-top:4px;padding:1px 5px;background:#5b3a8f;font:700 11px/1.4 var(--U);letter-spacing:.06em;text-transform:uppercase}
.db-chase{padding:7px 9px;margin:2px 0 10px;background:#2a1f08;border-left:3px solid var(--y);font:600 14.5px/1.35 var(--U);color:#f1e6c8}
.db-pbt{display:flex;gap:8px;flex-wrap:wrap}
/* the guide */
.db-gd .sd-ob{width:min(620px,100%);text-align:left}
.db-steps{display:grid;gap:8px;margin:8px 0 4px;padding:0;list-style:none}
.db-steps li{display:flex;gap:10px;align-items:flex-start;margin:0;padding:8px 10px;background:#0008;font:500 15.5px/1.4 var(--U);color:#dcd8ee}
.db-steps li>i{flex:none;width:26px;height:26px;display:grid;place-items:center;background:var(--y);color:#15131c;font:400 18.5px/1 var(--H);font-style:normal;transform:skewX(-10deg)}
.db-steps b{color:#fff}
@media (max-height:520px) and (min-width:600px){
  .db-wrap{grid-template-columns:minmax(0,1fr) 250px}
  .db-hd{padding:5px 10px;gap:6px}.db-hd h2{font-size:19px}.db-hb{height:27px;padding:0 8px;font-size:13px}.db-cnt{font-size:17px}
  .db-col{padding:6px 4px 6px 10px}.db-fl{margin-bottom:5px;gap:4px}.db-ch{height:24px;padding:0 7px;font-size:12.5px}
  .db-grid{grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:6px}.db-card b{font-size:15px}
  .db-dk{padding:6px 10px 6px 4px;gap:5px}.db-ld{padding:5px}.db-ld .r2-face{width:36px!important;height:36px!important}.db-ld b{font-size:17px}.db-ld p{font-size:12.5px}
  .db-row{min-height:30px}.db-row .r2-face{width:24px!important;height:24px!important}.db-row .nm{font-size:15px}.db-row .nm small{display:none}.db-row button{width:24px;height:24px}
  .db-curve{height:26px;margin:3px 0 0}.db-curve em{display:none}.db-st{padding:4px 8px}.db-els{display:none}.db-note:not(.bad){display:none}.db-note{margin-top:3px;font-size:12.5px}.db-ld p{display:none}.db-pt{font-size:11px}
  .db-grid{grid-template-columns:repeat(auto-fill,minmax(80px,1fr))}.db-card small{font-size:11px}
  .db-pb{grid-template-columns:150px 1fr;padding:10px;gap:10px}.db-big b{font-size:17px}.db-pbt .r2-cta{height:32px;font-size:18.5px;padding:0 16px}.db-sk{padding:5px;margin-bottom:4px}
}
@media (max-width:640px){
  .db-wrap{grid-template:"hd" auto "tb" auto "col" minmax(0,1fr)/1fr}
  .db-wrap.show-dk{grid-template:"hd" auto "tb" auto "dk" minmax(0,1fr)/1fr}
  .db-wrap:not(.show-dk) .db-dk{display:none}.db-wrap.show-dk .db-col{display:none}
  .db-hd{flex-wrap:wrap;padding:8px 10px}.db-hd h2{font-size:21px}.db-hd .sp{flex-basis:100%;order:5;height:0}
  .db-tabs{grid-area:tb;display:flex;border-bottom:1px solid #fff2}
  .db-tabs button{flex:1;height:38px;background:none;border:0;border-bottom:3px solid transparent;color:#a9a4c4;font:400 18.5px/1 var(--H);text-transform:uppercase;cursor:pointer}
  .db-tabs button.on{color:#fff;border-bottom-color:var(--y)}
  .db-col{padding:8px 10px}.db-dk{padding:8px 10px}
  .db-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
  .db-pb{grid-template-columns:1fr}.db-big{max-width:220px;margin:0 auto}
}`;
function cardBody(id,q){ const d=UNITS[id], s=stats(id), ch=d.chase;
  return `<div><div class="db-big"><span class="sd-cost">${s.cost}</span><span class="sd-art">${r2face(id,"r2-face")}</span><b>${esc(q&&q.form&&formOf(id)?formOf(id).name:d.name)}</b><small>${d.minion?"Minion":esc(d.title||"Hero")} · ${EL[d.el].name}</small>
        <div class="db-sts"><div><b>${s.cost}</b><span>Cost</span></div><div><b>${q?q.hp+"/"+q.max:s.hp}</b><span>HP</span></div><div><b>${q?q.atk:s.atk}</b><span>ATK</span></div><div><b>${q?q.armor:s.armor}</b><span>Armor</span></div></div></div></div>
      <div class="db-pr">${q?`<p class="db-live ${q.side}">${q.side==="e"?(G&&G.net?"Your friend's unit":"Enemy unit"):"Your unit"} · ${q.hp}/${q.max} HP${q.shield?` · ${q.shield} shield`:""}${Object.keys(q.st||{}).filter(k=>STATE_NAME[k]).map(k=>` · <b>${STATE_NAME[k]}</b>: ${STATE_TIP[k]}`).join("")}</p>`:""}<h3>What this card does</h3><p>${q&&q.side==="e"?`The enemy summoned it for <b>${s.cost}</b> ${WORLD.energyName}. It strikes with <b>${esc(basicOf(id).name)}</b> for free${cardMoves(id).length?`, and these skill cards are in their deck:`:"."}`:`Summon it onto your back two rows for <b>${s.cost}</b> ${WORLD.energyName}. It strikes with <b>${esc(basicOf(id).name)}</b> for free${cardMoves(id).length?`, and these skill cards join your deck:`:"."}`}</p>
        ${cardMoves(id).map(m=>`<div class="db-sk ${m.kind}"><span class="sd-art">${moveArt(id,m)}<i class="sd-shape">${shapeSVG(m)}</i></span><div><b><span class="sd-cost">${moveCost(m)}</span>${esc(m.name)}</b>${m.kind==="ult"?` <small style="color:var(--y);font:700 10px var(--U)">ULTIMATE</small>`:""}<p>${esc((m.desc||"").replace(/^Ultimate\.\s*/,""))}</p>${m.combo&&ST_NAME[m.combo]?`<span class="tg">Leaves foe ${ST_NAME[m.combo]}</span>`:""}</div></div>`).join("")}
        ${ch&&ST_NAME[ch.on]?`<div class="db-chase"><b>Chase · ${esc(ch.name)}:</b> hits for free when an ally leaves a nearby enemy ${ST_NAME[ch.on]}${ch.applies&&ST_NAME[ch.applies]?`, then leaves it ${ST_NAME[ch.applies]}`:""}. Pair it with cards that cause ${ST_NAME[ch.on]}.</div>`:""}`; }
function unitPop(q){ const o=$s("std"); if(!o||!q) return; if(!document.getElementById("dbCss")){ const st=document.createElement("style"); st.id="dbCss"; st.textContent=DB_CSS; document.head.appendChild(st); }
  document.querySelectorAll(".sd-upop").forEach(x=>x.remove()); const d=UNITS[q.id], p=document.createElement("div"); p.className="db-pop sd-upop";
  p.innerHTML=`<div class="db-pb" style="--ec:${EL[d.el].color}"><button class="sd-x close" data-x>${icon("close")}</button>${cardBody(q.id,q)}<div class="db-pbt"><button class="r2-cta ghost" data-x><span>Close</span></button></div></div></div>`;
  document.body.appendChild(p); const x=()=>{ p.remove(); clearInterval(iv); }, iv=setInterval(()=>{ if(!$s("std")||!p.isConnected) x(); },400);
  p.onclick=e=>{ if(e.target===p||e.target.closest("[data-x]")) x(); }; }
function deckDialog(){
  if(!document.getElementById("dbCss")){ const st=document.createElement("style"); st.id="dbCss"; st.textContent=DB_CSS; document.head.appendChild(st); }
  let deck=myDeck(), lead=myLeader(deck); const own=POOL().filter(id=>S.owned[id]);
  let fEl="all", fType="all", view="col";
  const box=document.createElement("div"); box.id="sdDeck"; box.className="sd-over menu db"; document.body.appendChild(box);
  const keep=()=>{ if(deck.length>=DECK_MIN){ if(!deck.includes(lead)||UNITS[lead].minion) lead=deck.find(x=>!UNITS[x].minion)||deck[0]; SD().deck=deck.slice(); SD().leader=lead; save(); } };
  const toggle=id=>{ if(deck.includes(id)) deck=deck.filter(x=>x!==id); else if(deck.length<DECK_MAX) deck.push(id); else return;
    if(!deck.includes(lead)||!lead||UNITS[lead].minion) lead=deck.find(x=>!UNITS[x].minion); keep(); draw_(); };
  const card=id=>{ const d=UNITS[id], s=stats(id), on=deck.includes(id);
    return `<div class="db-card${on?" in":""}${deck.length>=DECK_MAX?" full":""}" data-id="${id}" style="--ec:${EL[d.el].color}" role="button" tabindex="0">
      <span class="sd-cost">${s.cost}</span><button class="db-i${on?" on":""}" data-qt="${id}" title="${on?"Remove from deck":"Add to deck"}">${on?"&minus;":"+"}</button>
      <span class="sd-art">${r2face(id,"r2-face")}</span><span class="db-in">In deck</span>${d.minion?`<span class="db-mn">Minion</span>`:""}
      <b>${esc(d.name)}</b><small>${icon(d.el)}${icon("heal")}${s.hp} ${icon("swords")}${s.atk}</small></div>`; };
  const draw_=()=>{ const els=[...new Set(own.map(id=>UNITS[id].el))];
    const list=own.filter(id=>(fEl==="all"||UNITS[id].el===fEl)&&(fType==="all"||(fType==="min")===!!UNITS[id].minion))
      .sort((a,b)=>stats(a).cost-stats(b).cost||UNITS[a].name.localeCompare(UNITS[b].name));
    const sorted=deck.slice().sort((a,b)=>stats(a).cost-stats(b).cost||UNITS[a].name.localeCompare(UNITS[b].name));
    const curve=[1,2,3,4].map(c=>deck.filter(id=>stats(id).cost===c).length), mx=Math.max(1,...curve);
    const elCount=els.map(e=>[e,deck.filter(id=>UNITS[id].el===e).length]).filter(([,n])=>n);
    const skills=deck.reduce((a,id)=>a+cardMoves(id).length,0), L=lead&&UNITS[lead];
    const low=deck.length<DECK_MIN, avg=deck.length?(deck.reduce((a,id)=>a+stats(id).cost,0)/deck.length).toFixed(1):"0";
    const empties=Array.from({length:DECK_MAX-deck.length},(_,i)=>`<div class="db-row empty${deck.length+i<DECK_MIN?" need":""}">${deck.length+i<DECK_MIN?"Empty slot · needed":"Empty slot · optional"}</div>`).join("");
    box.innerHTML=`<div class="db-wrap${view==="dk"?" show-dk":""}">
      <div class="db-hd"><h2>Deck builder</h2><span class="db-cnt${low?" low":""}">${deck.length}/${DECK_MAX}</span><span class="sp"></span>
        <button class="db-hb" id="dbGuide">${icon("info")} How decks work</button><button class="db-hb" id="dbAuto">Auto fill</button><button class="db-hb go" id="dbDone">${icon("check")} Done</button></div>
      <div class="db-tabs"><button data-view="col" class="${view==="col"?"on":""}">Collection · ${own.length}</button><button data-view="dk" class="${view==="dk"?"on":""}">Your deck · ${deck.length}</button></div>
      <div class="db-col">
        <div class="db-fl"><small>Element</small><button class="db-ch${fEl==="all"?" on":""}" data-el="all">All</button>${els.map(e=>`<button class="db-ch${fEl===e?" on":""}" data-el="${e}" style="--ec:${EL[e].color}" title="${EL[e].name}">${icon(e)} ${EL[e].name}</button>`).join("")}
          <small style="margin-left:8px">Type</small>${[["all","All"],["hero","Heroes"],["min","Minions"]].map(([k,n])=>`<button class="db-ch${fType===k?" on":""}" data-ty="${k}">${n}</button>`).join("")}</div>
        <div class="db-grid">${list.map(card).join("")||`<p class="db-note">No cards match these filters.</p>`}</div></div>
      <div class="db-dk">
        <div class="db-pt"><span>Leader</span><span>Tap ${CROWN} to change</span></div>
        ${L?`<div class="db-ld">${r2face(lead,"r2-face")}<div><b>${CROWN} ${esc(L.name)}</b><p>+2 HP. Your other ${EL[L.el].name} units hit harder.</p></div></div>`:`<div class="db-row empty need">Add a hero to pick a Leader</div>`}
        <div class="db-pt"><span>Deck · ${deck.length}/${DECK_MAX}</span><span>Tap a name for details</span></div>
        <div class="db-list">${sorted.map(id=>{ const d=UNITS[id], s=stats(id);
          return `<div class="db-row${id===lead?" ld":""}" style="--ec:${EL[d.el].color}"><span class="sd-cost">${s.cost}</span>${r2face(id,"r2-face")}<span class="nm" data-info="${id}">${esc(d.name)}<small>${d.minion?"Minion":EL[d.el].name} · ${s.hp} HP · ${cardMoves(id).length} skill card${cardMoves(id).length===1?"":"s"}</small></span>
            ${d.minion?"":`<button class="${id===lead?"lon":""}" data-ld="${id}" title="Make Leader">${CROWN}</button>`}<button data-rm="${id}" title="Remove">${icon("close")}</button></div>`; }).join("")}${empties}</div>
        <div class="db-st"><div class="db-pt"><span>Summon cost</span><span>Average ${avg}</span></div>
          <div class="db-curve">${curve.map((n,i)=>`<div><em>${n}</em><i style="height:${Math.round(n/mx*34)}px"></i><span>${i+1}</span></div>`).join("")}</div>
          <div class="db-els">${elCount.map(([e,n])=>`<span style="color:${EL[e].color}">${icon(e)} ${n}</span>`).join("")}</div>
          <div class="db-note${low?" bad":""}">${low?`Add <b>${DECK_MIN-deck.length}</b> more card${DECK_MIN-deck.length>1?"s":""} to play. Your last full deck is kept until then.`:`Saved. Summoning these unlocks <b>${skills}</b> skill cards in a match.`}</div></div>
      </div></div>`;
    box.querySelectorAll(".db-card").forEach(c=>{ c.onclick=e=>{ const qt=e.target.closest("[data-qt]"); if(qt){ e.stopPropagation(); toggle(qt.dataset.qt); return; } info(c.dataset.id); }; c.onkeydown=e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); info(c.dataset.id); } }; });
    box.querySelectorAll("[data-info]").forEach(b=>b.onclick=e=>{ e.stopPropagation(); info(b.dataset.info); });
    box.querySelectorAll("[data-rm]").forEach(b=>b.onclick=()=>toggle(b.dataset.rm));
    box.querySelectorAll("[data-ld]").forEach(b=>b.onclick=()=>{ lead=b.dataset.ld; keep(); draw_(); });
    box.querySelectorAll("[data-el]").forEach(b=>b.onclick=()=>{ fEl=b.dataset.el; draw_(); });
    box.querySelectorAll("[data-ty]").forEach(b=>b.onclick=()=>{ fType=b.dataset.ty; draw_(); });
    box.querySelectorAll("[data-view]").forEach(b=>b.onclick=()=>{ view=b.dataset.view; draw_(); });
    box.querySelector("#dbGuide").onclick=guide;
    box.querySelector("#dbAuto").onclick=()=>{ deck=defaultDeck(); lead=myLeader(deck); keep(); draw_(); };
    box.querySelector("#dbDone").onclick=()=>{ keep(); box.remove(); renderHub(); }; };
  const info=id=>{ const d=UNITS[id], s=stats(id), on=deck.includes(id), ch=d.chase;
    const p=document.createElement("div"); p.className="db-pop";
    p.innerHTML=`<div class="db-pb" style="--ec:${EL[d.el].color}"><button class="sd-x close" data-x>${icon("close")}</button>
      ${cardBody(id)}
        <div class="db-pbt"><button class="r2-cta${on?" ghost":""}" data-tg ${!on&&deck.length>=DECK_MAX?"disabled":""}><span>${on?"Remove from deck":deck.length>=DECK_MAX?"Deck is full":"Add to deck"}</span></button>
          ${on&&!d.minion&&lead!==id?`<button class="r2-cta ghost" data-mk><span>Make Leader</span></button>`:""}</div></div></div>`;
    box.appendChild(p); const x=()=>p.remove();
    p.onclick=e=>{ if(e.target===p) x(); }; p.querySelector("[data-x]").onclick=x;
    p.querySelector("[data-tg]").onclick=()=>{ x(); toggle(id); };
    const mk=p.querySelector("[data-mk]"); if(mk) mk.onclick=()=>{ lead=id; keep(); x(); draw_(); }; };
  const guide=()=>{ const g=document.createElement("div"); g.className="sd-over db-gd"; g.style.position="absolute"; g.style.zIndex=12;
    g.innerHTML=`<div class="sd-ob"><button class="sd-x close" data-x>${icon("close")}</button><small>Crown Standoff</small><h2>How decks work</h2>
      <ol class="db-steps">
        <li><i>1</i><span>Your deck is <b>${DECK_MIN} to ${DECK_MAX} hero and minion cards</b>. Tap <b>+</b> on a card to add it and <b>&minus;</b> (or the X in your deck list) to take it out.</span></li>
        <li><i>2</i><span>The number in the corner is its <b>summon cost</b> in ${WORLD.energyName}. You get 3 on your first turn and 1 more each turn (up to 6), plus 1 for each Crown tile you hold.</span></li>
        <li><i>3</i><span><b>Summoning unlocks skills.</b> When a hero joins the board, one of its skill cards goes to your hand and the rest shuffle into your deck. Tap any card to see what it does and its skills.</span></li>
        <li><i>4</i><span>Pick a <b>Leader</b> with the ${CROWN} crown. It gets +2 HP, and your other units of its element hit harder.</span></li>
        <li><i>5</i><span><b>Build a curve.</b> Cheap cards (1 to 2) grab the Crowns early, big cards (3 to 4) win fights later. A few of each works best.</span></li>
        <li><i>6</i><span><b>Chain chases.</b> Some skills leave a foe Knocked Down, Staggered or Airborne, and some heroes follow up on that for free. Put both in the same deck.</span></li>
      </ol><div class="sd-ob-b"><button class="r2-cta" data-x><span>Got it</span></button></div></div>`;
    box.appendChild(g); g.querySelectorAll("[data-x]").forEach(b=>b.onclick=()=>g.remove()); g.onclick=e=>{ if(e.target===g) g.remove(); };
    SD().dguide=1; save(); };
  draw_(); if(!SD().dguide) guide(); }
function stdEntry(){ const s=SD(), open=stdOpen();
  if(!open) return `<div class="sd-entry lock"><div class="sd-eic">${icon("lock")}</div><div><small>Mini game</small><b>Crown Standoff</b><p>Finish the story to unlock a tactics card game with your heroes.</p></div></div>`;
  const deck=myDeck(), opps=oppList();
  return `<div class="sd-entry${s.seen?"":" new"}"><div class="sd-eh"><div><small>Mini game${s.seen?"":" · New"}</small><b>Crown Standoff</b><p>Summon heroes onto a 5×5 board, play their moves as cards, and hold the Crown tiles.</p></div>
      <div class="sd-eb"><button class="sd-play" data-stdplay>${icon("play")} ${s.tut?"Play":"Start tutorial"}</button><button class="ar-rf" data-stddeck>${icon("formation")} Deck · ${deck.length}</button><button class="ar-rf" data-stdtut>Tutorial</button><button class="ar-rf" data-stdhelp>How to play</button></div></div>
    <div class="sd-pick">Or pick an opponent</div><div class="sd-opps">${opps.map((c,i)=>{ const w=s.wins[c.id]||0, T=["Easy","Normal","Hard"][oppTier(i)];
      return `<button class="sd-op t${oppTier(i)}${w?" won":""}" data-stdvs="${c.id}" data-tier="${oppTier(i)}">${capAvatar(c.id,"md")}<span><b>${esc(c.name)}</b><small>${T}${w?` · ${w} win${w>1?"s":""}`:""}</small><em>${esc(cmdOf(c.id).name)}</em></span><i class="sd-go">${icon("play")}</i></button>`; }).join("")}</div></div>`; }
window.stdCard=()=>"";
/* ---------- its own tab in the main menu ---------- */
function stdTabHTML(){ const s=SD();
  const wins=Object.values(s.wins).reduce((a,b)=>a+b,0);
  if(!stdOpen()) return r2hd("Crown Standoff")+`<div class="r2 sdt">${stdEntry()}</div>`;
  const deck=myDeck(), lead=myLeader(deck), opps=oppList(), eq=equip();
  const ni=Math.max(0,opps.findIndex(c=>!s.wins[c.id])), nx=opps[ni];
  const beaten=opps.filter(c=>s.wins[c.id]).length;
  return r2hd("Crown Standoff",`${wins}<small> wins</small>`)+`<div class="r2 sdt">
  <div class="sdt-hero${s.seen?"":" new"}"><div class="sdt-hx"><small>Tactics card game${s.seen?"":" · New"}</small><b>Hold the Crowns</b>
    <p>Summon heroes onto a 5×5 board, play their moves as cards, and hold the Crown tiles. First to ${WIN} points wins.</p>
    <div class="sdt-hb"><button class="sd-play big" data-stdplay>${icon("play")} ${s.tut?"Play":"Start tutorial"}</button>
      ${s.tut?`<span class="sdt-next">Next: <b>${esc(nx.name)}</b> · ${["Easy","Normal","Hard"][oppTier(ni)]}</span>`:`<span class="sdt-next">Learn the rules in a short guided match</span>`}</div>
    ${s.tut?`<div class="sdt-me" style="margin-top:10px">${backFan(1,eq.back)}<span>${eq.title!=="none"?`Title <b>${esc(titleName(eq.title))}</b> · `:""}Board <b>${esc(UNLOCKS.board.find(u=>u.id===eq.board).n)}</b></span></div>`:""}</div>
    <div class="sdt-side"><button class="ar-rf" data-stdtut>Tutorial</button><button class="ar-rf" data-stdhelp>How to play</button>
      ${s.tut?`<button class="ar-rf" data-stdcol>Collection</button><button class="ar-rf" data-stdstats>Stats</button>`:""}
      <div class="sdt-rec"><b>${beaten}/${opps.length}</b><small>captains beaten</small></div></div></div>
  ${s.tut?modesHTML():`<div class="sdt-modes">${relicCardHTML()}</div>`}
  <div class="r2-sec">Opponents</div>
  <div class="sdt-opps">${opps.map((c,i)=>{ const w=s.wins[c.id]||0, t=oppTier(i), Y=styleOf(c.id), cw=s.champ[c.id]||0;
    return `<div class="sdt-op t${t}${w?" won":""}" data-stdvs="${c.id}" data-tier="${t}" role="button" tabindex="0">${capAvatar(c.id,"lg")}<span class="sdt-oi"><b>${esc(c.name)}</b><small>${["Easy","Normal","Hard"][t]} · <i class="sty">${esc(Y.name)}</i>${w?` · ${w} win${w>1?"s":""}`:""}</small><em>${esc(Y.tip)} Command: ${esc(cmdOf(c.id).name)}.</em>
      ${w?`<button class="sdt-ch${cw?" won":""}" data-stdchamp="${c.id}" title="Harder rematch with an arena rule">${CROWN} Champion${cw?` · ${cw} win${cw>1?"s":""}`:""}</button>`:""}</span><i class="sd-go">${icon("play")}</i></div>`; }).join("")}</div>
  <div class="r2-sec">Your deck</div>
  <div class="sdt-deck"><div class="sdt-dh"><span><b>${deck.length}/${DECK_MAX}</b> cards · Leader <b>${esc(UNITS[lead].name)}</b></span><button class="sd-play" data-stddeck>${icon("formation")} Edit deck</button></div>
    <div class="sdt-dl">${deck.map(id=>`<span class="sdt-dc${id===lead?" ld":""}" style="--ec:${EL[UNITS[id].el].color}">${r2face(id,"r2-face")}<small>${esc(UNITS[id].name)}</small></span>`).join("")}</div></div>
  </div>`; }
(function addTab(){ const nav=document.getElementById("nav"); if(!nav||nav.querySelector('[data-tab="standoff"]')) return;
  const b=document.createElement("button"); b.dataset.tab="standoff";
  b.innerHTML=`<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15l9-5 9 5-9 5z"/><path d="M12 10v10M7.5 12.5l9 5M16.5 12.5l-9 5"/><path d="M8 7l1.6 1.4L12 4.5l2.4 3.9L16 7l-.6 3H8.6z"/></svg></span> Standoff`;
  b.onclick=()=>{ tab="standoff"; selFighter=null; renderHub(); window.scrollTo(0,0); };
  const ar=nav.querySelector('[data-tab="arena"]'); ar?ar.after(b):nav.appendChild(b);
  const base=renderHub;
  renderHub=function(){ if(tab!=="standoff") return base.apply(this,arguments);
    makeFigFaces(); refreshTop();
    document.querySelectorAll("#nav button[data-tab]").forEach(x=>x.classList.toggle("on",x.dataset.tab===tab));
    document.documentElement.style.setProperty("--hc","#f2c13a");
    const hb=$("hubBg"); if(hb&&hb._t!=="Standoff"){ hb._t="Standoff"; hb.innerHTML=bigName("Standoff"); }
    $("main").innerHTML=stdTabHTML(); bindHub(); };
})();
const INTRO=[
  {who:"rcap1", side:"r", text:"So the crown's back together, and you're still standing. Good. I was getting bored."},
  {who:"me", text:"Bored? We just fought the Hollow King."},
  {who:"rcap1", side:"r", text:"Exactly. Now the Ring needs something new. The captains play a game in the old courtyard. Five by five tiles, three crowns in the middle."},
  {who:"rcap1", side:"r", text:"You don't swing a sword. You call your heroes onto the board and give the orders. Hold the crowns, win the game."},
  {who:"me", text:"And you think you'll beat me at it."},
  {who:"rcap1", side:"r", text:"I think every captain in the Ring wants to try. Pick your deck. We'll be waiting."}];
function relicOpp(){ const L=oppList(); return L.length?L[(SD().relicN||0)%L.length]:null; }
function relicMatch(){ if(!SD().relicTut){ openRelicTutorial(); return; } const c=relicOpp(); if(!c) return; openMatch(c.id,2,{mode:"relic"}); setTimeout(()=>{ if(G&&G.relic&&G.round===1&&!G.over) ruleBox(); },900); }
function siegeOpp(){ const L=oppList(); return L.length?L[(SD().siegeN||0)%L.length]:null; }
function siegeMatch(){ if(!SD().siegeTut){ openSiegeTutorial(); return; } const c=siegeOpp(); if(!c) return; openMatch(c.id,1,{mode:"siege"}); setTimeout(()=>{ if(G&&G.siege&&G.round===1&&!G.over) ruleBox(); },900); }
async function firstOpen(){ const s=SD(); if(s.seen) return; s.seen=1; save(); await playScene(INTRO,"art/bg/bg6_throne.webp","Crown Standoff"); renderHub(); }
document.addEventListener("click",async e=>{
  const ch=e.target.closest("[data-stdchamp]"); if(ch){ e.stopPropagation(); champMatch(ch.dataset.stdchamp); return; }
  if(e.target.closest("[data-stdlad]")){ ladderMatch(); return; }
  if(e.target.closest("[data-stdrelictut]")){ if(!SD().seen) await firstOpen(); openRelicTutorial(); return; }
  if(e.target.closest("[data-stdrelic]")){ if(!SD().seen) await firstOpen(); relicMatch(); return; }
  if(e.target.closest("[data-stdsiegetut]")){ if(!SD().seen) await firstOpen(); openSiegeTutorial(); return; }
  if(e.target.closest("[data-stdsiege]")){ if(!SD().seen) await firstOpen(); siegeMatch(); return; }
  if(e.target.closest("[data-stdhost]")){ lobbyBox("host"); return; }
  if(e.target.closest("[data-stdjoin]")){ lobbyBox("guest"); return; }
  if(e.target.closest("[data-stdcol]")){ collectionBox(); return; }
  if(e.target.closest("[data-stdstats]")){ statsBox(); return; }
  const v=e.target.closest("[data-stdvs]"); if(v){ if(!SD().seen) await firstOpen(); if(!SD().tut) openTutorial(); else openMatch(v.dataset.stdvs,+v.dataset.tier); return; }
  if(e.target.closest("[data-stdplay]")){ if(!SD().seen) await firstOpen(); if(!SD().tut){ openTutorial(); return; }
    const L=oppList(), i=Math.max(0,L.findIndex(c=>!(SD().wins[c.id]))); openMatch(L[i].id,oppTier(i)); return; }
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
   {t:`Welcome to Crown Standoff. First to <b>${WIN} points</b> wins. You score in two ways: each gold <b>Crown</b> platform you stand on when your turn starts gives 1 point, and each enemy unit you knock out gives 1 point.`,next:true},
   {t:`The glowing <b>${WORLD.energyName}</b> counter next to End Turn is what you spend to summon heroes and play skill cards. You get 3 on your first turn and 1 more each turn (up to 6), plus 1 for every Crown you hold. You have 6 for this lesson.`,hi:()=>[".sd-en"],next:true},
   {t:`Your hand holds hero cards. The number in the corner is what it costs in ${WORLD.energyName}. Tap ${esc(nA)}'s card.`,hi:()=>[card(sumA)],ok:(k,a)=>k==="card"&&sumA(G.p.hand[a]),done:()=>!!G.sel&&G.sel.ci===ci(sumA)},
   {t:`Heroes join on your two back rows. Put ${esc(nA)} on the glowing tile in front of the middle Crown.`,hi:()=>[tile(2,3)],ok:(k,a)=>(k==="tile"&&a.x===2&&a.y===3)||(k==="card"&&sumA(G.p.hand[a])),done:()=>{ const q=G.pieces.find(q=>q.id===T.A&&q.side==="p"); if(q) T.pa=q.uid; return !!q; }},
   {t:`When a hero joins the board, its skills and ultimate join your deck as cards. You draw 2 cards each turn and can hold up to <b>${HAND_MAX}</b> hero cards (see "Hand" under ${WORLD.energyName}); when it is full, the next hero card waits in your deck. Skill cards show up in that hero's <b>skill panel</b> on the board, not in this hand. Now summon ${esc(nB)} on the tile to the left.`,hi:()=>[G.sel&&G.sel.ci===ci(sumB)?tile(1,3):card(sumB)],ok:(k,a)=>(k==="card"&&sumB(G.p.hand[a]))||(k==="tile"&&a.x===1&&a.y===3),done:()=>G.pieces.some(q=>q.id===T.B&&q.side==="p")},
   {t:`See the blue <b>Ready next turn</b> tags above your heroes? Heroes need one turn to get ready after they join. Tap End Turn.`,hi:()=>["#sdEnd",".sd-pc.p .sd-acts"],ok:k=>k==="end",done:()=>G.turn==="p"&&G.p.turns>=2,
     leave:()=>{ G.p.hand=G.p.hand.filter(c=>!(c.k==="mv"&&c.m===T.m)); G.p.hand.unshift({k:"mv",id:T.A,m:T.m,u:uidN(),pu:T.pa}); }},
   {t:`The enemy stood on the middle Crown when its turn started, so it scored 1. Each turn, <b>every hero gets a move and an action</b>: it can step one tile, and either strike for free or play one of its skill cards.<br>The tags above each hero show what it has left: yellow <b>Move</b> and <b>Action</b> are ready, grey and crossed out means used, and green <b>Done</b> means nothing left this turn. <b>Tap any tag</b> to read what it means.`,hi:()=>[`.sd-pc[data-pu="${T.pa}"] .sd-acts`],next:true},
   {t:`Tap ${esc(nA)} to open its <b>skill panel</b>, then pick <b>${esc(T.m.name)}</b>. The panel lists its strike, skills and ultimate with their cost and range.`,hi:()=>[document.querySelector(".sd-kit")?`.sd-kit [data-kci="${ci(mvA)}"]`:`.sd-pc[data-pu="${T.pa}"] .sd-up`],ok:(k,a)=>(k==="card"&&mvA(G.p.hand[a]))||(k==="tile"&&a.x===P().x&&a.y===P().y),done:()=>!!G.sel&&G.sel.ci===ci(mvA)},
   {t:()=>`The pink tiles show how far <b>${esc(T.m.name)}</b> reaches. ${T.m.range==="melee"?`It is a <b>melee</b> skill: it only hits the 8 tiles touching ${esc(nA)}, diagonals included.`:`It is a <b>ranged</b> skill: it hits up to ${RANGED} tiles away in any direction.`} Every card shows its reach in the info box when you tap it. Now tap the enemy on the Crown. ${esc(T.m.name)} leaves it <b>${st}</b>.`,hi:()=>[tile(2,2)],ok:(k,a)=>(k==="tile"&&a.x===2&&a.y===2)||(k==="card"&&mvA(G.p.hand[a])),done:()=>!D().alive},
   {t:`That was a <b>Chase</b>. It was free and knocked the enemy out: +1 point. Every hero has one Chase that reacts to one state (Knocked Down, Staggered or Airborne). Keep heroes close together so they can follow up, and chases can chain.`,next:true},
   {t:`${esc(nA)} already used its action: see its <b>Action</b> tag crossed out? Its <b>Move</b> tag is still yellow, so it can still move. Tap ${esc(nA)}, then the Crown in front of it.`,hi:()=>[G.sel&&G.sel.pu===T.pa?tile(2,2):`.sd-pc[data-pu="${T.pa}"] .sd-up`],ok:(k,a)=>k==="tile"&&((a.x===P().x&&a.y===P().y)||(a.x===2&&a.y===2)),done:()=>P().x===2&&P().y===2},
   {t:`Crowns are why you fight: if ${esc(nA)} is still standing on it when your next turn starts, you score 1 and get 1 extra ${WORLD.energyName}. Tap End Turn.`,hi:()=>["#sdEnd"],ok:k=>k==="end",done:()=>G.turn==="p"&&G.p.turns>=3},
   {t:`You held the Crown: <b>+1 point</b>, and your ${WORLD.energyName} went up by 1. Watch the score box at the top: first to ${WIN} wins.`,hi:()=>[".sd-score"],next:true},
   {t:()=>{ const cp=G.p.cap||S.captain||"cap5"; return `Last thing: the glowing <b>Command</b> button is your captain's special order. Yours is <b>${esc(cmdOf(cp).name)}</b>: ${esc(cmdDesc(cp))} You can use it <b>once per match</b>, on your turn, and it costs nothing. Save it for the moment it wins a fight. You're ready.${SD().tut?"":" Finishing gives <b>+100 gold</b>."}`; },hi:()=>["#sdCmd"],next:true,last:true,low:true,arrow:true}]; }
function tutPause(a,t,stt){ return new Promise(res=>{ const T=G.tut;
  T.pause={t:`The enemy is <b>${STATE_NAME[stt]}</b>. ${esc(UNITS[a.id].name)} stands next to it, and ${esc(UNITS[a.id].name)}'s <b>Chase</b> reacts to ${STATE_NAME[stt]}: it attacks for free, with no card and no action used. Watch.`,
    hi:[`.sd-pc[data-pu="${a.uid}"] .sd-up`,`.sd-pc[data-pu="${t.uid}"] .sd-up`],res}; render(); }); }
function tutAllow(k,a){ const T=G.tut, s=T.steps[T.i]; if(T.review) return false; return !!(s&&s.ok&&s.ok(k,a)); }
function tutTick(){ const T=G.tut, o=$s("std"); if(!o) return; let s=T.steps[T.i]; T.max=Math.max(T.max||0,T.i);
  if(s&&s.start&&!T.review&&T.st!==T.i&&!G.busy){ T.st=T.i; s.start(); }
  if(!T.review&&s&&s.done&&s.done()){ if(s.leave) s.leave(); T.i++; setTimeout(render,0); return; }
  o.querySelectorAll(".sd-pulse").forEach(e=>e.classList.remove("sd-pulse"));
  let c=o.querySelector(".sd-coach"); if(!c){ c=document.createElement("div"); c.className="sd-coach"; o.querySelector(".sd-stage").appendChild(c); }
  const me=S.captain||"cap5", C=capOf(me)||{name:"Captain"};
  if(T.pause){ c.classList.remove("hide"); c.classList.add("low"); if(c.dataset.i!=="pause"){ c.dataset.i="pause";
      c.innerHTML=`${capAvatar(me,"md")}<div class="tx"><small>${esc(C.name)} · Step ${T.i+1} of ${T.steps.length}</small><p>${T.pause.t}</p><div class="bt"><button class="r2-cta" data-tgo><span>Watch the chase</span></button></div></div>`;
      c.querySelector("[data-tgo]").onclick=()=>{ if(!T.pause) return; const r=T.pause.res; T.pause=null; c.classList.add("hide"); c.classList.remove("low"); c.dataset.i=""; o.querySelectorAll(".sd-pulse").forEach(e=>e.classList.remove("sd-pulse")); r(); }; }
    T.pause.hi.forEach(sel=>{ const e=o.querySelector(sel); if(e) e.classList.add("sd-pulse"); }); return; }
  if(!s||G.turn!=="p"||G.busy){ c.classList.add("hide"); return; } c.classList.remove("hide");
  const ck=T.i+(T.review?"r":""); if(c.dataset.i!==ck){ c.dataset.i=ck; const txt=(()=>{ try{ return typeof s.t==="function"?s.t():s.t; }catch(_){ return ""; } })();
    c.classList.toggle("low",!!s.low); c.classList.toggle("arrow",!!s.arrow);
    c.innerHTML=`${capAvatar(me,"md")}<div class="tx"><small>${esc(C.name)} · Step ${T.i+1} of ${T.steps.length}</small><p>${txt}</p>
      <div class="bt">${T.i>0?`<button class="sd-back" data-tback>Back</button>`:""}${s.next||T.review?`<button class="r2-cta" data-tnext><span>${s.last&&!T.review?"Finish":"Next"}</span></button>`:""}${s.last&&!T.review?"":`<button class="sd-skip" data-tskip>Skip tutorial</button>`}</div></div>`;
    const n=c.querySelector("[data-tnext]"); if(n) n.onclick=()=>{ if(s.last&&!T.review) return tutEnd(true); T.i++; T.review=T.i<T.max; G.sel=T.review?null:(T.sel0||null); if(!T.review) T.sel0=null; render(); };
    const bk=c.querySelector("[data-tback]"); if(bk) bk.onclick=()=>{ if(T.i<=0) return; if(!T.review) T.sel0=G.sel; T.i--; T.review=true; G.sel=null; render(); };
    const k=c.querySelector("[data-tskip]"); if(k) k.onclick=()=>tutEnd(false); }
  if(!T.review){ let hs=[]; try{ hs=s.hi?s.hi():[]; }catch(_){} hs.forEach(sel=>{ const e=sel&&o.querySelector(sel); if(e) e.classList.add("sd-pulse"); }); } }
function tutEnd(done){ if(G&&G.tut&&G.tut.relic){ const s=SD(), first=done&&!s.relicTut; s.relicTut=1; if(first) S.gold+=50; save(); if(typeof refreshTop==="function") refreshTop(); closeStd(true); if(done) relicMatch(); else if(typeof renderHub==="function") renderHub(); return; }
  if(G&&G.tut&&G.tut.siege){ const s=SD(), first=done&&!s.siegeTut; s.siegeTut=1; if(first) S.gold+=50; save(); if(typeof refreshTop==="function") refreshTop(); closeStd(true); if(done) siegeMatch(); else if(typeof renderHub==="function") renderHub(); return; }
  const s=SD(), first=done&&!s.tut; s.tut=1; if(first) S.gold+=100; save(); if(typeof refreshTop==="function") refreshTop();
  closeStd(true); if(typeof renderHub==="function") renderHub(); }
function openTutorial(){ const T=tutPick(); if(!T){ helpBox(); return; }
  openMatch(oppList()[0].id,0,{layout:"courtyard"}); G.mode="tut";
  const mins=POOL().filter(id=>UNITS[id].minion&&id!==T.A&&id!==T.B), D=mins.find(id=>!/^data:/.test(heroArt(id)||UNITS[id].figFull||"data:"))||mins[0]||T.B;
  G.tut=T; T.i=0; T.steps=tutSteps(T);
  G.p.deck=[]; G.p.hand=[{k:"sum",id:T.A,u:uidN()},{k:"sum",id:T.B,u:uidN()}]; G.p.leader=T.A; G.p.en=6;
  G.e.deck=[]; G.e.hand=[]; G.e.leader=null;
  const d=newPiece(D,"e",2,2); d.hp=d.max=20; d.tut=true; G.pieces.push(d); T.du=d.uid;
  render(); }
/* RELIC BRIDGE TUTORIAL: one ready hero beside the Rally Horn and a dummy on the nearest Crown. Take the horn, use the extra step,
   hit the dummy with the horn's bonus, then read about the other items. Finishing (or skipping) starts a real match. */
function relicTutSteps(T){ const nA=esc(UNITS[T.id].name), nB=esc(UNITS[T.id2].name), A=()=>G.pieces.find(q=>q.uid===T.pa), B=()=>G.pieces.find(q=>q.uid===T.pb), H=ITEMS.horn;
  const tile=(x,y)=>isCrown(x,y)?`.sd-prop.crown[data-x="${x}"][data-y="${y}"]`:`.sd-tiles polygon[data-x="${x}"][data-y="${y}"]`, me=()=>`.sd-pc[data-pu="${T.pa}"] .sd-up`, meB=()=>`.sd-pc[data-pu="${T.pb}"] .sd-up`;
  return [
   {t:`Welcome to <b>Relic Bridge</b>. It is The Bridge made 2 rows longer. Units join only on your <b>back row</b> (the bottom row), so everyone has to march in. Crowns and knockouts score as usual, but this match is longer: first to <b>${RELIC_WIN}</b> wins. Each side can have only <b>${RELIC_CAP} units</b> out at once: to bring in another, play a hero card on one of yours to swap it out, or wait until one is knocked out.`,hi:()=>[".sd-score"],next:true,low:true},
   {t:`The glowing tiles are <b>items</b>. One waits behind your left block, one behind the enemy's right block. Step on an item to use it. Anyone can take either one, so you can steal theirs too.`,hi:()=>[".sd-item.p",".sd-item.e"],next:true,low:true},
   {t:`This one is the <b>${H.name}</b>. Tap ${nA}, then the item tile to its left.`,hi:()=>[G.sel&&G.sel.pu===T.pa?tile(0,4):me()],ok:(k,a)=>k==="tile"&&((a.x===A().x&&a.y===A().y)||(a.x===0&&a.y===4&&G.sel&&G.sel.pu===T.pa)),done:()=>!G.items.p},
   {t:`The horn gives every one of your units <b>1 extra step</b> and <b>+${HORN_DMG} damage</b> this turn (see the <b>Rally</b> tags). ${nB} hasn't moved yet, so it can step <b>2 tiles</b> now. Tap ${nB}, then step up twice onto the middle Crown.`,hi:()=>[G.sel&&G.sel.pu===T.pb?tile(2,B().y-1):meB()],ok:(k,a)=>k==="tile"&&((a.x===B().x&&a.y===B().y)||(a.x===2&&(a.y===4||a.y===3)&&G.sel&&G.sel.pu===T.pb)),done:()=>B().x===2&&B().y===3,start:()=>{ G.sel=null; }},
   {t:`Now <b>${nA}</b> attacks, not ${nB}: tap ${nA} first, then the enemy on the Crown next to it. The horn adds +${HORN_DMG} to the hit.`,hi:()=>[G.sel&&G.sel.pu===T.pa?tile(1,3):me()],ok:(k,a)=>k==="tile"&&((a.x===A().x&&a.y===A().y)||(a.x===1&&a.y===3&&G.sel&&G.sel.pu===T.pa)),done:()=>A().acted,start:()=>{ G.sel=null; }},
   {t:`Two other items can show up. <b>${ITEMS.aegis.name}</b>: ${ITEMS.aegis.tip} <b>${ITEMS.mark.name}</b>: ${ITEMS.mark.tip}`,next:true,low:true},
   {t:`A taken item comes back ${ITEM_EVERY} rounds later on a random tile in that side's back two rows, and an item nobody takes for ${ITEM_EVERY} rounds changes into another one. So choose each turn: march straight to the Crowns, or send someone for the item first. The <b>Items</b> button at the top shows these rules again. Your first Relic Bridge match starts now.${SD().relicTut?"":" Finishing gives <b>+50 gold</b>."}`,hi:()=>["#sdRule"],next:true,last:true,low:true}]; }
function openRelicTutorial(){ const c=relicOpp(); if(!c) return; const deck=myDeck(), id=myLeader(deck);
  openMatch(c.id,0,{mode:"relic"}); G.mode="relic"; const T={relic:true,id}; G.tut=T; T.i=0;
  G.items.p.type="horn"; G.items.p.x=RELIC.start.p[0]; G.items.p.y=RELIC.start.p[1]; G.items.e.x=RELIC.start.e[0]; G.items.e.y=RELIC.start.e[1]; G.items.e.type="mark";
  G.p.deck=[]; G.p.hand=[]; G.e.deck=[]; G.e.hand=[]; G.e.leader=null; G.p.en=3;
  const id2=deck.find(k=>k!==id&&!UNITS[k].minion)||deck.find(k=>k!==id); T.id2=id2;
  const q=newPiece(id,"p",1,4), q2=newPiece(id2,"p",2,5); [q,q2].forEach(o=>{ o.fresh=false; o.stepped=false; o.acted=false; G.pieces.push(o); }); T.pa=q.uid; T.pb=q2.uid;
  const mins=POOL().filter(k=>UNITS[k].minion&&k!==id), D=mins.find(k=>!/^data:/.test(heroArt(k)||UNITS[k].figFull||"data:"))||mins[0];
  if(D){ const d=newPiece(D,"e",1,3); d.hp=d.max=20; d.tut=true; G.pieces.push(d); }
  T.steps=relicTutSteps(T); render(); }
/* SIEGE TUTORIAL: one ready hero already in the enemy half, a weak enemy Tower beside it. Break the Tower, watch the other one fire,
   step into the back row and hit the Keep. Finishing (or skipping) starts a real Siege match. */
function siegeTutSteps(T){ const nA=esc(UNITS[T.id].name), A=()=>G.pieces.find(q=>q.uid===T.pa), E=WORLD.energyName;
  const tile=(x,y)=>`.sd-tiles polygon[data-x="${x}"][data-y="${y}"]`, tw=i=>`[data-tw="${i}"]`;
  return [
   {t:`Welcome to <b>Siege</b>. No points here: each side has a <b>Keep</b> with ${KEEP_HP} HP. The red row at the top is the enemy's back row, where their Keep stands. Break it to win. Both Keeps' HP show in the box at the top.`,hi:()=>[".sd-score",".sd-keep.e b"],next:true,low:true},
   {t:`Each side has 2 <b>Towers</b> guarding its half (red ones are theirs, blue ones are yours). At the end of their side's turn, every Tower hits the nearest enemy within ${TOWER_RANGE} tiles for ${TOWER_DMG}.`,hi:()=>[tw(0),tw(1)],next:true,low:true},
   {t:`${nA} has already marched up next to an enemy Tower. <b>End your turn beside an enemy Tower and your unit hits it</b> for its attack. This one is cracked. Tap End Turn.`,hi:()=>["#sdEnd",tw(0)],ok:k=>k==="end",done:()=>G.turn==="p"&&G.p.turns>=2,low:true},
   {t:`The Tower fell. A broken Tower gives you <b>+1 ${E} every turn</b> for the rest of the match. But see ${nA}'s HP? The other Tower shot ${nA} for ${TOWER_DMG} at the end of the enemy's turn. Don't stand near enemy Towers longer than you need to.`,hi:()=>[tw(1),".sd-en"],next:true,low:true},
   {t:`Now the Keep. Tap ${nA}, then the glowing tile above it in the enemy's back row. In Siege a hero can step up to <b>${SIEGE_STEP} tiles</b>, because the board is bigger.`,hi:()=>[G.sel&&G.sel.pu===T.pa?tile(3,0):tile(A().x,A().y)],ok:(k,a)=>k==="tile"&&((a.x===A().x&&a.y===A().y)||(a.x===3&&a.y===0)),done:()=>A().y===0,low:true},
   {t:`<b>End your turn with a unit in the enemy's back row and it hits their Keep</b> for its attack, every turn it stays there. Tap End Turn.`,hi:()=>["#sdEnd"],ok:k=>k==="end",done:()=>G.turn==="p"&&G.p.turns>=3,low:true},
   {t:()=>`Their Keep is down to <b>${G.keep.e}</b>. It works both ways: enemy units in <b>your</b> back row (the blue one) hit your Keep, so guard it. The gold <b>Forges</b> in the middle give +1 ${E} next turn for each one you hold, so they fund your push.`,hi:()=>[".sd-keep.e b",`.sd-prop.crown[data-x="3"][data-y="3"]`],next:true,low:true},
   {t:`To win, break the enemy Keep, or have more Keep HP than them after ${SIEGE_ROUNDS} rounds. The "Siege rules" button at the top shows all of this again. Your first real Siege match starts now.${SD().siegeTut?"":" Finishing gives <b>+50 gold</b>."}`,hi:()=>["#sdRule"],next:true,last:true,low:true}]; }
function openSiegeTutorial(){ const c=siegeOpp(); if(!c) return; const deck=myDeck(), id=myLeader(deck);
  openMatch(c.id,0,{mode:"siege"}); G.mode="siege"; const T={siege:true,id}; G.tut=T; T.i=0;
  G.p.deck=[]; G.p.hand=[]; G.e.deck=[]; G.e.hand=[]; G.e.leader=null; G.p.en=3;
  const q=newPiece(id,"p",3,1); q.fresh=false; q.stepped=false; q.acted=false; G.pieces.push(q); T.pa=q.uid;
  G.towers[0].hp=Math.max(1,Math.min(TOWER_HP,Math.round(q.atk)));   // the cracked Tower falls to one hit
  T.steps=siegeTutSteps(T); render(); }
/* test link: ?nosave&stdtest unlocks Crown Standoff in a throwaway save (nothing is written) and opens the Arena */
if(typeof NOSAVE!=="undefined"&&NOSAVE&&/[?&]stdtest\b/.test(location.search)){ const unlock=()=>{ S.cleared=Math.max(S.cleared||0,MISSIONS.length);
    Object.keys(UNITS).forEach(k=>{ if(!UNITS[k].enemy&&UNITS[k].hp&&!S.owned[k]) S.owned[k]={lvl:20,xp:0}; });
    if(!S.captain) S.captain="cap5"; S.tips={off:1}; const sd=SD(); sd.seen=1; sd.tut=1; if(typeof capTop==="function") capTop(); tab="standoff"; renderHub(); };
  window.addEventListener("load",()=>setTimeout(unlock,300)); }
/* =================================================================
   MODES AND PROGRESS: ladder, Champion rematches, daily and weekly goals,
   unlockable card backs, boards, titles and frames, a stats page,
   the match menu, the battle log, the enemy-turn replay, and online play.
================================================================= */
const MODE_CSS=`
.sd-prop.crown.dark img{filter:grayscale(1) brightness(.5) drop-shadow(0 0 2px #000)!important}
.sd-rule{margin-right:8px;padding:3px 8px;background:#2a1f45;border:1px solid #b48cff;color:#e2d6ff;font:800 12px/1.1 var(--U);letter-spacing:.06em;text-transform:uppercase;cursor:pointer;transform:skewX(-10deg);white-space:nowrap}
.sd-clock{margin-right:6px;padding:2px 6px;background:#000;border:1px solid #fff3;font:400 17px/1 var(--H);color:#fff}.sd-clock.low{color:#ff8a7a;border-color:#ff6a5a}
.sd-log{pointer-events:auto!important;cursor:pointer}.sd-log p.more{color:#f2c13a;font-size:12.5px}
.sd-rp{float:right;display:inline-flex;align-items:center;gap:4px;padding:2px 8px;background:#f2c13a;border:0;color:#15131c;font:800 12.5px/1.4 var(--U);letter-spacing:.04em;text-transform:uppercase;cursor:pointer}.sd-rp .ico{width:11px;height:11px}
.sd-info p.rc{color:#ffc9bf}
.sd-rpbar{position:absolute;left:50%;top:8px;z-index:41;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 16px;background:rgba(8,7,13,.93);border:2px solid #ff6a5a;cursor:pointer;max-width:90%;text-align:center}
.sd-rpbar small{font:700 11px/1 var(--U);letter-spacing:.14em;text-transform:uppercase;color:#ff9a8a}.sd-rpbar b{font:400 18.5px/1.1 var(--H);text-transform:uppercase}.sd-rpbar span{font:600 12.5px var(--U);color:#a9a4c4}
.sd-pm{display:flex;flex-direction:column;gap:7px;margin-top:10px}
.sd-pb{display:flex;align-items:center;justify-content:center;gap:7px;height:38px;background:#0009;border:1px solid #fff3;color:#fff;font:700 15.5px var(--U);letter-spacing:.04em;text-transform:uppercase;cursor:pointer}
.sd-pb:hover:not(:disabled){border-color:var(--y);color:var(--y)}.sd-pb:disabled{opacity:.4;cursor:default}.sd-pb .ico{width:15px;height:15px}.sd-pb.bad{border-color:#ff6a5a88;color:#ff9a8a}
.sd-spd{padding:6px 8px;background:#0006;text-align:left}.sd-spd small{font:700 11px/1 var(--U);letter-spacing:.14em;text-transform:uppercase;color:#a9a4c4}
.sd-spd div{display:flex;gap:5px;margin-top:5px}.sd-spd button{flex:1;height:30px;background:#000;border:1px solid #fff3;color:#d5d1ea;font:700 14px var(--U);cursor:pointer}.sd-spd button.on{border-color:var(--y);color:#15131c;background:var(--y)}
.sd-lg{width:min(520px,100%)!important;text-align:left!important}.sd-lg ul{max-height:min(60vh,420px);overflow:auto;margin:8px 0 0;padding:0;list-style:none;scrollbar-width:thin}
.sd-lg li{display:flex;gap:8px;margin:0;padding:4px 6px;border-bottom:1px solid #ffffff0d;font:500 15px/1.3 var(--U)}.sd-lg li i{flex:none;width:44px;font:800 11px/1.6 var(--U);font-style:normal;text-transform:uppercase;color:#a9a4c4}
.sd-lg li.p{color:#b8e3ff}.sd-lg li.e{color:#ffb3a6}.sd-lg li.rd{margin-top:6px;padding:3px 6px;background:#ffffff0d;font:400 16px/1 var(--H);text-transform:uppercase;color:var(--y);border:0}
.sd-over.fixed{position:fixed;z-index:5100}
.sd-ob .rw.sm{font-size:15px;color:#e6dcc2}.sd-ob .rw.up{color:#7fe3a0}
/* card backs */
.cb{position:relative;display:inline-block;width:11px;height:15px;margin-right:3px;vertical-align:-3px;border:1px solid #000;border-radius:2px;box-shadow:0 0 0 1px #fff4;background:#2a1f45;overflow:hidden}
.cb::after{content:"";position:absolute;inset:18%;border:1px solid #fff6;border-radius:1px}
.cb-royal{background:radial-gradient(circle at 50% 50%,#f2c13a 0 18%,transparent 20%),linear-gradient(160deg,#3a2466,#1a1030)}
.cb-ember{background:radial-gradient(circle at 50% 70%,#ffd25e 0 14%,transparent 16%),repeating-linear-gradient(135deg,#8f1d0e 0 3px,#d0401a 3px 6px)}
.cb-tide{background:repeating-radial-gradient(circle at 50% 120%,#1f5fa8 0 3px,#3f8cff 3px 6px)}
.cb-storm{background:linear-gradient(115deg,transparent 40%,#ffe14d 41% 49%,transparent 50%),linear-gradient(160deg,#23262f,#0d0f14)}
.cb-frost{background:repeating-linear-gradient(60deg,#d9f3ff 0 2px,transparent 2px 6px),repeating-linear-gradient(-60deg,#d9f3ff 0 2px,transparent 2px 6px),linear-gradient(160deg,#7fc4ff,#3a6fa8)}
.cb-sovereign{background:radial-gradient(circle at 50% 50%,#15131c 0 20%,transparent 22%),linear-gradient(160deg,#ffe08a,#c48a12 60%,#7a520a)}
.cb-duelist{background:linear-gradient(135deg,#3f8cff 0 50%,#ff4a3a 50%)}
.cb-night{background:radial-gradient(circle at 70% 30%,#e8e4ff 0 12%,transparent 14%),linear-gradient(160deg,#10142a,#05060d)}
.cb-fan{display:inline-flex;margin-right:2px}.cb-fan .cb{margin-right:-6px}.cb-fan .cb:last-child{margin-right:3px}
/* card frames */
.sd-card.fr-gilt{border-color:#f2c13a!important;box-shadow:inset 0 0 0 1px #ffe08a,0 0 8px #f2c13a66}
.sd-card.fr-champ{border-color:#ff4a6a!important;box-shadow:inset 0 0 0 1px #ff9ab0,0 0 8px #ff4a6a55}
.sd-card.fr-ember{border-color:#ff7a2e!important;background:linear-gradient(160deg,#3a1a10,#15131d 55%)!important}
.sd-card.fr-frost{border-color:#9fe0ff!important;box-shadow:inset 0 0 0 1px #d9f3ff88}
/* the Standoff tab */
.sdt-modes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.sdt-md{display:flex;flex-direction:column;gap:6px;min-width:0;padding:12px 14px;background:linear-gradient(150deg,#1f1a2b,#121019);border:1px solid #fff2;border-top:3px solid var(--mc,#f2c13a)}
.sdt-md>small{font:700 12.5px/1 var(--U);letter-spacing:.14em;text-transform:uppercase;color:var(--mc,#f2c13a)}
.sdt-md>b{display:flex;align-items:center;gap:8px;font:400 24px/1 var(--H);text-transform:uppercase}
.sdt-md>p{margin:0;font:500 15px/1.35 var(--U);color:#cfcae6}
.sdt-md .sdt-mb{display:flex;gap:8px;flex-wrap:wrap;margin-top:auto;padding-top:4px}
.sdt-md.lad{--mc:var(--rc,#c98a4b)}.sdt-md.day{--mc:#57e08f}.sdt-md.net{--mc:#7fc4ff}
.sd-rank{display:inline-grid;place-items:center;width:30px;height:34px;flex:none}.sd-rank svg{width:100%;height:100%}
.sd-stars{display:flex;gap:3px}.sd-stars svg{width:18px;height:18px}
.sdt-gl{display:flex;flex-direction:column;gap:4px;margin:0;padding:0;list-style:none}
.sdt-gl li{display:flex;align-items:center;gap:7px;padding:5px 7px;background:#0007;font:600 14.5px/1.25 var(--U);color:#e4e0f4}
.sdt-gl li i{flex:none;width:16px;height:16px;display:grid;place-items:center;border:1px solid #fff4;color:#15131c}.sdt-gl li.ok i{background:#57e08f;border-color:#57e08f}.sdt-gl li i .ico{width:11px;height:11px}
.sdt-gl li.ok span{color:#9be39b;text-decoration:line-through}.sdt-gl li em{margin-left:auto;font:700 12.5px var(--U);font-style:normal;color:var(--y);white-space:nowrap}
.sdt-wk{font:600 14px/1.3 var(--U);color:#cfcae6}.sdt-wk b{color:#fff}.sdt-wk .bar{height:6px;margin-top:4px;background:#ffffff14}.sdt-wk .bar i{display:block;height:100%;background:#57e08f}
.sdt-op{flex-wrap:nowrap}.sdt-op .sty{font-style:normal;color:#c9b6ff}
.sdt-oi em{white-space:normal!important;display:-webkit-box!important;-webkit-line-clamp:3;-webkit-box-orient:vertical}
.sdt-ch{display:inline-flex;align-items:center;gap:4px;margin-top:6px;padding:3px 9px;background:#3a1020;border:1px solid #ff4a6a;color:#ffb3c2;font:800 12.5px/1.3 var(--U);letter-spacing:.05em;text-transform:uppercase;cursor:pointer}
.sdt-ch svg.cr{width:11px;height:11px;fill:currentColor}.sdt-ch:hover{background:#ff4a6a;color:#fff}.sdt-ch.won{border-color:#f2c13a;color:#ffe08a;background:#2a1f08}
.sdt-me{display:flex;align-items:center;gap:8px;font:600 15px var(--U);color:#d5d1ea}.sdt-me b{color:#fff}
/* collection and stats */
.sd-cl .sd-ob{width:min(860px,100%);text-align:left}
.sd-ctab{display:flex;gap:4px;margin:6px 0 10px;border-bottom:1px solid #fff2;overflow-x:auto}
.sd-ctab button{flex:none;height:34px;padding:0 12px;background:none;border:0;border-bottom:3px solid transparent;color:#a9a4c4;font:400 18.5px/1 var(--H);text-transform:uppercase;cursor:pointer}.sd-ctab button.on{color:#fff;border-bottom-color:var(--y)}
.sd-cg{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
.sd-ci{display:flex;flex-direction:column;align-items:center;gap:5px;padding:8px;background:#0008;border:2px solid #fff1;color:#fff;cursor:pointer;text-align:center;min-width:0}
.sd-ci.on{border-color:var(--y);box-shadow:0 0 0 1px var(--y)}.sd-ci.lk{opacity:.55;cursor:default}
.sd-ci b{font:400 17px/1 var(--H);text-transform:uppercase}.sd-ci small{font:600 13px/1.3 var(--U);color:#bdb8d6}.sd-ci.on small{color:var(--y)}
.sd-ci .pv{position:relative;display:grid;place-items:center;width:100%;height:84px;background:#0006;overflow:hidden}
.sd-ci .pv .cb{width:48px;height:66px;margin:0;border-radius:4px}
.sd-ci .pv img{width:100%;height:100%;object-fit:cover}
.sd-ci .pv .lk{position:absolute;right:5px;top:5px;color:#fff}.sd-ci .pv .lk .ico{width:14px;height:14px}
.sd-ci .pv .sd-card{width:62px;pointer-events:none}.sd-ci .pv .sd-card .sd-art{aspect-ratio:1/.9}
.sd-ci .pv .tt{font:400 18px/1.1 var(--H);text-transform:uppercase;color:var(--y);padding:0 8px}
.sd-sg{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:6px;margin:8px 0 12px}
.sd-sg div{padding:8px;background:#0008;text-align:center}.sd-sg b{display:block;font:400 26px/1 var(--H);color:var(--y)}.sd-sg span{font:700 12px/1.2 var(--U);letter-spacing:.08em;text-transform:uppercase;color:#a9a4c4}
.sd-st{width:100%;border-collapse:collapse;font:600 15px var(--U)}.sd-st th{padding:4px 6px;font:700 12px var(--U);letter-spacing:.1em;text-transform:uppercase;color:#a9a4c4;text-align:left}
.sd-st td{padding:4px 6px;border-top:1px solid #ffffff0f}.sd-st td .cap-av{width:26px!important;height:26px!important;vertical-align:middle;margin-right:6px}
.sd-th{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 4px}.sd-th span{display:flex;flex-direction:column;align-items:center;gap:3px;width:70px;font:600 12.5px var(--U);color:#d5d1ea;text-align:center}.sd-th .r2-face{width:50px!important;height:50px!important}
.sd-h3{margin:12px 0 4px;font:400 18px/1 var(--H);text-transform:uppercase;color:#fff}
/* online lobby */
.sd-net .sd-ob{width:min(420px,100%)}
.sd-code{margin:8px 0;font:400 46px/1 var(--H);letter-spacing:.18em;color:var(--y)}
.sd-ci-in{width:100%;height:52px;margin:8px 0;background:#000;border:2px solid #fff4;color:var(--y);font:400 34px/1 var(--H);letter-spacing:.2em;text-align:center;text-transform:uppercase}
.sd-ci-in:focus{outline:none;border-color:var(--y)}
.sd-nst{min-height:18px;font:600 15px/1.35 var(--U);color:#bdb8d6}.sd-nst.bad{color:#ff9a8a}.sd-nst.ok{color:#9be39b}
.sd-wait{position:absolute;left:50%;top:50%;z-index:42;transform:translate(-50%,-50%);width:min(340px,90%);padding:14px;background:rgba(8,7,13,.95);border:2px solid #7fc4ff;text-align:center}
.sd-wait b{display:block;font:400 20px/1 var(--H);text-transform:uppercase}.sd-wait p{margin:6px 0 10px;font:500 15px/1.35 var(--U);color:#d5d1ea}
@media (max-width:900px){.sdt-modes{grid-template-columns:1fr 1fr}.sdt-md.net{grid-column:1/-1}}
@media (max-width:640px){.sdt-modes{grid-template-columns:1fr}.sd-cg{grid-template-columns:repeat(2,minmax(0,1fr))}.sd-st .hide-s{display:none}}
.sd-who small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:190px}
@media (max-height:520px){.menu2 .sd-ob{padding:10px 14px}.menu2 .sd-ob h2{font-size:22px;margin:0 0 2px}.sd-pm{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin-top:6px}.sd-pm>.r2-cta,.sd-pm>.sd-spd,.sd-pm>.bad{grid-column:1/-1}.sd-pm>.r2-cta{height:34px;font-size:18.5px}.sd-pb{height:32px;font-size:13px;padding:0 4px}.sd-spd{padding:4px 6px}.sd-spd button{height:26px}}
@media (max-height:520px) and (min-width:600px){.sdt-md{padding:8px 10px}.sdt-md>b{font-size:19px}.sd-ob.sd-lg ul{max-height:58vh}.sd-pm{gap:5px}.sd-pb{height:32px}.sd-code{font-size:34px}.sd-rule{font-size:10px;padding:2px 5px;margin-right:4px}.sd-rpbar{top:4px;padding:4px 10px}.sd-rpbar b{font-size:16px}}
@media (max-width:700px) and (orientation:portrait){.sd-rule{font-size:10px;padding:2px 5px;margin-right:4px}}
`;
(function(){ const st=document.createElement("style"); st.id="stdModeCss"; st.textContent=MODE_CSS; document.head.appendChild(st); })();
/* ---------- card backs on the table ---------- */
const canFx=()=>G&&!G.fast&&!G.sim&&!G.replaying&&!!$s("std");
function pileHTML(sd,w){ const n=sd.deck.length, b=sd.back||"royal";
  return `<span class="sd-pile ${w}${n?"":" empty"}" title="${n} card${n===1?"":"s"} left in ${w==="p"?"your":"their"} deck">${n?Array.from({length:Math.min(3,n)},(_,i)=>`<i class="cb cb-${b}" style="--i:${i}"></i>`).join(""):`<i class="cb none"></i>`}<em>${n}</em></span>`; }
function erowHTML(E){ const b=E.back||"royal", n=E.hand.length;
  return `<div class="sd-ed">${pileHTML(E,"e")}<small>Deck</small></div><div class="sd-eh2"><div class="sd-fan" style="--n:${n}">${E.hand.map((_,i)=>`<i class="cb cb-${b}${i===G._efly?" gone":""}" data-i="${i}" style="--i:${i}"></i>`).join("")}</div><small>${G.net?"Friend's":"Enemy"} hand · ${n}</small></div>`; }
// a card that flies from one box to another, turning from its back to its face
function flyCard(from,to,back,face,ms,opt){ opt=opt||{}; return new Promise(done=>{ const o=$s("std"); if(!o){ done(); return; }
  const f=document.createElement("div"); f.className="sd-fly"; f.innerHTML=`<div class="fi"><div class="ff">${face}</div><i class="fb cb cb-${back||"royal"}"></i></div>`;
  Object.assign(f.style,{left:to.left+"px",top:to.top+"px",width:to.width+"px"}); o.appendChild(f);
  let h=to.height; if(!h){ const ff=f.querySelector(".ff"); ff.style.position="relative"; h=ff.offsetHeight||Math.round(to.width*1.35); ff.style.position=""; } f.style.height=h+"px";
  const sx=from.width/to.width, sy=from.height/h, dx=from.left+from.width/2-(to.left+to.width/2), dy=from.top+from.height/2-(to.top+h/2);
  const fi=f.querySelector(".fi"); fi.style.transition="none"; fi.style.transform=`translate(${dx}px,${dy}px) scale(${sx},${sy}) rotateY(180deg)`;
  f.offsetWidth; fi.style.transition=`transform ${ms}ms cubic-bezier(.2,.8,.25,1)`; fi.style.transform="translate(0,0) scale(1) rotateY(0deg)";
  setTimeout(()=>{ if(opt.keep){ done(f); return; } f.remove(); done(); },ms+20); }); }
function animDraw(cards){ const o=$s("std"); if(!canFx()||!o){ G&&G._fly&&G._fly.clear(); return; } const spd=SPD();
  cards.forEach((c,k)=>setTimeout(()=>{ if(!G||!o.isConnected) return; const i=G.p.hand.findIndex(z=>z.u===c.u), el=o.querySelector(`.sd-hand .sd-card[data-ci="${i}"]`), pile=o.querySelector(".sd-prow .sd-pile");
      if(!el||!pile){ G._fly.delete(c.u); if(el) el.classList.remove("sd-hid"); return; }
      const r=el.getBoundingClientRect(), pr=pile.getBoundingClientRect(), face=el.outerHTML.replace(" sd-hid","");
      if(r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth){ G._fly.delete(c.u); el.classList.remove("sd-hid"); return; }
      flyCard(pr,r,G.p.back,face,Math.round(460*spd)).then(()=>{ if(!G) return; G._fly.delete(c.u); const i2=G.p.hand.findIndex(z=>z.u===c.u), e2=o.querySelector(`.sd-hand .sd-card[data-ci="${i2}"]`); if(e2) e2.classList.remove("sd-hid"); });
    },Math.round(k*150*spd))); }
// a portal opens in the floor under a new unit, the unit rises out of it, and the portal closes
async function portalRise(q){ const o=$s("std"), lay=o&&o.querySelector(".sd-pieces"), g0=G;
  if(!lay||!GEO){ G._rise.delete(q.uid); render(); return; }
  const spd=SPD(), T=ms=>Math.round(ms*spd), col=(EL[q.el]||{}).color||"#8fb8ff";
  const [px,py]=GEO.pt(q.x+.5,q.y+.55), pw=GEO.tw(q.y+.5)*1.12;
  const p=document.createElement("div"); p.className="sd-portal"+(PORTAL_ART?" art":"");
  Object.assign(p.style,{left:px+"px",top:(py-liftAt(q.x,q.y))+"px",zIndex:10+q.y*2});
  p.style.setProperty("--pw",pw+"px"); p.style.setProperty("--pc",col); p.style.setProperty("--po",T(320)+"ms");
  p.innerHTML=`<div class="disk"><i></i></div><b></b><div class="vid"><i class="tint"></i></div>`; lay.appendChild(p);
  let vid=false;
  if(PORTAL_ART){ const v=document.createElement("video"); v.muted=true; v.defaultMuted=true; v.playsInline=true; v.setAttribute("playsinline",""); v.setAttribute("muted",""); v.preload="auto"; v.src=PORTAL_ART;
    p.querySelector(".vid").prepend(v);
    vid=await Promise.race([v.play().then(()=>{ v.playbackRate=Math.max(.5,Math.min(6,1/spd)); return true; },()=>false), new Promise(z=>setTimeout(()=>z(false),500))]);
    if(G!==g0){ p.remove(); return; }
    if(!vid){ v.pause(); p.classList.remove("art"); } }
  p.offsetWidth; p.classList.add("open");
  await sleep(vid?1100:340); if(G!==g0) return;
  G._rise.delete(q.uid); const el=pcEl(q);
  if(el){ el.style.setProperty("--rd",T(780)+"ms"); el.style.setProperty("--pc",col); el.classList.remove("pre"); el.classList.add("rise"); setTimeout(()=>el.isConnected&&el.classList.remove("rise"),T(820)); }
  await sleep(vid?760:660); if(G!==g0){ p.remove(); return; }
  if(vid) p.style.setProperty("--po",T(420)+"ms");
  p.classList.add("close"); setTimeout(()=>p.remove(),T(vid?460:360)); await sleep(160); }
let portalPre=0;
// a hit: the impact video plays on the unit that was struck, in the attacker's element colour
const IMPACT_ART="std_fx/fx_impact.mp4", BLAST_ART="std_fx/fx_blast.mp4", SHIELD_ART="std_fx/fx_shield.mp4", WAVE_ART="std_fx/fx_wave.mp4", BOLT_ART="std_fx/fx_bolt.mp4", HEAL_ART="std_fx/fx_heal.mp4";
// plays an effect video on tile x,y: w = width in tiles, ar = height/width, ay = where the tile sits in the video (0 top, 1 bottom), up = lift in tiles
function vfxAt(src,x,y,col,o){ if(!canFx()||!GEO) return false; const st=$s("std"), lay=st&&st.querySelector(".sd-pieces"); if(!lay||lay.querySelectorAll(".sd-vfx").length>=6) return false;
  const spd=SPD(), [px,py]=GEO.pt(x+.5,y+.55), tw=GEO.tw(y+.5)*1.12, W=tw*o.w, H=W*o.ar;
  const p=document.createElement("div"); p.className="sd-vfx"+(o.cls?" "+o.cls:"");
  Object.assign(p.style,{left:(px-W/2)+"px",top:(py-liftAt(x,y)-H*o.ay-(o.up||0)*tw)+"px",width:W+"px",height:H+"px",zIndex:(o.z!=null?o.z:12)+y*2});
  p.style.setProperty("--pc",col||"#ffffff"); p.style.setProperty("--fd",Math.round(o.dur*spd)+"ms"); p.innerHTML=`<i class="tint"></i>`;
  const v=document.createElement("video"); v.muted=true; v.defaultMuted=true; v.playsInline=true; v.setAttribute("playsinline",""); v.setAttribute("muted",""); v.preload="auto"; v.src=src;
  p.prepend(v); lay.appendChild(p);
  v.play().then(()=>{ v.playbackRate=Math.max(.5,Math.min(6,1/spd)); p.classList.add("go"); },()=>p.remove());
  setTimeout(()=>p.remove(),Math.round(o.dur*spd)+400); return true; }
function impactFx(o,by){ if(G&&G._area) return; vfxAt(IMPACT_ART,o.x,o.y,(EL[by.el]||{}).color,{w:1.55,ar:284/300,ay:.5,up:.6,dur:970}); }
function shieldFx(o,by){ vfxAt(SHIELD_ART,o.x,o.y,(EL[by.el]||{}).color,{w:2.05,ar:294/360,ay:.74,dur:1533,cls:"nomask"}); }
function waveFx(y,by){ return vfxAt(WAVE_ART,(NX-1)/2,y,(EL[by.el]||{}).color,{w:NX/1.12*1.08,ar:210/560,ay:.5,dur:1567,cls:"flat"}); }
// a ranged strike: the bolt flies from the attacker to the target, then the hit lands
async function boltFx(q,t){ if(!canFx()||!GEO) return; const st=$s("std"), lay=st&&st.querySelector(".sd-pieces"); if(!lay) return;
  const at=(x,y)=>{ const [px,py]=GEO.pt(x+.5,y+.55), tw=GEO.tw(y+.5)*1.12; return [px,py-liftAt(x,y)-tw*.55,tw]; };
  const [x0,y0,tw]=at(q.x,q.y), [x1,y1]=at(t.x,t.y), dx=x1-x0, dy=y1-y0, dist=Math.hypot(dx,dy), ang=Math.atan2(dy,dx)*180/Math.PI;
  const W=tw*1.9, H=W*126/400, spd=SPD(), ms=Math.round(Math.max(260,Math.min(520,dist*1.1))*spd);
  const p=document.createElement("div"); p.className="sd-vfx bolt";
  Object.assign(p.style,{left:(x0-W*.86)+"px",top:(y0-H/2)+"px",width:W+"px",height:H+"px",zIndex:60,transformOrigin:"86% 50%"});
  p.style.setProperty("--pc",(EL[q.el]||{}).color||"#ffffff"); p.innerHTML=`<i class="tint"></i>`;
  const v=document.createElement("video"); v.muted=true; v.defaultMuted=true; v.playsInline=true; v.loop=true; v.setAttribute("playsinline",""); v.setAttribute("muted",""); v.preload="auto"; v.src=BOLT_ART;
  p.prepend(v); lay.appendChild(p);
  const ok=await Promise.race([v.play().then(()=>true,()=>false), new Promise(z=>setTimeout(()=>z(false),250))]);
  if(!ok||!p.isConnected){ p.remove(); return; }
  const a=p.animate([{transform:`translate(0,0) rotate(${ang}deg) scale(.6)`,opacity:0},{transform:`translate(${dx*.12}px,${dy*.12}px) rotate(${ang}deg) scale(1)`,opacity:1,offset:.15},{transform:`translate(${dx}px,${dy}px) rotate(${ang}deg) scale(1)`,opacity:1}],{duration:ms,easing:"cubic-bezier(.4,0,.9,.6)",fill:"forwards"});
  await new Promise(z=>{ a.onfinish=z; setTimeout(z,ms+150); }); p.remove(); }
function healFx(o,by){ vfxAt(HEAL_ART,o.x,o.y,(EL[by.el]||{}).color,{w:1.5,ar:306/340,ay:.7,dur:1600,z:10,cls:"soft"}); }
function blastFx(x,y,by){ return vfxAt(BLAST_ART,x,y,(EL[by.el]||{}).color,{w:3.1,ar:270/480,ay:.78,dur:1267}); }
const PORTAL_ART="std_fx/portal.mp4";   // the summon portal video (white, tinted per element)
// the enemy's card leaves their hand face down, turns over in the middle of the board, then goes to its tile
async function revealEnemy(c,ci,x,y){ if(!canFx()) return; for(let k=0;k<30&&$s("std")&&$s("std").querySelector(".sd-turn");k++) await new Promise(z=>setTimeout(z,60)); if(!canFx()) return; const o=$s("std"), st=o.querySelector(".sd-stage"), slot=o.querySelector(`.sd-erow .sd-fan .cb[data-i="${ci}"]`); if(!st||!slot) return;
  const spd=SPD(), T=ms=>Math.round(ms*spd), wait=ms=>new Promise(z=>setTimeout(z,T(ms))), sr=st.getBoundingClientRect(), from=slot.getBoundingClientRect(), hc=o.querySelector(".sd-hand .sd-card");
  const col=(EL[UNITS[c.id].el]||{}).color||"#ff4a3a", sum=c.k==="sum";
  const W=Math.round(Math.min(220,Math.max(120,(hc?hc.offsetWidth:100)*1.6),sr.height*.62/1.38));
  const tmp=cardHTML(c,-1,"e").replace(/ dis(?=[" ])/,"").replace(/<em class="sd-why">.*?<\/em>/,"");
  G._efly=ci; const eh=o.querySelector(".sd-erow"); if(eh) eh.innerHTML=erowHTML(G.e);
  const to={left:sr.left+sr.width/2-W/2,top:sr.top+sr.height*.4,width:W,height:0};
  const g0=G, gone=()=>G!==g0||!o.isConnected;
  // 1. lift out of the hand and turn over
  const f=await flyCard(from,to,G.e.back,tmp,T(720),{keep:true}); if(!f||gone()){ if(f) f.remove(); if(G) G._efly=-1; return; }
  f.style.setProperty("--gc",col); f.style.top=(sr.top+sr.height*.46-f.offsetHeight/2)+"px";
  const fi=f.querySelector(".fi"); fi.style.transition="none";
  f.classList.add("shown"); f.insertAdjacentHTML("afterbegin",`<i class="sd-rays"></i><i class="sd-burst"></i><span class="sd-flycap">${G.net?"Your friend":"Enemy"} ${sum?"summons":"plays a skill"}</span>`);
  await wait(900); if(gone()){ f.remove(); return; }
  let tx=sr.left+sr.width/2, ty=sr.top+sr.height/2, tw=60; if(GEO&&x!=null){ const mr=o.querySelector(".sd-map").getBoundingClientRect(), [px,py]=GEO.pt(x+.5,y+.55); tx=mr.left+px; ty=mr.top+py; tw=GEO.tw(y+.5); }
  const fr=f.getBoundingClientRect(), cx=fr.left+fr.width/2, cy=fr.top+fr.height/2; f.querySelectorAll(".sd-flycap,.sd-rays").forEach(e=>e.remove());
  const blip=(cls,css,ms)=>{ const e=document.createElement("i"); e.className=cls; Object.assign(e.style,css); e.style.setProperty("--gc",col); if(ms) e.style.animationDuration=T(ms)+"ms"; o.appendChild(e); setTimeout(()=>e.remove(),T(1000)); return e; };
  if(sum){
    // 2a. rise a little, then slam down flat onto the tile
    fi.style.transition=`transform ${T(160)}ms ease-out`; fi.style.transform="translateY(-14px) scale(1.06)"; await wait(160); if(gone()){ f.remove(); return; }
    fi.style.transition=`transform ${T(240)}ms cubic-bezier(.6,0,.9,.4), opacity ${T(240)}ms ease-in`;
    fi.style.transform=`translate(${tx-cx}px,${ty-cy}px) rotateX(58deg) scale(${Math.max(.2,tw*1.1/fr.width)})`;
    await wait(240); if(gone()){ f.remove(); return; }
    fi.style.transition=`opacity ${T(320)}ms ease-out, filter ${T(120)}ms ease-out`; fi.style.filter="brightness(2.2)"; fi.style.opacity="0"; setTimeout(()=>f.remove(),T(340));
    const at={left:tx+"px",top:ty+"px"};
    blip("sd-slam",{...at,width:tw*2.2+"px",height:tw*.95+"px"},700); setTimeout(()=>o.isConnected&&blip("sd-slam s2",{...at,width:tw*2.2+"px",height:tw*.95+"px"},650),T(110));
    blip("sd-flash",{...at,width:tw*2.4+"px",height:tw*2.4+"px"},500); blip("sd-sparks",{...at,width:tw*3+"px",height:tw*1.5+"px"},550);
    st.style.animationDuration=T(300)+"ms";
    st.classList.remove("sd-shake"); st.offsetWidth; st.classList.add("sd-shake"); setTimeout(()=>st.classList.remove("sd-shake"),T(320));
  } else {
    // 2b. fire a beam from the card to the target
    const dx=tx-cx, dy=ty-cy, len=Math.hypot(dx,dy), ang=Math.atan2(dy,dx)*180/Math.PI;
    const bm=blip("sd-beam",{left:cx+"px",top:cy+"px",width:len+"px",transform:`rotate(${ang}deg) scaleX(0)`}); bm.style.transition=`transform ${T(200)}ms ease-out, opacity ${T(260)}ms ease-in ${T(260)}ms`;
    fi.style.transition=`transform ${T(160)}ms ease-out`; fi.style.transform="scale(1.08)";
    bm.offsetWidth; bm.style.transform=`rotate(${ang}deg) scaleX(1)`; bm.style.opacity="0";
    await wait(200); if(gone()){ f.remove(); return; }
    blip("sd-flash",{left:tx+"px",top:ty+"px",width:tw*2.2+"px",height:tw*2.2+"px"},500); blip("sd-sparks",{left:tx+"px",top:ty+"px",width:tw*2.4+"px",height:tw*2.4+"px"},500);
    fi.style.transition=`transform ${T(280)}ms ease-in, opacity ${T(280)}ms ease-in`; fi.style.transform="scale(1.25)"; fi.style.opacity="0";
    await wait(280); f.remove(); }
  if(G) G._efly=-1; }
const BACK_CSS=`
.sd-pc.pre .sd-up,.sd-pc.pre .sd-base{visibility:hidden}
.sd-pc.rise .sd-up img{animation:sdRise var(--rd,.78s) cubic-bezier(.2,.75,.3,1) both}
@keyframes sdRise{0%{transform:translateY(100%);clip-path:polygon(-60% -60%,160% -60%,160% 0%,-60% 0%);filter:brightness(3.2) drop-shadow(0 0 12px var(--pc))}
  75%{filter:brightness(1.5) drop-shadow(0 0 10px var(--pc))}100%{transform:none;clip-path:polygon(-60% -60%,160% -60%,160% 100%,-60% 100%);filter:drop-shadow(0 0 1px #000) drop-shadow(0 3px 3px #0008)}}
.sd-pc.rise .sd-bar,.sd-pc.rise .sd-tags,.sd-pc.rise .sd-acts{animation:sdRiseUi var(--rd,.78s) both}
@keyframes sdRiseUi{0%,80%{opacity:0}100%{opacity:1}}
.sd-portal{position:absolute;width:0;height:0;pointer-events:none}
.sd-vfx{position:absolute;pointer-events:none;mix-blend-mode:screen;opacity:0;-webkit-mask:radial-gradient(closest-side,#000 70%,transparent 100%);mask:radial-gradient(closest-side,#000 70%,transparent 100%)}
.sd-vfx.nomask{-webkit-mask:none;mask:none}
.sd-prop.tower{pointer-events:none}
.sd-prop.tower.sd-pulse img{animation:sdPulseP .8s infinite alternate}.sd-prop.tower.sd-pulse .tw-tag{outline:2px solid #fff}
.sd-keep b.sd-pulse{animation:sdPulseB .9s infinite alternate;outline:2px solid #fff;outline-offset:2px}
#sdRule.sd-pulse{animation:sdPulseB .9s infinite alternate;outline:2px solid #fff;outline-offset:2px}
#std.siege .sd-tiles polygon[data-y="0"]:not(.place):not(.step):not(.tgt):not(.ally):not(.dhov){fill:rgba(255,74,58,.13);stroke:rgba(255,120,100,.45)}
#std.siege .sd-tiles polygon[data-y="6"]:not(.place):not(.step):not(.tgt):not(.ally):not(.dhov){fill:rgba(61,139,255,.12);stroke:rgba(120,170,255,.4)}
.sd-keep{position:absolute;height:0;z-index:10;pointer-events:none;display:flex;justify-content:center}
.sd-keep b{position:absolute;transform:translateY(-100%);margin-top:-3px;font:800 11px/1 var(--U);letter-spacing:.1em;text-transform:uppercase;color:#fff;padding:3px 8px;border-radius:4px;white-space:nowrap;text-shadow:0 1px 2px #000}
.sd-keep.e b{background:#b3261ecc;box-shadow:0 0 12px #ff4a3a88}
.sd-keep.p b{margin-top:-5px;background:#1f4fb3cc;box-shadow:0 0 12px #3d8bff88}
.sd-keep i{position:absolute;left:0;height:4px;border-radius:2px;top:-2px;transition:width .4s}
.sd-keep.e i{background:#ff4a3a;box-shadow:0 0 10px #ff4a3a}.sd-keep.p i{background:#3d8bff;box-shadow:0 0 10px #3d8bff}
@media (max-height:520px){.sd-keep b{font-size:8.5px;padding:2px 5px}}
@media (max-width:640px),(max-height:520px){.sd-keep .kl{display:none}}
.sd-prop.tower img{filter:drop-shadow(0 0 calc(var(--t)*.08) var(--twc)) saturate(.6) brightness(.9)}
.sd-prop.tower.p{--twc:#3d8bff}.sd-prop.tower.e{--twc:#ff4a3a}
.sd-prop.tower::before{content:"";position:absolute;left:8%;right:8%;top:2%;height:42%;border:2px solid var(--twc);border-radius:6px;box-shadow:0 0 12px var(--twc),inset 0 0 12px var(--twc);opacity:.75;pointer-events:none}
.sd-prop.tower.down{opacity:.22!important;filter:grayscale(1)}.sd-prop.tower.down .tw-bar,.sd-prop.tower.down .tw-tag,.sd-prop.tower.down::before{display:none}
.sd-prop.tower.hit{animation:sdTwHit .4s}@keyframes sdTwHit{30%{transform:translateX(-3px)}60%{transform:translateX(3px)}}
.tw-bar{position:absolute;left:14%;right:14%;top:-9px;height:7px;background:#000b;border:1px solid #000;border-radius:3px}
.tw-bar i{position:absolute;left:0;top:0;bottom:0;background:var(--twc);border-radius:2px}
.tw-bar em{position:absolute;right:-2px;top:-14px;font:800 10px/1 var(--U);font-style:normal;color:#fff;text-shadow:0 1px 2px #000}
.tw-tag{position:absolute;left:50%;top:14%;transform:translateX(-50%);font:800 9px/1 var(--U);text-transform:uppercase;letter-spacing:.08em;color:#fff;background:var(--twc);padding:2px 5px;border-radius:3px;white-space:nowrap}
.sd-prop.tower .sd-num{position:absolute;left:50%;top:-10px;transform:translateX(-50%)}
.sd-tshot{position:absolute;height:4px;transform-origin:0 50%;z-index:60;pointer-events:none;border-radius:2px;background:linear-gradient(90deg,transparent,var(--c) 30%,#fff);box-shadow:0 0 10px var(--c);animation:sdTshot .5s ease-out forwards}
.sd-tshot.p{--c:#3d8bff}.sd-tshot.e{--c:#ff4a3a}@keyframes sdTshot{0%{opacity:0;clip-path:inset(0 100% 0 0)}30%{opacity:1;clip-path:inset(0 0 0 0)}100%{opacity:0}}
.sd-score.siege .sc b{font-size:.92em}
.sd-sgl{text-align:left;margin:6px 0 10px;padding-left:18px;font-size:13px;line-height:1.45;max-width:440px}.sd-sgl li{margin:4px 0}
.sdt-md.siege{border-color:#ff9a3a66;background:linear-gradient(160deg,#3a1f10cc,#140c08cc)}
.sdt-nx{font-size:12px;opacity:.85;align-self:center}
.sdt-md.relic{--mc:#ffc24a;border-color:#ffc24a55;background:linear-gradient(160deg,#2e2410cc,#120e08cc)}
.sd-cut{position:absolute;inset:0;z-index:40;pointer-events:none;overflow:hidden}.sd-cut .kb{position:absolute;left:-10%;right:-10%;top:50%;height:clamp(74px,30%,150px);transform:translateY(-50%) skewY(-6deg);background:linear-gradient(90deg,rgba(10,8,20,.92),rgba(34,22,6,.94) 50%,rgba(10,8,20,.92));border-top:3px solid #f2c13a;border-bottom:3px solid #f2c13a;box-shadow:0 0 24px rgba(242,193,58,.45);overflow:hidden;animation:sdCutB var(--cd) ease forwards}.sd-cut.e .kb{border-color:#ff5a4a;box-shadow:0 0 24px rgba(255,90,74,.45);background:linear-gradient(90deg,rgba(10,8,20,.92),rgba(40,10,10,.94) 50%,rgba(10,8,20,.92))}.sd-cut img{position:absolute;top:-14%;height:270%;left:20%;transform-origin:center;filter:drop-shadow(0 0 10px rgba(0,0,0,.8));animation:sdCutP var(--cd) cubic-bezier(.2,.9,.25,1) forwards}.sd-cut .kb img{transform:skewY(6deg)}.sd-cut .kt{position:absolute;top:50%;left:44%;transform:translateY(-50%) skewY(6deg);display:flex;flex-direction:column;animation:sdCutT var(--cd) ease forwards}.sd-cut .kt small{font:800 clamp(10px,1.3vw,13px)/1 var(--f-d,sans-serif);letter-spacing:.2em;text-transform:uppercase;color:#f2c13a}.sd-cut.e .kt small{color:#ff8a7a}.sd-cut .kt b{font:900 clamp(20px,3.6vw,40px)/1.05 var(--f-d,sans-serif);color:#fff;text-transform:uppercase;letter-spacing:.02em;text-shadow:0 2px 0 #000}.sd-cut .kt span{font:700 clamp(11px,1.5vw,15px)/1.2 var(--f-b,sans-serif);color:#d8d2ee}.sd-cut.e img{left:auto;right:20%}.sd-cut.e .kt{left:auto;right:44%;align-items:flex-end;text-align:right}@keyframes sdCutB{0%{opacity:0;clip-path:inset(0 100% 0 0)}14%{opacity:1;clip-path:inset(0 0 0 0)}80%{opacity:1;clip-path:inset(0 0 0 0)}100%{opacity:0;clip-path:inset(0 0 0 100%)}}.sd-cut.e .kb{animation-name:sdCutBe}@keyframes sdCutBe{0%{opacity:0;clip-path:inset(0 0 0 100%)}14%{opacity:1;clip-path:inset(0 0 0 0)}80%{opacity:1;clip-path:inset(0 0 0 0)}100%{opacity:0;clip-path:inset(0 100% 0 0)}}@keyframes sdCutP{0%{translate:-60% 0;opacity:0}22%{translate:0 0;opacity:1}78%{translate:6% 0;opacity:1}100%{translate:14% 0;opacity:0}}.sd-cut.e img{animation-name:sdCutPe}@keyframes sdCutPe{0%{translate:60% 0;opacity:0}22%{translate:0 0;opacity:1}78%{translate:-6% 0;opacity:1}100%{translate:-14% 0;opacity:0}}@keyframes sdCutT{0%{opacity:0;translate:0 12px}25%{opacity:0;translate:0 12px}40%{opacity:1;translate:0 0}85%{opacity:1}100%{opacity:0}}@media (prefers-reduced-motion:reduce){.sd-cut *{animation-duration:1ms!important}}@media (max-aspect-ratio:1/1){.sd-cut img{left:-6%}.sd-cut.e img{right:-6%}.sd-cut .kt{left:40%}.sd-cut.e .kt{right:40%}.sd-cut .kt b{font-size:clamp(18px,6vw,30px)}}\n.sd-ask{position:fixed;inset:0;z-index:95;display:grid;place-items:center;background:rgba(6,4,14,.55)}.sd-ask .box{max-width:min(340px,88vw);background:#15112a;border:2px solid #b98cff;border-radius:10px;padding:14px 16px;box-shadow:0 10px 40px rgba(0,0,0,.6)}.sd-ask small{font:800 12px/1 var(--f-d,sans-serif);letter-spacing:.18em;text-transform:uppercase;color:#b98cff}.sd-ask p{margin:8px 0 12px;color:#e8e4f6;font-size:15px;line-height:1.35}.sd-ask .bt{display:flex;gap:10px;align-items:center}.sd-ask .ar-rf{font-size:16px;padding:10px 18px;min-height:44px}\n.sd-tiles .swap{fill:rgba(170,120,255,.3);stroke:#b98cff;stroke-width:3;animation:sdPulse 1.1s infinite alternate}
.sd-pc.swp .sd-up img{filter:drop-shadow(0 0 2px #fff) drop-shadow(0 0 8px #b98cff)!important}
.stt.aegis{background:#1f7aa8;color:#e6f7ff}.stt.mark{background:#6b3fb0}.stt.horn{background:#b07a12}
.sd-tiles polygon.itm:not(.place):not(.step):not(.tgt):not(.ally):not(.dhov){fill:rgba(255,210,110,.16);stroke:rgba(255,215,130,.7)}
.sd-tiles polygon.itsel{stroke:#fff;stroke-width:3}
#std.relic .sd-prop img{height:100%}
.sd-item{position:absolute;transform:translate(-50%,-100%);pointer-events:auto;cursor:pointer;display:flex;flex-direction:column;align-items:center}
.sd-item .gl{position:absolute;left:-30%;right:-30%;bottom:-14%;height:46%;border-radius:50%;background:radial-gradient(closest-side,var(--ic),transparent);opacity:.55;animation:sdItGl 2s ease-in-out infinite}
.sd-item .ic{position:relative;display:grid;place-items:center;width:100%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3,#0009 70%);border:2px solid var(--ic);box-shadow:0 0 12px var(--ic);animation:sdItBob 2s ease-in-out infinite}
.sd-item .ic .ico{width:62%;height:62%}
.sd-item b{position:relative;margin-top:2px;padding:1px 5px;background:#000c;border:1px solid var(--ic);color:#fff;font:800 11px/1.1 var(--U);white-space:nowrap;text-transform:uppercase;letter-spacing:.03em}
@keyframes sdItBob{50%{transform:translateY(-10%)}}@keyframes sdItGl{50%{opacity:.85}}
@media (max-height:520px){.sd-item b{font-size:9px;padding:0 3px}}
@media (max-height:520px){.sd-sgl{font-size:11.5px;margin:4px 0 6px}.sd-sgl li{margin:2px 0}.tw-tag{font-size:7px;padding:1px 3px}}
.sd-tiles polygon{touch-action:none}
.sd-hand .sd-card{touch-action:pan-y;-webkit-user-select:none;user-select:none}
.sd-tiles polygon.dhov{fill:rgba(255,255,255,.3)!important;stroke:#fff!important;stroke-width:3!important}
.sd-ghost{position:fixed;z-index:2147483001;pointer-events:none;transform:translate(-50%,-62%) scale(.78) rotate(-4deg);opacity:.92;filter:drop-shadow(0 10px 18px #000a);margin:0}
.sd-ghost.unit{width:64px;height:64px;border-radius:50%;overflow:hidden;border:3px solid #fff;background:#111;transform:translate(-50%,-50%)}
.sd-ghost.unit img{width:100%;height:100%;object-fit:cover;object-position:50% 8%}
.sd-ubar{position:absolute;left:8px;top:50%;transform:translateY(-50%);z-index:6;display:flex;flex-direction:column;align-items:center;gap:6px;width:50px}
.sd-ub{position:relative;width:46px;height:46px;padding:0;border-radius:9px;overflow:hidden;border:2px solid var(--ec);background:#0b0a10;cursor:pointer;box-shadow:0 3px 8px #0009;touch-action:none}
.sd-ub img{width:100%;height:100%;object-fit:cover;object-position:50% 6%;display:block;pointer-events:none}
.sd-ub i{position:absolute;left:0;bottom:0;height:4px;background:#5de38a}
.sd-ub b{position:absolute;left:2px;top:1px;width:13px;height:13px;color:#ffd34d}.sd-ub b svg{width:100%;height:100%}
.sd-ub.done,.sd-ub.wait{filter:grayscale(.85) brightness(.7)}
.sd-ub.sel{border-color:#fff;box-shadow:0 0 0 2px #fff,0 0 14px var(--ec)}
.sd-ub.ok::after{content:"";position:absolute;right:3px;top:3px;width:7px;height:7px;border-radius:50%;background:#5de38a;box-shadow:0 0 5px #5de38a}
@media (max-height:520px){.sd-ubar{left:4px;gap:4px;width:36px}.sd-ub{width:34px;height:34px;border-radius:7px}}
@media (max-width:700px) and (orientation:portrait){.sd-hand .sd-card{touch-action:pan-x}.sd-ubar{left:4px;gap:4px;width:38px}.sd-ub{width:36px;height:36px;border-radius:7px}}
.sd-vfx.soft{-webkit-mask:radial-gradient(closest-side,#000 86%,transparent 100%);mask:radial-gradient(closest-side,#000 86%,transparent 100%)}
.sd-vfx.bolt{opacity:1;-webkit-mask:linear-gradient(90deg,transparent,#000 35%);mask:linear-gradient(90deg,transparent,#000 35%)}
.sd-vfx.flat{-webkit-mask:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent),linear-gradient(0deg,transparent,#000 14%,#000 86%,transparent);-webkit-mask-composite:source-in;mask:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent),linear-gradient(0deg,transparent,#000 14%,#000 86%,transparent);mask-composite:intersect}
.sd-vfx.nomask{--vo:.6}
.sd-vfx.nomask video{filter:brightness(1.05) contrast(1.2)}
.sd-vfx.go{animation:sdVfx var(--fd,.97s) linear forwards}
@keyframes sdVfx{0%{opacity:var(--vo,1)}72%{opacity:var(--vo,1)}100%{opacity:0}}
.sd-vfx video{position:absolute;inset:0;width:100%;height:100%;object-fit:fill;filter:brightness(1.2)}
.sd-vfx .tint{position:absolute;inset:0;background:color-mix(in srgb,var(--pc) 55%,#fff);mix-blend-mode:multiply}
.sd-portal .vid{display:none}
.sd-portal.art{mix-blend-mode:screen}
.sd-portal.art .disk,.sd-portal.art b{display:none}
.sd-portal.art .vid{display:block;position:absolute;left:calc(var(--pw)*-.85);top:calc(var(--pw)*-.73);width:calc(var(--pw)*1.7);height:calc(var(--pw)*1.22);filter:brightness(1.3) contrast(1.15);-webkit-mask:radial-gradient(ellipse 52% 58% at 50% 56%,#000 62%,transparent 100%);mask:radial-gradient(ellipse 52% 58% at 50% 56%,#000 62%,transparent 100%);transition:opacity var(--po) ease-in}
.sd-portal.art .vid video{position:absolute;inset:0;width:100%;height:100%;object-fit:fill;pointer-events:none}
.sd-portal.art .vid .tint{position:absolute;inset:0;background:color-mix(in srgb,var(--pc) 62%,#fff);mix-blend-mode:multiply}
.sd-portal.art.close .vid{opacity:0}
.sd-portal .disk{position:absolute;left:calc(var(--pw)*-.62);top:calc(var(--pw)*-.62);width:calc(var(--pw)*1.24);height:calc(var(--pw)*1.24);border-radius:50%;opacity:0;transform:scaleY(.4) scale(0);transition:transform var(--po) cubic-bezier(.2,1.5,.4,1),opacity var(--po);
  background:radial-gradient(closest-side,#000 0 28%,color-mix(in srgb,var(--pc) 45%,#000) 44%,var(--pc) 62%,#fff 69%,color-mix(in srgb,var(--pc) 70%,transparent) 74%,transparent 88%);box-shadow:0 0 34px var(--pc)}
.sd-portal .disk i{position:absolute;inset:10%;border-radius:50%;background:repeating-conic-gradient(from 0deg,color-mix(in srgb,var(--pc) 70%,#fff) 0 7deg,transparent 7deg 26deg);-webkit-mask:radial-gradient(closest-side,transparent 22%,#000 42%,#000 72%,transparent 100%);mask:radial-gradient(closest-side,transparent 22%,#000 42%,#000 72%,transparent 100%);opacity:.85;animation:sdPortalSpin 1.1s linear infinite}
@keyframes sdPortalSpin{to{transform:rotate(360deg)}}
.sd-portal b{position:absolute;left:calc(var(--pw)*-.34);bottom:0;width:calc(var(--pw)*.68);height:calc(var(--pw)*1.6);border-radius:40% 40% 0 0;background:linear-gradient(to top,color-mix(in srgb,var(--pc) 60%,#fff),color-mix(in srgb,var(--pc) 45%,transparent) 45%,transparent);filter:blur(5px);opacity:0;transform-origin:50% 100%;transform:scaleY(0);transition:transform var(--po) ease-out,opacity var(--po)}
.sd-portal.open .disk{opacity:1;transform:scaleY(.4) scale(1)}.sd-portal.open b{opacity:.7;transform:scaleY(1)}
.sd-portal.close .disk{opacity:0;transform:scaleY(.4) scale(0);transition:transform var(--po) ease-in,opacity var(--po) ease-in}.sd-portal.close b{opacity:0;transform:scaleY(.3)}
[class*="cb-f-"]::before{content:"";position:absolute;inset:16% 12%;z-index:1;background:var(--fc);-webkit-mask:var(--fm) center/contain no-repeat;mask:var(--fm) center/contain no-repeat;filter:drop-shadow(0 0 2px #000)}
.cb-f-chainbound{--fc:#f3d29a;--fm:url('art/factions/chainbound.webp');background:repeating-linear-gradient(45deg,#00000030 0 2px,transparent 2px 7px),linear-gradient(160deg,#6a4522,#24160a)}
.cb-f-cinderworks{--fc:#ffb070;--fm:url('art/factions/cinderworks.webp');background:radial-gradient(circle at 50% 60%,#ff6a2a88,transparent 60%),linear-gradient(160deg,#3a1a10,#120806)}
.cb-f-crimson{--fc:#f2c13a;--fm:url('art/factions/crimson.webp');background:linear-gradient(90deg,transparent 46%,#f2c13a55 46% 54%,transparent 54%),linear-gradient(160deg,#8a1a2c,#2a060e)}
.cb-f-divide{--fc:#b9f5dd;--fm:url('art/factions/divide.webp');background:linear-gradient(120deg,#1e5a48 0 49%,#0d2a22 51%)}
.cb-f-deepwake{--fc:#bfe0ff;--fm:url('art/factions/deepwake.webp');background:repeating-radial-gradient(ellipse 120% 60% at 50% 110%,#2a64ad 0 3px,#15355e 3px 7px)}
.cb-f-framezero{--fc:#ff4a4a;--fm:url('art/factions/framezero.webp');background:repeating-linear-gradient(0deg,#ffffff08 0 1px,transparent 1px 4px),linear-gradient(160deg,#1c1c22,#050507)}
.cb-f-mending{background:radial-gradient(circle at 50% 50%,#fff3c8 0 9%,transparent 10%),radial-gradient(circle at 50% 50%,#e3b65a66 0 30%,transparent 46%),linear-gradient(160deg,#f4efe4,#c9bfa8)}
.cb-f-mending::before{content:"";position:absolute;inset:22% 18%;z-index:1;background:linear-gradient(#b8862a,#b8862a) center/22% 100% no-repeat,linear-gradient(#b8862a,#b8862a) center/100% 22% no-repeat;-webkit-mask:none;mask:none;filter:none}
.cb-f-ring{--fc:#ffe08a;--fm:url('art/factions/ring.webp');background:repeating-radial-gradient(circle at 50% 50%,transparent 0 5px,#f2c13a22 5px 6px),linear-gradient(160deg,#3a2a0a,#120c02)}
.cb-f-hollow{--fc:#c9b6ff;--fm:url('art/factions/hollow.webp');background:radial-gradient(circle at 50% 45%,#7a5cd688,transparent 62%),linear-gradient(160deg,#1c1230,#07040e)}
.cb.cb-f-mending::after{border-color:#b8862a88}
.cb::after{content:"";position:absolute;inset:14%;border:1px solid #ffffff55;border-radius:2px;pointer-events:none}
.cb.none{background:repeating-linear-gradient(45deg,#ffffff10 0 3px,transparent 3px 6px);border-style:dashed;box-shadow:none}
.cb.none::after{display:none}
.cb-cap1{background:linear-gradient(55deg,transparent 30%,#ff5a4a 31% 36%,transparent 37% 46%,#ff5a4a 47% 52%,transparent 53% 62%,#ff5a4a 63% 68%,transparent 69%),linear-gradient(160deg,#3a0a10,#12040a)}
.cb-cap2{background:repeating-radial-gradient(ellipse 140% 70% at 50% 120%,#f2c13a 0 3px,#a86e18 3px 7px),#6a420c}
.cb-cap3{background:repeating-radial-gradient(circle at 50% 50%,#e0457b 0 1.5px,transparent 1.5px 5px),radial-gradient(circle at 50% 50%,#3a1028,#12060e)}
.cb-cap4{background:linear-gradient(160deg,transparent 80%,#12060a 80%) ,linear-gradient(200deg,transparent 80%,#12060a 80%),linear-gradient(90deg,#1c0a0a 0 26%,#f2c13a 26% 30%,#d8452f 30% 70%,#f2c13a 70% 74%,#1c0a0a 74%)}
.cb-cap5{background:linear-gradient(110deg,transparent 44%,#fff 45% 48%,transparent 49%),linear-gradient(70deg,transparent 48%,#bff0ff 49% 52%,transparent 53%),linear-gradient(160deg,#1a6fa8,#0a1f3a)}
.cb-cap6{background:linear-gradient(180deg,transparent 42%,#8fb39a 43% 50%,transparent 51%),radial-gradient(ellipse at 50% 46%,#3a4a40,#0b0f0d 70%)}
.cb-cap7{background:linear-gradient(62deg,#0d2250 0 34%,#cfe8ff 34% 37%,#2a5bb0 37% 60%,#9fd0ff 60% 63%,#173a80 63% 82%,#e6f4ff 82% 84%,#0d2250 84%)}
.sd-pile{position:relative;display:inline-block;width:34px;height:46px;cursor:help;flex:none}
.sd-pile .cb{position:absolute;left:calc(var(--i)*2px);top:calc(var(--i)*-2px);width:30px;height:42px;margin:0;border-radius:3px;box-shadow:0 1px 3px #000a,0 0 0 1px #fff3}
.sd-pile .cb.none{left:0;top:0}
.sd-pile em{position:absolute;right:-7px;bottom:-5px;z-index:2;min-width:17px;height:17px;padding:0 4px;border-radius:9px;background:#0b0a10;border:1px solid #fff5;color:#fff;font:700 10px/15px var(--U);font-style:normal;text-align:center}
.sd-pile.empty em{color:#ff9a8a}
.sd-erow{position:absolute;top:8px;left:10px;z-index:4;display:flex;align-items:flex-start;gap:10px;padding:6px 10px 5px 8px;border-radius:8px;background:#0b0a10b8;border:1px solid #ffffff1c;pointer-events:none}
.sd-erow small{display:block;margin-top:5px;font:700 9px/1 var(--U);letter-spacing:.12em;text-transform:uppercase;color:#c9c4e2;white-space:nowrap;text-align:center}
.sd-ed{display:flex;flex-direction:column;align-items:center}.sd-ed .sd-pile{margin:0 6px 0 0}
.sd-eh2{display:flex;flex-direction:column;align-items:flex-start}
.sd-prow{position:absolute;right:10px;bottom:10px;z-index:4;display:flex;flex-direction:column;align-items:center;padding:8px 10px 5px;border-radius:8px;background:#0b0a10b8;border:1px solid #ffffff1c;pointer-events:none}
.sd-prow .sd-pile{margin-right:4px}
.sd-fan{display:flex;height:46px;align-items:flex-end;padding-left:2px;min-width:30px}
.sd-fan .cb{width:30px;height:42px;margin:0 0 0 -11px;border-radius:3px;box-shadow:0 1px 3px #000b,0 0 0 1px #fff3;transform:rotate(calc((var(--i) - (var(--n) - 1)/2)*5deg));transform-origin:50% 120%;transition:opacity .2s}
.sd-fan .cb:first-child{margin-left:0}
.sd-fan .cb.gone{opacity:0}
.sd-card.sd-hid{visibility:hidden}
.sd-fly{position:fixed;z-index:9000;pointer-events:none;perspective:900px}
.sd-fly .fi{position:relative;width:100%;height:100%;transform-style:preserve-3d}
.sd-fly .ff,.sd-fly .fb{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.sd-fly .ff>.sd-card{width:100%;height:100%;pointer-events:none;margin:0}
.sd-fly .fb{display:block;width:auto;height:auto;margin:0;border-radius:6px;border:2px solid #000;box-shadow:0 0 0 2px #fff4,0 10px 24px #000a;transform:rotateY(180deg)}
.sd-fly .fb::after{inset:10%;border-width:2px}
.sd-flycap{position:absolute;left:50%;bottom:100%;margin-bottom:8px;transform:translateX(-50%);white-space:nowrap;padding:4px 10px;border-radius:4px;background:#ff4a3a;color:#fff;font:700 11px/1 var(--U);letter-spacing:.12em;text-transform:uppercase;box-shadow:0 4px 12px #000a}
.sd-fly.shown .ff>.sd-card{box-shadow:0 0 0 3px var(--gc,#ff4a3a),0 0 38px var(--gc,#ff4a3a),0 16px 34px #000d}
.sd-fly.shown .ff{animation:sdFloat 1.1s ease-in-out infinite alternate}
@keyframes sdFloat{from{transform:translateY(0)}to{transform:translateY(-6px)}}
.sd-burst,.sd-rays{position:absolute;left:50%;top:50%;border-radius:50%;pointer-events:none;z-index:-1}
.sd-burst{width:280%;height:280%;background:radial-gradient(circle,#fff 0,var(--gc) 18%,transparent 62%);animation:sdBurst .75s ease-out forwards}
@keyframes sdBurst{0%{opacity:1;transform:translate(-50%,-50%) scale(.15)}100%{opacity:0;transform:translate(-50%,-50%) scale(1)}}
.sd-rays{width:240%;height:240%;background:repeating-conic-gradient(from 0deg,color-mix(in srgb,var(--gc) 55%,transparent) 0 6deg,transparent 6deg 22deg);-webkit-mask:radial-gradient(circle,#000 20%,transparent 68%);mask:radial-gradient(circle,#000 20%,transparent 68%);animation:sdRays 3s linear infinite,sdRaysIn .4s ease-out}
@keyframes sdRays{from{transform:translate(-50%,-50%) rotate(0)}to{transform:translate(-50%,-50%) rotate(360deg)}}
@keyframes sdRaysIn{from{opacity:0}to{opacity:1}}
.sd-slam,.sd-flash,.sd-beam{position:fixed;z-index:8999;pointer-events:none;display:block}
.sd-slam.s2{border-color:#fff;opacity:.8}
.sd-sparks{position:fixed;z-index:8999;pointer-events:none;display:block;border-radius:50%;background:repeating-conic-gradient(from 8deg,#fff 0 3deg,var(--gc) 3deg 6deg,transparent 6deg 30deg);-webkit-mask:radial-gradient(closest-side,transparent 45%,#000 55%,transparent 100%);mask:radial-gradient(closest-side,transparent 45%,#000 55%,transparent 100%);transform:translate(-50%,-50%) scale(.3);animation:sdSpark .55s ease-out forwards}
@keyframes sdSpark{0%{opacity:1;transform:translate(-50%,-50%) scale(.3)}100%{opacity:0;transform:translate(-50%,-50%) scale(1.3)}}
.sd-slam{border:6px solid var(--gc);border-radius:50%;box-shadow:0 0 18px var(--gc),inset 0 0 12px var(--gc);transform:translate(-50%,-50%) scale(.3);animation:sdSlam .6s ease-out forwards}
@keyframes sdSlam{0%{opacity:1;transform:translate(-50%,-50%) scale(.25)}100%{opacity:0;transform:translate(-50%,-50%) scale(1.6);border-width:1px}}
.sd-flash{border-radius:50%;background:radial-gradient(circle,#fff 0,var(--gc) 30%,transparent 68%);transform:translate(-50%,-50%) scale(.2);animation:sdFlash .45s ease-out forwards}
@keyframes sdFlash{0%{opacity:1;transform:translate(-50%,-50%) scale(.2)}100%{opacity:0;transform:translate(-50%,-50%) scale(1.2)}}
.sd-beam{height:12px;margin-top:-6px;transform-origin:0 50%;border-radius:4px;background:linear-gradient(90deg,transparent,var(--gc) 25%,#fff);box-shadow:0 0 14px var(--gc),0 0 4px #fff}
.sd-stage.sd-shake{animation:sdShake .3s ease-out}
@keyframes sdShake{0%,100%{transform:none}15%{transform:translate(-7px,5px)}35%{transform:translate(6px,-4px)}55%{transform:translate(-4px,3px)}75%{transform:translate(3px,-1px)}}
.sd-flycap{background:var(--gc,#ff4a3a);text-shadow:0 1px 2px #0008;font-size:12px;padding:5px 12px}
@media (min-width:1100px) and (min-height:700px){
  .sd-erow{top:12px;left:14px;padding:10px 14px 7px 12px;gap:14px}
  .sd-fan{height:68px;min-width:46px}.sd-fan .cb{width:46px;height:64px;margin-left:-17px;border-radius:5px}
  .sd-erow .sd-pile,.sd-prow .sd-pile{width:50px;height:68px}.sd-erow .sd-pile .cb,.sd-prow .sd-pile .cb{width:46px;height:64px;border-radius:5px;left:calc(var(--i)*3px);top:calc(var(--i)*-3px)}
  .sd-erow .sd-pile em,.sd-prow .sd-pile em{min-width:22px;height:22px;font-size:12px;line-height:20px;border-radius:11px;right:-9px;bottom:-6px}
  .sd-erow small,.sd-prow small{font-size:11px;margin-top:7px}
  .sd-prow{right:14px;bottom:14px;padding:12px 14px 7px}.sd-flycap{font-size:13px}}
@media (max-height:520px){.sd-erow{top:5px;left:6px;padding:4px 7px 3px 6px;gap:6px}.sd-fan{height:26px}.sd-fan .cb{width:18px;height:25px;margin-left:-7px}.sd-erow small{font-size:8px;margin-top:3px}
  .sd-erow .sd-pile em{min-width:14px;height:14px;font-size:9px;line-height:12px;right:-6px;bottom:-4px}
  .sd-prow{right:6px;bottom:5px;padding:5px 7px 3px}.sd-prow small{font-size:8px;margin-top:3px}
  .sd-erow .sd-pile,.sd-prow .sd-pile{width:20px;height:26px}.sd-erow .sd-pile .cb,.sd-prow .sd-pile .cb{width:17px;height:23px}.sd-prow .sd-pile em{min-width:14px;height:14px;font-size:9px;line-height:12px;right:-6px;bottom:-4px}}
@media (max-width:640px){.sd-erow{top:5px;left:6px;padding:4px 7px 3px 6px;gap:6px}.sd-fan{height:32px}.sd-fan .cb{width:22px;height:30px;margin-left:-8px}.sd-erow small,.sd-prow small{font-size:8px;margin-top:3px}
  .sd-erow .sd-pile,.sd-prow .sd-pile{width:24px;height:32px}.sd-erow .sd-pile .cb,.sd-prow .sd-pile .cb{width:21px;height:29px}.sd-prow{right:6px;bottom:5px;padding:5px 7px 3px}}
`;
(function(){ const st=document.createElement("style"); st.id="stdBackCss"; st.textContent=BACK_CSS; document.head.appendChild(st); })();

const STAR=on=>`<svg viewBox="0 0 24 24"><path d="M12 2.6l2.8 6 6.6.7-4.9 4.5 1.4 6.5L12 17l-5.9 3.3 1.4-6.5-4.9-4.5 6.6-.7z" fill="${on?"#f2c13a":"#2a2734"}" stroke="${on?"#8a5a06":"#4a4658"}" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
const RANKS=["Bronze","Silver","Gold","Platinum","Crown"], RANK_COL=["#c98a4b","#c9d3e0","#f2c13a","#7fe3d8","#ff6ad5"], RANK_GOLD=[0,200,300,400,600];
const rankBadge=r=>`<span class="sd-rank"><svg viewBox="0 0 30 34"><path d="M15 1.5 28 6v11c0 7.4-5.6 12.8-13 15.5C7.6 29.8 2 24.4 2 17V6z" fill="${RANK_COL[r]}" stroke="#000" stroke-width="1.6"/><path d="M15 5.5 24.5 9v8c0 5.4-4 9.4-9.5 11.6C9.5 26.4 5.5 22.4 5.5 17V9z" fill="#0006"/><text x="15" y="21.5" text-anchor="middle" font-size="12" font-family="var(--H)" fill="${RANK_COL[r]}">${["I","II","III","IV","V"][r]}</text></svg></span>`;
const backFan=(n,b)=>{ b=b||"royal"; if(n<=1) return `<i class="cb cb-${b}"></i>`; return `<span class="cb-fan">${Array.from({length:Math.min(3,n)},()=>`<i class="cb cb-${b}"></i>`).join("")}</span>`; };

/* ---------- save helpers ---------- */
function st0(){ const s=SD(); s.st=s.st||{}; const t=s.st; ["games","wins","kos","chases","streak","best","pvpW","pvpL"].forEach(k=>t[k]=t[k]||0); t.sum=t.sum||{}; s.loss=s.loss||{}; s.champ=s.champ||{}; return t; }
function lad(){ const s=SD(); s.lad=s.lad||{r:0,s:0,best:0,w:0,l:0,n:0,cw:0}; return s.lad; }
const oppIds=()=>oppList().map(c=>c.id);
const FAC_BACK=[["chainbound","Chainbound"],["cinderworks","Cinderworks"],["crimson","Crimson Court"],["divide","The Divide"],["deepwake","Deepwake"],["framezero","Frame Zero"],["mending","Mending Order"],["ring","Captains' Ring"],["hollow","Hollow Host"]];
const facName=f=>((typeof WORLD!=="undefined"&&WORLD.factions&&WORLD.factions[f])||{}).short||f;
const CAP_BACK={cap1:"Pit Claws",cap2:"Dune Gold",cap3:"Still Ripples",cap4:"Crimson Banner",cap5:"Blue Spark",cap6:"Faceless",cap7:"Frost Shards"};
const TITLE_OF={cap1:"Pit Breaker",cap2:"Dune Runner",cap3:"Still Water",cap4:"Banner Breaker",cap5:"Fast Courier",cap6:"Shadow Hunter",cap7:"Frost Walker"};
const UNLOCKS={
  back:[{id:"royal",n:"Royal",how:"Yours from the start",ok:()=>true},
    {id:"ember",n:"Ember",how:"Complete 5 daily goals",ok:s=>(s.dgDone||0)>=5},
    {id:"tide",n:"Tide",how:"Reach Silver on the ladder",ok:()=>lad().best>=1},
    {id:"storm",n:"Storm",how:"Reach Gold on the ladder",ok:()=>lad().best>=2},
    {id:"frost",n:"Frost",how:"Reach Platinum on the ladder",ok:()=>lad().best>=3},
    {id:"sovereign",n:"Sovereign",how:"Reach Crown on the ladder",ok:()=>lad().best>=4},
    {id:"night",n:"Nightwatch",how:"Finish a weekly goal",ok:s=>(s.wkDone||0)>=1},
    {id:"duelist",n:"Duelist",how:"Beat a friend online",ok:()=>st0().pvpW>=1},
    ...Object.keys(CAP_BACK).map(c=>({id:c,n:CAP_BACK[c],cap:c,how:"Beat "+((typeof capOf==="function"&&capOf(c))||{name:"this captain"}).name,ok:s=>!!s.wins[c]})),
    ...FAC_BACK.filter(([f])=>f!=="ring"&&f!=="hollow").map(([f,n])=>({id:"f-"+f,n,how:`Win 3 matches with a ${facName(f)} leader`,ok:s=>((s.facW||{})[f]||0)>=3})),
    {id:"f-ring",n:"Captains' Ring",how:"Beat every captain",ok:s=>oppIds().every(c=>s.wins[c])},
    {id:"f-hollow",n:"Hollow Host",how:"Win 30 matches",ok:()=>st0().wins>=30}],
  board:[{id:"rooftop",n:"Rooftop",how:"Yours from the start",ok:()=>true},
    {id:"forge",n:"The Forge",how:"Beat a captain who fights in the Forge",ok:s=>Object.keys(SKIN_OF).some(c=>SKIN_OF[c]==="forge"&&s.wins[c])},
    {id:"throne",n:"Throne Hall",how:"Beat a captain who fights in the Throne Hall",ok:s=>Object.keys(SKIN_OF).some(c=>SKIN_OF[c]==="throne"&&s.wins[c])}],
  frame:[{id:"none",n:"Plain",how:"Yours from the start",ok:()=>true},
    {id:"foil",n:"Shiny",how:"Beat 3 different captains",ok:s=>Object.keys(s.wins).length>=3},
    {id:"frost",n:"Frost",how:"Win 10 ladder matches",ok:()=>lad().w>=10},
    {id:"ember",n:"Ember",how:"Complete 20 daily goals",ok:s=>(s.dgDone||0)>=20},
    {id:"champ",n:"Champion",how:"Win Champion matches against 3 captains",ok:s=>Object.keys(s.champ||{}).length>=3},
    {id:"gilt",n:"Gilded",how:"Reach Crown on the ladder",ok:()=>lad().best>=4}],
  title:[{id:"none",n:"No title",how:"Show no title",ok:()=>true},
    ...Object.keys(TITLE_OF).map(c=>({id:c,n:TITLE_OF[c],cap:c,how:"Beat "+((typeof capOf==="function"&&capOf(c))||{name:"this captain"}).name,ok:s=>!!s.wins[c]})),
    {id:"silver",n:"Silver Tactician",how:"Reach Silver on the ladder",ok:()=>lad().best>=1},
    {id:"gold",n:"Gold Tactician",how:"Reach Gold on the ladder",ok:()=>lad().best>=2},
    {id:"plat",n:"Platinum Tactician",how:"Reach Platinum on the ladder",ok:()=>lad().best>=3},
    {id:"crown",n:"Crown Sovereign",how:"Reach Crown on the ladder",ok:()=>lad().best>=4},
    {id:"ring",n:"Ring Champion",how:"Win a Champion match against every captain",ok:s=>oppIds().every(c=>(s.champ||{})[c])},
    {id:"streak",n:"Unstoppable",how:"Win 5 matches in a row",ok:()=>st0().best>=5},
    {id:"regular",n:"Daily Regular",how:"Complete 15 daily goals",ok:s=>(s.dgDone||0)>=15},
    {id:"duelist",n:"Duelist",how:"Beat a friend online",ok:()=>st0().pvpW>=1}]};
const KIND_NAME={back:"card back",board:"board",title:"title",frame:"card frame"};
function unlockList(kind){ const s=SD(); st0(); return UNLOCKS[kind].filter(u=>!u.cap||oppIds().includes(u.cap)).map(u=>({...u,open:!!u.ok(s)})); }
function unlockSet(){ const out=new Set(); for(const k in UNLOCKS) unlockList(k).forEach(u=>{ if(u.open) out.add(k+":"+u.id); }); return out; }
function equip(){ const s=SD(); s.eq=s.eq||{}; const e=s.eq, ok=(k,id)=>unlockList(k).some(u=>u.id===id&&u.open);
  return {back:ok("back",e.back)?e.back:"royal", board:ok("board",e.board)?e.board:"rooftop", title:ok("title",e.title)?e.title:"none",
    frame:e.frame?(ok("frame",e.frame)?e.frame:"none"):(s.foil&&ok("frame","foil")?"foil":"none")}; }
const titleName=id=>{ const u=UNLOCKS.title.find(t=>t.id===id); return u&&id!=="none"?u.n:""; };
function frameCls(){ const f=equip().frame; return f==="none"?"":f==="foil"?" foil":" fr-"+f; }

/* ---------- daily and weekly goals ---------- */
const GOALS={
  win:{t:"Win a match",ok:M=>M.won},
  held2:{t:"Hold 2 Crowns at the start of one of your turns",ok:M=>M.maxHeld>=2},
  chase3:{t:"Land 3 chases in one match",ok:M=>M.chases>=3},
  ko5:{t:"Knock out 5 enemy units in one match",ok:M=>M.kos>=5},
  cmdwin:{t:"Use your Command and win",ok:M=>M.won&&M.cmd},
  fast:{t:"Win in 8 rounds or fewer",ok:M=>M.won&&M.rounds<=8},
  ladder:{t:"Win a ladder match",ok:M=>M.won&&M.mode==="ladder"},
  rule:{t:"Win a match with an arena rule",ok:M=>M.won&&!!M.rule}};
const WEEKLY={win5:{t:"Win 5 matches",n:5,f:M=>M.won?1:0},chase12:{t:"Land 12 chases",n:12,f:M=>M.chases},ko25:{t:"Knock out 25 enemy units",n:25,f:M=>M.kos}};
const DAILY_GOLD=60, DAILY_BONUS=90, WEEKLY_GOLD=400;
const dayKey=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
function weekKey(){ const d=new Date(); d.setDate(d.getDate()-((d.getDay()+6)%7)); return dayKey(d); }
function elGoalEls(){ const own=POOL().filter(id=>S.owned[id]), c={}; own.forEach(id=>c[UNITS[id].el]=(c[UNITS[id].el]||0)+1); return Object.keys(c).filter(e=>c[e]>=6&&EL[e]).sort(); }
function dayRoll(){ const s=SD(), k=dayKey();
  if(!s.day||s.day.k!==k){ const r=seeded(hashStr("day"+k)), pool=Object.keys(GOALS).slice();
    for(let i=pool.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [pool[i],pool[j]]=[pool[j],pool[i]]; }
    const g=pool.slice(0,3), els=elGoalEls(); if(els.length&&r()<.6) g[2]="el:"+els[Math.floor(r()*els.length)];
    s.day={k,g,done:[false,false,false],bonus:false}; }
  const w=weekKey(); if(!s.week||s.week.k!==w){ const r=seeded(hashStr("wk"+w)), ks=Object.keys(WEEKLY); s.week={k:w,g:ks[Math.floor(r()*ks.length)],p:0,done:false}; }
  return s; }
const goalText=g=>g.startsWith("el:")?`Win with 6 or more ${EL[g.slice(3)].name} cards in your deck`:GOALS[g].t;
const goalOk=(g,M)=>g.startsWith("el:")?M.won&&M.deck.filter(id=>UNITS[id]&&UNITS[id].el===g.slice(3)).length>=6:GOALS[g].ok(M);
function resetIn(){ const n=new Date(), m=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1), t=Math.max(0,m-n); return `${Math.floor(t/3600000)}h ${Math.floor(t/60000)%60}m`; }
function goalsAfter(M){ const s=dayRoll(), out=[]; let gold=0;
  s.day.g.forEach((g,i)=>{ if(!s.day.done[i]&&goalOk(g,M)){ s.day.done[i]=true; s.dgDone=(s.dgDone||0)+1; gold+=DAILY_GOLD; out.push(`${icon("check")} Daily goal: ${esc(goalText(g))} · +${DAILY_GOLD} ${WORLD.currency}`); } });
  if(!s.day.bonus&&s.day.done.every(Boolean)){ s.day.bonus=true; gold+=DAILY_BONUS; out.push(`${icon("gift")} All 3 daily goals done · +${DAILY_BONUS} ${WORLD.currency}`); }
  const W=WEEKLY[s.week.g]; if(!s.week.done){ const add=W.f(M); if(add>0){ s.week.p=Math.min(W.n,s.week.p+add);
      if(s.week.p>=W.n){ s.week.done=true; s.wkDone=(s.wkDone||0)+1; gold+=WEEKLY_GOLD; out.push(`${icon("gift")} Weekly goal: ${esc(W.t)} · +${WEEKLY_GOLD} ${WORLD.currency}`); }
      else out.push(`<span class="sm">Weekly goal: ${esc(W.t)} · ${s.week.p}/${W.n}</span>`); } }
  return {out,gold}; }

/* ---------- ladder and Champion matches ---------- */
function ladderPick(){ const L=lad(), opps=oppList(), k=Math.abs(hashStr("lad"+L.n+(S.captain||"")));
  const rk=Object.keys(RULES); return {cap:opps[k%opps.length].id, tier:[1,1,2,2,3][L.r], rule:L.r>=1?rk[(k>>4)%rk.length]:null}; }
function ladderMatch(){ const P=ladderPick(); openMatch(P.cap,P.tier,{mode:"ladder",rule:P.rule,skin:equip().board}); }
function champMatch(cap){ const s=SD(), rk=Object.keys(RULES), k=Math.abs(hashStr("ch"+cap+((s.champ||{})[cap]||0)+(s.played||0)));
  openMatch(cap,3,{mode:"champ",rule:rk[k%rk.length]}); }
function ladderAfter(won,who){ const L=lad(), out=[]; let gold=0; L.n++;
  if(won){ L.w++; gold+=60; out.push(`${icon("gold")} +60 ${WORLD.currency} · ladder win`);
    if(L.r<4){ L.s++; if(L.s>=3){ L.r++; L.s=0; L.best=Math.max(L.best,L.r); gold+=RANK_GOLD[L.r]; out.push(`<span class="up">${rankBadge(L.r)} Ranked up to ${RANKS[L.r]} · +${RANK_GOLD[L.r]} ${WORLD.currency}</span>`); }
      else out.push(`${STAR(true)} Star earned · ${L.s}/3 toward ${RANKS[L.r+1]}`); }
    else { L.cw=(L.cw||0)+1; out.push(`${rankBadge(4)} Crown rank win · ${L.cw} in total`); } }
  else if(who==="e"){ L.l++; if(L.s>0){ L.s--; out.push(`<span class="sm">Lost a star · ${L.s}/3 toward ${RANKS[Math.min(4,L.r+1)]}</span>`); } else out.push(`<span class="sm">No stars to lose. Your rank is safe.</span>`); }
  return {out,gold}; }

/* everything a finished match gives: returns the reward lines for the result screen */
function progress(who,why){ const s=SD(), t=st0(), won=who==="p", before=unlockSet(), lines=[]; let gold=0;
  t.games++; if(won){ t.wins++; t.streak++; t.best=Math.max(t.best,t.streak); } else if(who==="e") t.streak=0;
  if(won&&G.p&&G.p.leader){ const f=(UNITS[G.p.leader]||{}).fac; if(f){ s.facW=s.facW||{}; s.facW[f]=(s.facW[f]||0)+1; } }
  t.kos+=G.m.kos; t.chases+=G.m.chases; G.m.summons.forEach(id=>t.sum[id]=(t.sum[id]||0)+1);
  const C=capOf(G.capId);
  if(G.mode==="pvp"){ if(won) t.pvpW++; else if(who==="e") t.pvpL++; }
  else if(who==="e"&&G.mode==="cap") s.loss[G.capId]=(s.loss[G.capId]||0)+1;
  if(G.mode==="cap"&&won){ const first=!s.wins[G.capId]; s.wins[G.capId]=(s.wins[G.capId]||0)+1; const g=first?300:80; gold+=g;
    lines.push(`${icon("gold")} +${g} ${WORLD.currency}${first?" · first win against "+esc(C.name):""}`);
    if(first) lines.push(`<span class="up">${CROWN} Champion match against ${esc(C.name)} unlocked</span>`); }
  if(G.mode==="champ"&&won){ const first=!s.champ[G.capId]; s.champ[G.capId]=(s.champ[G.capId]||0)+1; const g=first?400:120; gold+=g;
    lines.push(`${icon("gold")} +${g} ${WORLD.currency} · ${first?"first ":""}Champion win against ${esc(C.name)}`); }
  if(G.mode==="siege"){ s.siegeW=(s.siegeW||0)+(won?1:0); s.siegeL=(s.siegeL||0)+(who==="e"?1:0); if(won){ gold+=60; lines.push(`${icon("gold")} +60 ${WORLD.currency} · Siege win`); } s.siegeN=(s.siegeN||0)+1; }
  if(G.mode==="relic"){ s.relicW=(s.relicW||0)+(won?1:0); s.relicL=(s.relicL||0)+(who==="e"?1:0); if(won){ gold+=60; lines.push(`${icon("gold")} +60 ${WORLD.currency} · Relic Bridge win`); } s.relicN=(s.relicN||0)+1; }
  if(G.mode==="ladder"){ const r=ladderAfter(won,who); lines.push(...r.out); gold+=r.gold; }
  const M={won,mode:G.mode,kos:G.m.kos,chases:G.m.chases,maxHeld:G.m.maxHeld,cmd:G.m.cmd,rounds:G.round,rule:G.rule,deck:G.deckIds||[]};
  const gr=goalsAfter(M); lines.push(...gr.out); gold+=gr.gold;
  const beaten=Object.keys(s.wins).length; if(won&&!s.foil&&beaten>=3) s.foil=1;
  if(won&&G.mode==="cap"&&beaten>=oppList().length&&!s.all){ s.all=1; lines.push(`${icon("crown")} You've beaten every captain in the Standoff`); }
  S.gold+=gold;
  const after=unlockSet(); after.forEach(k=>{ if(!before.has(k)){ const [kind,id]=k.split(":"), u=UNLOCKS[kind].find(x=>x.id===id); lines.push(`<span class="up">${icon("gem")} New ${KIND_NAME[kind]}: ${esc(u.n)}</span> <span class="sm">(Collection)</span>`); } });
  return lines; }

/* ---------- the match menu, the log, the rule card ---------- */
const modeName=()=>({relic:"Relic Bridge",siege:"Siege · Test",cap:"Captain match",champ:"Champion match",ladder:"Ladder",pvp:"Friend match"})[G.mode]||"Match";
function matchMenu(){ const o=$s("std"); if(!o||o.querySelector(".sd-over.menu2")) return; const b=document.createElement("div"); b.className="sd-over menu2";
  const draw_=ask=>{ const sp=SD().speed||1;
    b.innerHTML=`<div class="sd-ob"><button class="sd-x close" data-x>${icon("close")}</button><small>${esc(modeName())} · ${esc(G.layout)}${G.rule?" · "+esc(RULES[G.rule].name):""}</small><h2>Match menu</h2>
      ${ask?`<p class="hint">${G.net?"Give up this match? Your friend wins.":"Give up this match? It counts as a loss."}</p><div class="sd-ob-b"><button class="r2-cta" data-pm="yes"><span>Give up</span></button><button class="r2-cta ghost" data-pm="no"><span>Keep playing</span></button></div>`
      :`<div class="sd-pm"><button class="r2-cta" data-pm="resume"><span>Resume</span></button>
        <button class="sd-pb" data-pm="log">${icon("seal")} Battle log</button>
        <button class="sd-pb" data-pm="replay" ${G.recap&&G.turn==="p"&&!G.busy?"":"disabled"}>${icon("replay")} Replay ${G.net?"friend's":"enemy"} turn</button>
        <button class="sd-pb" data-pm="help">How to play</button>
        <div class="sd-spd"><small>Animation speed</small><div>${SPEEDS.map(([n,v])=>`<button class="${v===sp?"on":""}" data-spd="${v}">${n}</button>`).join("")}</div></div>
        <button class="sd-pb bad" data-pm="quit">${icon("close")} Give up</button></div>`}</div>`;
    b.querySelectorAll("[data-x],[data-pm=resume],[data-pm=no]").forEach(x=>x.onclick=()=>b.remove());
    b.querySelectorAll("[data-spd]").forEach(x=>x.onclick=()=>{ SD().speed=+x.dataset.spd; save(); draw_(); });
    const on=(k,f)=>{ const x=b.querySelector(`[data-pm=${k}]`); if(x) x.onclick=f; };
    on("log",()=>{ b.remove(); logBox(); }); on("replay",()=>{ b.remove(); replay(); }); on("help",()=>{ b.remove(); helpBox(); });
    on("quit",()=>draw_(true)); on("yes",()=>{ b.remove(); giveUp(); }); };
  draw_(); o.appendChild(b); b.onclick=e=>{ if(e.target===b) b.remove(); }; }
async function giveUp(){ if(!G||G.over) return; if(G.net) netSend({t:"resign"}); await finish("e","Surrender"); }
function logBox(){ const o=$s("std"); if(!o) return; const b=document.createElement("div"); b.className="sd-over"; let last=null;
  const who=w=>w==="p"?"You":G.net?"Friend":"Enemy";
  const rows=G.log.map(l=>{ let h=""; if(l.r!==last){ last=l.r; h=`<li class="rd">Round ${Math.min(l.r||1,MAX_ROUNDS)}</li>`; } return h+`<li class="${l.w}"><i>${who(l.w)}</i><span>${esc(l.t)}</span></li>`; }).join("");
  b.innerHTML=`<div class="sd-ob sd-lg"><button class="sd-x close" data-x>${icon("close")}</button><small>${G.log.length} events</small><h2>Battle log</h2><ul>${rows||"<li>Nothing has happened yet.</li>"}</ul></div>`;
  o.appendChild(b); const ul=b.querySelector("ul"); ul.scrollTop=ul.scrollHeight; b.querySelector("[data-x]").onclick=()=>b.remove(); b.onclick=e=>{ if(e.target===b) b.remove(); }; }
const SIEGE_HELP=()=>[`Each side has a <b>Keep</b> with ${KEEP_HP} HP behind its back row. Break the enemy Keep to win.`,
  `End your turn with a unit in the <b>enemy's back row</b> (the top row) and it hits their Keep for its attack.`,
  `Each side has 2 <b>Towers</b> (${TOWER_HP} HP). At the end of their side's turn they hit the nearest enemy within ${TOWER_RANGE} tiles for ${TOWER_DMG}.`,
  `End your turn next to an enemy Tower to hit it. A broken Tower gives you +1 ${WORLD.energyName} every turn.`,
  `Crown tiles are <b>Forges</b>: holding one gives +1 ${WORLD.energyName} next turn. No points in Siege.`,
  `The board is 7 by 7, so heroes step up to ${SIEGE_STEP} tiles at a time.`,
  `After ${SIEGE_ROUNDS} rounds the side whose Keep has more HP wins.`];
const itemsIn=()=>{ if(!G||!G.items) return ""; const r=G.round, ts=["p","e"].map(w=>G.items[w]?G.items[w].at+ITEM_EVERY:G.itemBack[w]).filter(t=>t!=null&&t<=MAX_ROUNDS); if(!ts.length) return ""; return "· "+Math.max(1,Math.min(...ts)-r); };
const RELIC_HELP=()=>[`The board is 5 wide and 7 deep. Units join only on your <b>back row</b>, so everyone has to march in. First to ${RELIC_WIN} points wins, in up to ${RELIC_ROUNDS} rounds.`,
  `${WORLD.energyName}: 3 on your first turn, then <b>${RELIC_EN}</b> each turn, plus 1 while you hold any Crown. With only ${RELIC_CAP} units out there is less to spend on, so you get less than in the classic match.`,
  `Each side can have at most <b>${RELIC_CAP} units</b> on the board. With ${RELIC_CAP} out, play a hero card on one of your units to <b>swap</b>: you pay the new hero's cost, it takes that tile, and the old unit goes back to your hand. Otherwise you wait until one is knocked out.`,
  `Step a unit onto an <b>item tile</b> to take it. One starts behind each side's block. Anyone can take either item.`,
  ...ITEM_KEYS.map(k=>`<b>${ITEMS[k].name}</b>: ${ITEMS[k].tip}`),
  `A taken item comes back <b>${ITEM_EVERY} rounds</b> after it was taken, on a random tile in that side's back two rows. An item nobody takes for ${ITEM_EVERY} rounds changes into another one.${G&&G.items&&itemsIn()?` Next item change in <b>${itemsIn().slice(2)}</b> round${itemsIn().slice(2)==="1"?"":"s"}.`:""}`];
function ruleBox(){ const o=$s("std"); if(!o) return; if(G.relic&&!G.rule){ const b=document.createElement("div"); b.className="sd-over";
    b.innerHTML=`<div class="sd-ob"><small>New mode</small><h2>Relic Bridge</h2><ul class="sd-sgl">${RELIC_HELP().map(l=>`<li>${l}</li>`).join("")}</ul><div class="sd-ob-b"><button class="r2-cta" data-x><span>Got it</span></button></div></div>`;
    o.appendChild(b); b.querySelector("[data-x]").onclick=()=>b.remove(); b.onclick=e=>{ if(e.target===b) b.remove(); }; return; }
  if(G.siege&&!G.rule){ const b=document.createElement("div"); b.className="sd-over";
    b.innerHTML=`<div class="sd-ob"><small>Test mode</small><h2>Siege</h2><ul class="sd-sgl">${SIEGE_HELP().map(l=>`<li>${l}</li>`).join("")}</ul><div class="sd-ob-b"><button class="r2-cta" data-x><span>Got it</span></button></div></div>`;
    o.appendChild(b); b.querySelector("[data-x]").onclick=()=>b.remove(); b.onclick=e=>{ if(e.target===b) b.remove(); }; return; }
  if(!G.rule) return; const b=document.createElement("div"); b.className="sd-over";
  b.innerHTML=`<div class="sd-ob"><small>Arena rule · ${esc(G.layout)}</small><h2>${esc(RULES[G.rule].name)}</h2><p class="hint">${esc(ruleDesc(G.rule))}</p><div class="sd-ob-b"><button class="r2-cta" data-x><span>Got it</span></button></div></div>`;
  o.appendChild(b); b.querySelector("[data-x]").onclick=()=>b.remove(); b.onclick=e=>{ if(e.target===b) b.remove(); }; }

/* ---------- the enemy-turn replay: snapshots taken during the enemy turn ---------- */
function snap(cap){ if(!G||!G.rec||G.sim||G.fast) return; G.rec.push({cap,pieces:G.pieces.map(q=>({...q,st:{...q.st}})),pp:G.p.pts,ep:G.e.pts}); }
async function replay(){ const R=G&&G.recap; if(!R||G.busy||G.turn!=="p"||G.over) return; const o=$s("std"); if(!o) return;
  G.busy=true; G.replaying=true; G.sel=null; const live=G.pieces, pp=G.p.pts, ep=G.e.pts;
  const bar=document.createElement("div"); bar.className="sd-rpbar"; o.querySelector(".sd-stage").appendChild(bar); let skip=false; bar.onclick=()=>{ skip=true; };
  try{ for(let i=0;i<R.frames.length&&!skip;i++){ const f=R.frames[i]; G.pieces=f.pieces.map(q=>({...q,st:{...q.st}})); G.p.pts=f.pp; G.e.pts=f.ep;
      bar.innerHTML=`<small>Replay · ${i+1} of ${R.frames.length}</small><b>${esc(i?f.cap:(G.net?"Start of your friend's turn":"Start of the enemy turn"))}</b><span>Tap to stop</span>`;
      G._sp=G._se=null; render(); await sleep(i?1000:800); } }
  finally{ G.pieces=live; G.p.pts=pp; G.e.pts=ep; G._sp=G._se=null; G.replaying=false; G.busy=false; bar.remove(); render(); } }

/* ---------- collection and stats pages ---------- */
function collectionBox(kind){ kind=kind||"back"; const old=$s("sdCol"); if(old) old.remove();
  const b=document.createElement("div"); b.id="sdCol"; b.className="sd-over fixed sd-cl"; document.body.appendChild(b);
  const draw_=()=>{ const eq=equip(), list=unlockList(kind), have=list.filter(u=>u.open).length;
    const pv=u=>kind==="back"?`<i class="cb cb-${u.id}"></i>`:kind==="board"?`<img src="${SKINS[u.id].bg}" alt="" loading="lazy">`:kind==="frame"?`<span class="sd-card sum${u.id==="none"?"":u.id==="foil"?" foil":" fr-"+u.id}" style="--ec:#8a7ab8"><span class="sd-cost">2</span><span class="sd-art"></span><b>Card</b></span>`:`<span class="tt">${esc(u.id==="none"?"No title":u.n)}</span>`;
    b.innerHTML=`<div class="sd-ob"><button class="sd-x close" data-x>${icon("close")}</button><small>Crown Standoff</small><h2>Collection</h2>
      <div class="sd-ctab">${Object.keys(UNLOCKS).map(k=>`<button class="${k===kind?"on":""}" data-k="${k}">${({back:"Card backs",board:"Boards",title:"Titles",frame:"Card frames"})[k]} · ${unlockList(k).filter(u=>u.open).length}/${unlockList(k).length}</button>`).join("")}</div>
      <p class="hint">${({back:"Your card back is on your deck pile and on every card you draw, and online your friend sees your hand in it. Beat a captain to win their card back.",board:"Your board is used for ladder and friend matches. Captains keep their own arena.",title:"Your title shows under your name in every match.",frame:"Your frame goes around every card in your hand."})[kind]} ${have}/${list.length} unlocked.</p>
      <div class="sd-cg">${list.map(u=>{ const on=eq[kind]===u.id; return `<button class="sd-ci${on?" on":""}${u.open?"":" lk"}" data-id="${u.id}" ${u.open?"":"disabled"}><span class="pv">${pv(u)}${u.open?"":`<span class="lk">${icon("lock")}</span>`}</span><b>${esc(u.n)}</b><small>${on?"In use":u.open?"Tap to use":esc(u.how)}</small></button>`; }).join("")}</div></div>`;
    b.querySelector("[data-x]").onclick=()=>{ b.remove(); if(tab==="standoff") renderHub(); };
    b.querySelectorAll("[data-k]").forEach(x=>x.onclick=()=>{ kind=x.dataset.k; draw_(); });
    b.querySelectorAll(".sd-ci[data-id]:not(.lk)").forEach(x=>x.onclick=()=>{ const s=SD(); s.eq=s.eq||{}; s.eq[kind]=x.dataset.id; save(); draw_(); }); };
  draw_(); b.onclick=e=>{ if(e.target===b){ b.remove(); if(tab==="standoff") renderHub(); } }; }
function statsBox(){ const s=SD(), t=st0(), L=lad(), wins=Math.max(t.wins,Object.values(s.wins).reduce((a,b)=>a+b,0)), games=Math.max(t.games,s.played||0,wins);
  const top=Object.entries(t.sum).sort((a,b)=>b[1]-a[1]).slice(0,6).filter(([id])=>UNITS[id]);
  const b=document.createElement("div"); b.className="sd-over fixed sd-cl"; document.body.appendChild(b);
  b.innerHTML=`<div class="sd-ob"><button class="sd-x close" data-x>${icon("close")}</button><small>Crown Standoff</small><h2>Your stats</h2>
    <div class="sd-sg"><div><b>${games}</b><span>Matches</span></div><div><b>${wins}</b><span>Wins</span></div><div><b>${games?Math.min(100,Math.round(wins/Math.max(games,wins)*100)):0}%</b><span>Win rate</span></div>
      <div><b>${t.streak}</b><span>Win streak</span></div><div><b>${t.best}</b><span>Best streak</span></div><div><b>${t.kos}</b><span>Knockouts</span></div><div><b>${t.chases}</b><span>Chases</span></div>
      <div><b style="color:${RANK_COL[L.best]}">${RANKS[L.best]}</b><span>Best rank</span></div><div><b>${t.pvpW}-${t.pvpL}</b><span>Online W-L</span></div></div>
    <div class="sd-h3">Captains</div>
    <table class="sd-st"><tr><th>Captain</th><th>Wins</th><th>Losses</th><th>Champion</th><th class="hide-s">Plays like</th></tr>
      ${oppList().map(c=>`<tr><td>${capAvatar(c.id,"md")}${esc(c.name)}</td><td>${s.wins[c.id]||0}</td><td>${s.loss[c.id]||0}</td><td>${s.champ[c.id]?`${s.champ[c.id]} win${s.champ[c.id]>1?"s":""}`:s.wins[c.id]?"Open":"Locked"}</td><td class="hide-s">${esc(styleOf(c.id).name||"")}</td></tr>`).join("")}</table>
    <div class="sd-h3">Most used heroes</div>
    ${top.length?`<div class="sd-th">${top.map(([id,n])=>`<span>${r2face(id,"r2-face")}${esc(UNITS[id].name)}<b>${n} summon${n>1?"s":""}</b></span>`).join("")}</div>`:`<p class="hint">Play a match to see who you summon most.</p>`}
    <div class="sd-h3">Ladder</div><p class="hint">${rankBadge(L.r)} ${RANKS[L.r]}${L.r<4?` · ${L.s}/3 stars`:` · ${L.cw||0} Crown wins`} · ${L.w} wins, ${L.l} losses</p></div>`;
  b.querySelector("[data-x]").onclick=()=>b.remove(); b.onclick=e=>{ if(e.target===b) b.remove(); }; }

/* ---------- the modes row on the Standoff tab ---------- */
function siegeCardHTML(){ return `<div class="sdt-md siege"><small>New mode · Test</small><b>Siege</b><p>Break the enemy Keep on a bigger 7 by 7 board. March into their back row, smash their Towers, hold the Forges for ${WORLD.energyName}. Your record: ${SD().siegeW||0} wins, ${SD().siegeL||0} losses.</p>
      <div class="sdt-mb"><button class="sd-play" data-stdsiege>${icon("play")} Play Siege</button><button class="ar-rf" data-stdsiegetut>Tutorial</button><span class="sdt-nx">Next: <b>${esc((siegeOpp()||{}).name||"?")}</b></span></div></div>`; }
function relicCardHTML(){ const s=SD(); return `<div class="sdt-md relic"><small>New mode</small><b>Relic Bridge</b><p>A longer Bridge with 3 units per side: march in from your back row, then race for the Crowns or grab an item first. Rally Horn, Aegis Shard or Warden's Mark. Your record: ${s.relicW||0} wins, ${s.relicL||0} losses.</p>
      <div class="sdt-mb"><button class="sd-play" data-stdrelic>${icon("play")} Play Relic Bridge</button><button class="ar-rf" data-stdrelictut>Tutorial</button><span class="sdt-nx">Next: <b>${esc((relicOpp()||{}).name||"?")}</b></span></div></div>`; }
function modesHTML(){ const s=dayRoll(), L=lad(), W=WEEKLY[s.week.g], P=ladderPick(), pc=capOf(P.cap);
  return `<div class="sdt-modes">
    <div class="sdt-md lad" style="--rc:${RANK_COL[L.r]}"><small>Ladder</small><b>${rankBadge(L.r)}${RANKS[L.r]}</b>
      ${L.r<4?`<div class="sd-stars">${[0,1,2].map(i=>STAR(i<L.s)).join("")}</div>`:`<p>${L.cw||0} wins at Crown rank</p>`}
      <p>Win to earn a star, 3 stars ranks you up. Losing costs a star, never a rank. Next: <b>${esc(pc?pc.name:"?")}</b>${P.rule?` · ${esc(RULES[P.rule].name)}`:""}.</p>
      <div class="sdt-mb"><button class="sd-play" data-stdlad>${icon("play")} Play ranked</button></div></div>
    <div class="sdt-md day"><small>Daily goals · new in ${resetIn()}</small>
      <ul class="sdt-gl">${s.day.g.map((g,i)=>`<li class="${s.day.done[i]?"ok":""}"><i>${s.day.done[i]?icon("check"):""}</i><span>${esc(goalText(g))}</span><em>+${DAILY_GOLD}</em></li>`).join("")}</ul>
      <div class="sdt-wk">Weekly: <b>${esc(W.t)}</b> · ${s.week.p}/${W.n}${s.week.done?" · done":` · +${WEEKLY_GOLD} ${WORLD.currency}`}<div class="bar"><i style="width:${s.week.p/W.n*100}%"></i></div></div></div>
    ${relicCardHTML()}
    <div class="sdt-md net"><small>Online</small><b>Play a friend</b><p>A live match against a friend with a room code. You both need to be online at the same time.</p>
      <div class="sdt-mb"><button class="sd-play" data-stdhost>Host a room</button><button class="ar-rf" data-stdjoin>Join with a code</button></div></div></div>`; }

/* =================================================================
   ONLINE: two players, one room code, a live Supabase broadcast channel.
   Both games run the same rules from the same shuffle seed; only the moves
   travel. Each side checks every move it receives and compares a checksum,
   so a changed or out-of-step game is caught.
================================================================= */
const NET={ch:null,timer:null};
const CODE_CH="ABCDEFGHJKMNPQRSTUVWXYZ23456789", TURN_SECS=120;
const newCode=()=>Array.from({length:5},()=>CODE_CH[Math.floor(Math.random()*CODE_CH.length)]).join("");
function netProfile(){ const deck=myDeck(), eq=equip(), cp=S.captain||"cap5";
  return {v:STD_VER,deck,leader:myLeader(deck),cap:cp,name:(capOf(cp)||{}).name||"Captain",title:titleName(eq.title),back:eq.back,board:eq.board}; }
function netValid(p){ if(!p||p.v!==STD_VER||!Array.isArray(p.deck)) return false;
  const d=p.deck; if(d.length<DECK_MIN||d.length>DECK_MAX||new Set(d).size!==d.length) return false;
  if(!d.every(id=>UNITS[id]&&!UNITS[id].enemy&&UNITS[id].hp&&UNITS[id].moves&&UNITS[id].moves.length)) return false;
  return d.includes(p.leader)&&!!CMD[p.cap]; }
function netClean(p){ return {...p,name:String(p.name||"Captain").slice(0,24),title:String(p.title||"").slice(0,28),back:UNLOCKS.back.some(u=>u.id===p.back)?p.back:"royal",board:SKINS[p.board]?p.board:"rooftop"}; }
function netClose(){ clearInterval(NET.timer); NET.timer=null; if(NET.ch){ try{ netPost({k:"bye"}); }catch(e){} const ch=NET.ch; NET.ch=null; sbClient().then(sb=>sb&&sb.removeChannel(ch)).catch(()=>{}); } NET.gid=null; }
function netPost(m){ if(NET.ch) NET.ch.send({type:"broadcast",event:"m",payload:{...m,from:NET.id}}); }
async function netConnect(code,role){ netClose(); const sb=typeof sbClient==="function"?await sbClient():null; if(!sb) throw new Error("The online service is not available.");
  Object.assign(NET,{code,role,id:Math.random().toString(36).slice(2,10),peer:null,sent:[],rx:1,buf:{},q:Promise.resolve(),seen:Date.now(),started:false,gid:null});
  const ch=sb.channel("crown-standoff-"+code,{config:{broadcast:{self:false}}}); NET.ch=ch;
  ch.on("broadcast",{event:"m"},({payload})=>{ try{ netRecv(payload); }catch(e){ console.warn(e); } });
  await new Promise((res,rej)=>{ const t=setTimeout(()=>rej(new Error("Couldn't reach the online service.")),12000);
    ch.subscribe(st=>{ if(st==="SUBSCRIBED"){ clearTimeout(t); res(); } else if(st==="CHANNEL_ERROR"||st==="TIMED_OUT"){ clearTimeout(t); rej(new Error("Couldn't reach the online service.")); } }); }); }
function lobbyBox(role){ const old=$s("sdNet"); if(old) old.remove(); const b=document.createElement("div"); b.id="sdNet"; b.className="sd-over fixed sd-net"; document.body.appendChild(b);
  const stat=(t,c)=>{ const e=b.querySelector(".sd-nst"); if(e){ e.textContent=t; e.className="sd-nst"+(c?" "+c:""); } };
  const cancel=()=>{ clearInterval(NET.join); netClose(); b.remove(); };
  if(role==="host"){ const code=newCode();
    b.innerHTML=`<div class="sd-ob"><small>Play a friend · you host</small><h2>Room code</h2><div class="sd-code">${code}</div>
      <p class="hint">Send this code to your friend. They open Crown Standoff, tap <b>Join with a code</b> and type it in. Your deck and captain are used.</p>
      <p class="sd-nst">Opening the room…</p><div class="sd-ob-b"><button class="r2-cta ghost" data-c><span>Cancel</span></button></div></div>`;
    b.querySelector("[data-c]").onclick=cancel;
    netConnect(code,"host").then(()=>stat("Room open. Waiting for your friend to join…")).catch(e=>stat(e.message,"bad")); NET.lobby=stat; }
  else { b.innerHTML=`<div class="sd-ob"><small>Play a friend · join</small><h2>Enter the code</h2>
      <input class="sd-ci-in" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCDE">
      <p class="sd-nst">Ask your friend for their 5-letter room code.</p><div class="sd-ob-b"><button class="r2-cta" data-j><span>Join</span></button><button class="r2-cta ghost" data-c><span>Cancel</span></button></div></div>`;
    const inp=b.querySelector("input"); inp.focus(); b.querySelector("[data-c]").onclick=cancel;
    inp.oninput=()=>{ inp.value=inp.value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,5); };
    const go=async()=>{ const code=inp.value; if(code.length!==5){ stat("The code has 5 letters and numbers.","bad"); return; } stat("Connecting…");
      try{ await netConnect(code,"guest"); NET.lobby=stat; stat("Connected. Waiting for the host to start…"); const me=netProfile();
        clearInterval(NET.join); const ping=()=>{ if(NET.started) return clearInterval(NET.join); netPost({k:"join",prof:me}); }; ping(); NET.join=setInterval(ping,2000);
        setTimeout(()=>{ if(!NET.started&&NET.ch) stat("No answer yet. Check the code, and that your friend's room is still open.","bad"); },15000); }
      catch(e){ stat(e.message,"bad"); } };
    b.querySelector("[data-j]").onclick=go; inp.onkeydown=e=>{ if(e.key==="Enter") go(); }; } }
function netRecv(m){ if(!m||m.from===NET.id) return; NET.seen=Date.now();
  if(m.k==="join"&&NET.role==="host"){ if(NET.peer&&NET.peer!==m.from) return;
    if(!netValid(m.prof)){ netPost({k:"bad",to:m.from,why:m.prof&&m.prof.v!==STD_VER?"Your game is out of date. Reload the page and try again.":"That deck can't be used online."}); return; }
    if(NET.started){ if(NET.startMsg) netPost(NET.startMsg); return; }
    NET.peer=m.from; const lk=Object.keys(LAYOUTS), A=netClean(netProfile()), B=netClean(m.prof);
    NET.startMsg={k:"start",to:m.from,seed:Math.floor(Math.random()*2147483647),layout:lk[Math.floor(Math.random()*lk.length)],A,B,board:A.board};
    netPost(NET.startMsg); netBegin(NET.startMsg,"A"); return; }
  if(m.k==="bad"&&m.to===NET.id){ NET.lobby&&NET.lobby(m.why,"bad"); clearInterval(NET.join); return; }
  if(m.k==="start"&&NET.role==="guest"&&m.to===NET.id){ if(NET.started) return; NET.peer=m.from; netBegin(m,"B"); return; }
  if(m.from!==NET.peer) return;
  if(m.k==="fail"){ if(G&&G.net&&!G.over) netFail("Your friend's game stopped the match: "+String(m.why||"").slice(0,80),true); return; }
  if(m.k==="bye"){ if(G&&G.net&&!G.over) netWaitBox("Your friend left the match.",true); return; }
  if(m.k==="need"){ NET.sent.filter(x=>x.n>=m.at).forEach(x=>netPost(x)); return; }
  if(m.k==="ping"){ if(m.n>=NET.rx) netPost({k:"need",at:NET.rx}); netHideWait(); return; }
  if(m.k==="act"){ if(m.n<NET.rx) return; NET.buf[m.n]=m; if(m.n>NET.rx){ netPost({k:"need",at:NET.rx}); return; }
    NET.q=NET.q.then(async()=>{ while(NET.buf[NET.rx]){ const x=NET.buf[NET.rx]; delete NET.buf[NET.rx]; NET.rx++; await netRun(x); } }); } }
function netBegin(msg,me){ NET.started=true; clearInterval(NET.join); const b=$s("sdNet"); if(b) b.remove();
  NET.gid=Math.random().toString(36).slice(2); const them=me==="A"?msg.B:msg.A;
  openMatch(them.cap,1,{mode:"pvp",net:{me,A:msg.A,B:msg.B,seed:msg.seed,gid:NET.gid},layout:msg.layout,skin:msg.board});
  netPost({k:"ping",n:0}); clearInterval(NET.timer); NET.timer=setInterval(netTick,1000); }
function netSend(a){ if(!G||!G.net||G.net.gid!==NET.gid) return; if(a.y!=null&&G.net.flip) a={...a,y:NY-1-a.y}; const m={k:"act",n:NET.sent.length+1,a,h:netHash()}; NET.sent.push(m); netPost(m); }
function netHash(){ const f=G.net.flip, Y=y=>f?NY-1-y:y, lab=w=>(w==="p")===(G.net.me==="A")?"A":"B";
  const ps=G.pieces.filter(q=>q.alive).map(q=>[q.uid,lab(q.side),q.x,Y(q.y),q.hp,q.shield,Object.keys(q.st).sort().join("")].join(",")).sort().join("|");
  const sides=(G.net.me==="A"?[G.p,G.e]:[G.e,G.p]).map(s=>[s.pts,s.en,s.hand.length,s.deck.length,s.cmdUsed?1:0].join(",")).join("|");
  return hashStr(ps+"#"+sides+"#"+G.round+G.turn.replace(/./,t=>lab(t))); }
async function netRun(m){ if(!G||!G.net||G.over) return; const a=m.a; let ok=false;
  try{ while(G.busy&&!G.over) await new Promise(z=>setTimeout(z,60)); G.busy=true; ok=await netApply(a); }
  finally{ if(G){ G.busy=false; render(); } }
  if(!G||G.over) return;
  if(!ok){ netFail("Your friend's game sent a move this game doesn't allow."); return; }
  if(m.h!==netHash()) netFail("The two games fell out of step."); }
async function netApply(a){ const Y=y=>G.net.flip?NY-1-y:y, E=G.e;
  if(a.t==="resign"){ await finish("p","Resign"); return true; }
  if(G.turn!=="e") return false;
  if(a.t==="sum"){ const c=E.hand[a.ci], y=Y(a.y); if(!c||c.k!=="sum"||E.en<stats(c.id).cost||!homeRows("e").includes(y)||!inB(a.x,y)||pieceAt(a.x,y)) return false; await doSummon("e",a.ci,a.x,y); return true; }
  if(a.t==="step"){ const q=G.pieces.find(o=>o.uid===a.pu&&o.alive&&o.side==="e"), y=Y(a.y); if(!q||!stepsFor(q).some(([sx,sy])=>sx===a.x&&sy===y)) return false; await doStep(q,a.x,y); return true; }
  if(a.t==="mv"){ const q=G.pieces.find(o=>o.uid===a.pu&&o.alive&&o.side==="e"), t=pieceAt(a.x,Y(a.y)); if(!q||q.acted||!t) return false; let m, ci=null;
    if(a.ci==null) m=basicOf(q.id); else { const c=E.hand[a.ci]; if(!c||c.k!=="mv"||c.pu!==q.uid||E.en<moveCost(c.m)) return false; m=c.m; ci=a.ci; }
    if(!moveTargets(q,m).includes(t)) return false; await doMove(q,m,t,ci); return true; }
  if(a.t==="cmd"){ if(E.cmdUsed) return false; await useCmd("e"); return true; }
  if(a.t==="end"){ await endTurn("e"); return true; }
  return false; }
function netFail(why,quiet){ if(!G||G.over) return; G.net.broke=why; if(!quiet) netPost({k:"fail",why}); finish("draw","Desync"); }
function netTick(){ if(!G||!G.net||G.net.gid!==NET.gid){ clearInterval(NET.timer); return; } if(G.over) return;
  netPost({k:"ping",n:NET.sent.length});
  if(G.net.turnOf!==G.turn+G.round){ G.net.turnOf=G.turn+G.round; G.net.deadline=Date.now()+TURN_SECS*1000; }
  const left=Math.ceil((G.net.deadline-Date.now())/1000); G.net.left=Math.max(0,left);
  const c=document.querySelector("#std .sd-clock"); if(c){ c.textContent=G.net.left+"s"; c.classList.toggle("low",G.net.left<=20); } else render();
  if(G.turn==="p"&&left<=0&&!G.busy){ G.busy=true; G.sel=null; (async()=>{ try{ banner("Time's up","Your turn ends","p"); await endTurn("p"); if(G) netSend({t:"end"}); } finally{ if(G){ G.busy=false; render(); } } })(); }
  const quiet=(Date.now()-NET.seen)/1000;
  if(quiet>40) netWaitBox("Your friend's connection dropped.",quiet>70);
  else if(G.turn==="e"&&left<-25) netWaitBox("Your friend ran out of time.",true); }
function netWaitBox(msg,canClaim){ const o=$s("std"); if(!o||G.over) return; let w=o.querySelector(".sd-wait");
  if(!w){ w=document.createElement("div"); w.className="sd-wait"; o.appendChild(w); }
  const key=msg+canClaim; if(w.dataset.k===key) return; w.dataset.k=key;
  w.innerHTML=`<b>Waiting…</b><p>${esc(msg)}${canClaim?" You can keep waiting, or take the win.":" Waiting for them to come back."}</p>${canClaim?`<div class="sd-ob-b"><button class="r2-cta" data-cw><span>Take the win</span></button></div>`:""}`;
  const cw=w.querySelector("[data-cw]"); if(cw) cw.onclick=()=>{ w.remove(); netPost({k:"bye"}); finish("p","Left"); }; }
function netHideWait(){ const w=document.querySelector("#std .sd-wait"); if(w&&!/left/.test(w.textContent)) w.remove(); }
addEventListener("pagehide",()=>{ if(NET.ch) netPost({k:"bye"}); });

/* test hooks for local checks: STD.sim plays computer against computer */
function flipBoard(){ const g=G; [g.p,g.e]=[g.e,g.p]; g.pieces.forEach(q=>{ q.side=q.side==="p"?"e":"p"; q.y=NY-1-q.y; }); g.turn=g.turn==="p"?"e":"p";  const sw=w=>w==="p"?"e":"p";
  if(g.items){ const a=g.items.p, b=g.items.e; g.items={p:b,e:a}; [a,b].forEach(it=>{ if(it){ it.w=sw(it.w); it.y=NY-1-it.y; } }); } if(g.horn) g.horn=sw(g.horn); }
window.STD={ reveal:(c,ci,x,y)=>revealEnemy(c,ci,x,y), vfx:(k,o,by)=>({heal:()=>healFx(o,by),bolt:()=>boltFx(by,o),wave:()=>waveFx(o.y,by),impact:()=>impactFx(o,by),shield:()=>shieldFx(o,by),blast:()=>blastFx(o.x,o.y,by)})[k](), hash:()=>netHash(), ladder:ladderMatch, champ:champMatch, lobby:lobbyBox, col:collectionBox, statsBox, lad, dayRoll, equip, NET, get RULES(){ return RULES; }, tut:openTutorial, tutPick, setWin:v=>WIN=v, open:openMatch, get G(){ return G; }, stats, oppDeck, myDeck, close:closeStd, cmd:CMD,
  async sim(n=20,tierE=1,tierP=1,cap,mode){ const res={p:0,e:0,draw:0,rounds:[],pts:[],stall:0};
    for(let i=0;i<n;i++){ openMatch(cap||oppList()[0].id,tierE,mode?{mode}:{}); const me=G; me.fast=true; me.sim=true; let guard=0;
      while(!me.over&&guard++<200){ if(me.turn==="p"){ flipBoard(); me._noEnd=true; me.tier=tierP; me._fl=1; await aiTurn(); me._fl=0; me._noEnd=false; me.tier=tierE; flipBoard(); if(!me.over) await endTurn("p"); } else await sleep(0); }
      if(guard>=200) res.stall++;
      const wn=me._wf&&me.winner!=="draw"?(me.winner==="p"?"e":"p"):me.winner; res[wn||"draw"]++; res.rounds.push(me.round); res.pts.push(me.p.pts+"-"+me.e.pts); res.items=(res.items||0)+me.log.filter(l=>/ takes the /.test(l.t)).length; res.why=(res.why||[]).concat(me._why||""); }
    closeStd(true); return res; } };
})();
