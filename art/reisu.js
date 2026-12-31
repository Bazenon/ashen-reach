/* Reisu, Frame Zero: base form (reisu), Half Havoc (reisu_half) and Crimson Havoc (reisu_od). Every pose faces east */
(function(){ const p={
  ready:{"w":746,"h":978,"pivot":[442,921],"scale":1,"facing":1,"an":{"head":[470,129],"mouth":[470,163],"chest":[453,316],"fist":[664,327],"sword":[664,327]},"src":"art/reisu/reisu_ready.webp"},
  run:{"w":928,"h":858,"pivot":[447,810],"scale":1,"facing":1,"an":{"head":[771,63],"mouth":[771,97],"chest":[754,250],"fist":[908,267],"sword":[908,267]},"src":"art/reisu/reisu_run.webp"},
  windup:{"w":710,"h":997,"pivot":[400,958],"scale":1,"facing":1,"an":{"head":[373,292],"mouth":[373,326],"chest":[356,480],"fist":[588,115],"sword":[588,115]},"src":"art/reisu/reisu_windup.webp"},
  cleave:{"w":973,"h":862,"pivot":[375,811],"scale":1,"facing":1,"an":{"head":[518,156],"mouth":[518,190],"chest":[501,344],"fist":[791,719],"sword":[791,719]},"src":"art/reisu/reisu_cleave.webp"},
  sweep:{"w":958,"h":894,"pivot":[443,861],"scale":1,"facing":1,"an":{"head":[573,59],"mouth":[573,93],"chest":[556,247],"fist":[938,411],"sword":[938,411]},"src":"art/reisu/reisu_sweep.webp"},
  taunt:{"w":629,"h":976,"pivot":[248,937],"scale":1,"facing":1,"an":{"head":[272,43],"mouth":[272,77],"chest":[255,231],"fist":[555,214],"sword":[555,214]},"src":"art/reisu/reisu_taunt.webp"},
  hurt:{"w":965,"h":939,"pivot":[520,905],"scale":1,"facing":1,"an":{"head":[708,68],"mouth":[708,103],"chest":[691,256],"fist":[315,683],"sword":[315,683]},"src":"art/reisu/reisu_hurt.webp"},
  wounded:{"w":904,"h":943,"pivot":[438,905],"scale":1,"facing":1,"an":{"head":[506,148],"mouth":[506,182],"chest":[489,335],"fist":[677,301],"sword":[677,301]},"src":"art/reisu/reisu_wounded.webp"},
  victory:{"w":726,"h":987,"pivot":[406,946],"scale":1,"facing":1,"an":{"head":[406,165],"mouth":[406,199],"chest":[389,352],"fist":[696,404],"sword":[696,404]},"src":"art/reisu/reisu_victory.webp"},
  transform1:{"w":701,"h":957,"pivot":[379,924],"scale":1,"facing":1,"an":{"head":[499,70],"mouth":[499,105],"chest":[481,258],"fist":[686,286],"sword":[686,286]},"src":"art/reisu/reisu_transform1.webp"},
  revert:{"w":834,"h":963,"pivot":[359,925],"scale":1,"facing":1,"an":{"head":[478,64],"mouth":[478,99],"chest":[461,252],"fist":[820,856],"sword":[820,856]},"src":"art/reisu/reisu_revert.webp"}
};
 p.base=p.ready; p.flinch=p.hurt; p.kneelR=p.wounded; p.slash=p.cleave; p.follow=p.cleave; p.counter=p.cleave; p.cast=p.taunt; p.guard=p.taunt; p.shield=p.taunt; p.charge=p.windup;
 const h={
  hready:{"w":727,"h":961,"pivot":[374,920],"scale":1,"facing":1,"an":{"head":[511,76],"mouth":[511,111],"chest":[493,264],"fist":[715,350],"sword":[715,350]},"src":"art/reisu/reisu_hready.webp"},
  hdash:{"w":934,"h":850,"pivot":[418,804],"scale":1,"facing":1,"an":{"head":[810,98],"mouth":[810,132],"chest":[793,285],"fist":[913,381],"sword":[913,381]},"src":"art/reisu/reisu_hdash.webp"},
  iaiwind:{"w":852,"h":956,"pivot":[393,913],"scale":1,"facing":1,"an":{"head":[632,69],"mouth":[632,104],"chest":[615,257],"fist":[837,349],"sword":[837,349]},"src":"art/reisu/reisu_iaiwind.webp"},
  iai:{"w":959,"h":936,"pivot":[414,892],"scale":1,"facing":1,"an":{"head":[584,148],"mouth":[584,182],"chest":[567,335],"fist":[943,755],"sword":[943,755]},"src":"art/reisu/reisu_iai.webp"},
  flurry:{"w":964,"h":933,"pivot":[408,899],"scale":1,"facing":1,"an":{"head":[551,114],"mouth":[551,148],"chest":[534,301],"fist":[749,267],"sword":[749,267]},"src":"art/reisu/reisu_flurry.webp"},
  hhurt:{"w":929,"h":931,"pivot":[510,892],"scale":1,"facing":1,"an":{"head":[630,72],"mouth":[630,106],"chest":[612,260],"fist":[909,192],"sword":[909,192]},"src":"art/reisu/reisu_hhurt.webp"},
  transform2:{"w":903,"h":985,"pivot":[532,949],"scale":1,"facing":1,"an":{"head":[532,78],"mouth":[532,113],"chest":[515,266],"fist":[891,311],"sword":[891,311]},"src":"art/reisu/reisu_transform2.webp"}
};
 h.base=h.hready; h.run=h.hdash; h.flinch=h.hhurt; h.hurt=h.hhurt; h.kneelR=h.hhurt; h.wounded=h.hhurt; h.victory=h.hready; h.windup=h.iaiwind; h.slash=h.iai; h.follow=h.iai; h.counter=h.iai; h.cast=h.hready; h.guard=h.hready; h.shield=h.hready; h.taunt=h.hready; h.charge=h.iaiwind; h.transform=h.transform2; h.revert=p.revert;
 const q={
  cready:{"w":893,"h":943,"pivot":[522,899],"scale":1,"facing":1,"an":{"head":[642,182],"mouth":[642,216],"chest":[625,369],"fist":[881,516],"sword":[881,516]},"src":"art/reisu/reisu_cready.webp"},
  cdash:{"w":947,"h":686,"pivot":[403,663],"scale":1,"facing":1,"an":{"head":[710,161],"mouth":[710,195],"chest":[693,349],"fist":[932,520],"sword":[932,520]},"src":"art/reisu/reisu_cdash.webp"},
  claw:{"w":948,"h":943,"pivot":[450,902],"scale":1,"facing":1,"an":{"head":[580,195],"mouth":[580,229],"chest":[563,383],"fist":[774,605],"sword":[774,605]},"src":"art/reisu/reisu_claw.webp"},
  rend:{"w":977,"h":889,"pivot":[472,854],"scale":1,"facing":1,"an":{"head":[557,154],"mouth":[557,188],"chest":[540,342],"fist":[950,239],"sword":[950,239]},"src":"art/reisu/reisu_rend.webp"},
  overheat:{"w":814,"h":950,"pivot":[471,909],"scale":1,"facing":1,"an":{"head":[625,145],"mouth":[625,179],"chest":[608,333],"fist":[795,435],"sword":[795,435]},"src":"art/reisu/reisu_overheat.webp"},
  ultcall:{"w":587,"h":992,"pivot":[352,956],"scale":1,"facing":1,"an":{"head":[318,386],"mouth":[318,420],"chest":[301,573],"fist":[232,198],"sword":[232,198]},"src":"art/reisu/reisu_ultcall.webp"},
  ultcrash:{"w":980,"h":825,"pivot":[368,733],"scale":1,"facing":1,"an":{"head":[641,190],"mouth":[641,224],"chest":[624,378],"fist":[760,760],"sword":[760,760]},"src":"art/reisu/reisu_ultcrash.webp"},
  churt:{"w":909,"h":973,"pivot":[521,928],"scale":1,"facing":1,"an":{"head":[521,238],"mouth":[521,272],"chest":[504,426],"fist":[777,409],"sword":[777,409]},"src":"art/reisu/reisu_churt.webp"},
  cvictory:{"w":672,"h":1008,"pivot":[339,968],"scale":1,"facing":1,"an":{"head":[543,210],"mouth":[543,244],"chest":[526,398],"fist":[646,517],"sword":[646,517]},"src":"art/reisu/reisu_cvictory.webp"},
  revert:{"w":834,"h":963,"pivot":[359,925],"scale":1,"facing":1,"an":{"head":[478,64],"mouth":[478,99],"chest":[461,252],"fist":[820,856],"sword":[820,856]},"src":"art/reisu/reisu_revert.webp"}
};
 q.base=q.cready; q.run=q.cdash; q.flinch=q.churt; q.hurt=q.churt; q.kneelR=q.churt; q.wounded=q.churt; q.victory=q.cvictory; q.windup=q.cready; q.slash=q.claw; q.follow=q.claw; q.counter=q.claw; q.cast=q.overheat; q.charge=q.overheat; q.guard=q.cready; q.shield=q.cready; q.taunt=q.cready;
 window.SPRITES=window.SPRITES||{}; SPRITES.reisu={ref:760,poses:p,idle:"ready",lowIdle:"wounded",blend:1,sqK:.5}; SPRITES.reisu_half={ref:760,poses:h,idle:"hready",blend:1,sqK:.45}; SPRITES.reisu_od={ref:760,poses:q,idle:"cready",blend:1,sqK:.4}; })();
