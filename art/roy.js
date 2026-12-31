/* Roy of the Deepwake: greatsword human form (roy) and Talon Form (roy_od). Every pose faces east */
(function(){ const p={
  counter:{"w":978,"h":923,"pivot":[383,863],"scale":1,"facing":1,"an":{"head":[560,208],"mouth":[560,242],"chest":[543,396],"fist":[936,37],"sword":[936,37]},"src":"art/roy/roy_counter.webp"},
  follow:{"w":925,"h":958,"pivot":[527,913],"scale":1,"facing":1,"an":{"head":[544,87],"mouth":[544,121],"chest":[527,274],"fist":[681,274],"sword":[681,274]},"src":"art/roy/roy_follow.webp"},
  guard:{"w":955,"h":941,"pivot":[380,841],"scale":1,"facing":1,"an":{"head":[465,94],"mouth":[465,128],"chest":[448,281],"fist":[926,254],"sword":[926,254]},"src":"art/roy/roy_guard.webp"},
  hurt:{"w":915,"h":944,"pivot":[585,877],"scale":1,"facing":1,"an":{"head":[670,120],"mouth":[670,154],"chest":[653,307],"fist":[141,273],"sword":[141,273]},"src":"art/roy/roy_hurt.webp"},
  ready:{"w":964,"h":942,"pivot":[283,871],"scale":1,"facing":1,"an":{"head":[334,97],"mouth":[334,131],"chest":[317,284],"fist":[949,711],"sword":[949,711]},"src":"art/roy/roy_ready.webp"},
  revert:{"w":487,"h":962,"pivot":[328,896],"scale":1,"facing":1,"an":{"head":[355,94],"mouth":[355,128],"chest":[338,281],"fist":[458,554],"sword":[458,554]},"src":"art/roy/roy_revert.webp"},
  run:{"w":1001,"h":727,"pivot":[633,688],"scale":1,"facing":1,"an":{"head":[810,6],"mouth":[810,40],"chest":[793,193],"fist":[435,228],"sword":[435,228]},"src":"art/roy/roy_run.webp"},
  slash:{"w":971,"h":914,"pivot":[362,878],"scale":1,"facing":1,"an":{"head":[543,165],"mouth":[543,199],"chest":[526,353],"fist":[953,762],"sword":[953,762]},"src":"art/roy/roy_slash.webp"},
  transform:{"w":791,"h":984,"pivot":[492,930],"scale":1,"facing":1,"an":{"head":[468,128],"mouth":[468,162],"chest":[451,315],"fist":[673,145],"sword":[673,145]},"src":"art/roy/roy_transform.webp"},
  ultcall:{"w":897,"h":950,"pivot":[628,901],"scale":1,"facing":1,"an":{"head":[559,246],"mouth":[559,280],"chest":[542,434],"fist":[662,58],"sword":[662,58]},"src":"art/roy/roy_ultcall.webp"},
  ultcrash:{"w":966,"h":940,"pivot":[340,910],"scale":1,"facing":1,"an":{"head":[545,358],"mouth":[545,392],"chest":[528,545],"fist":[921,904],"sword":[921,904]},"src":"art/roy/roy_ultcrash.webp"},
  ultraise:{"w":985,"h":941,"pivot":[296,910],"scale":1,"facing":1,"an":{"head":[552,289],"mouth":[552,323],"chest":[535,477],"fist":[23,323],"sword":[23,323]},"src":"art/roy/roy_ultraise.webp"},
  victory:{"w":648,"h":965,"pivot":[334,907],"scale":1,"facing":1,"an":{"head":[368,150],"mouth":[368,184],"chest":[351,337],"fist":[539,337],"sword":[539,337]},"src":"art/roy/roy_victory.webp"},
  wave:{"w":985,"h":908,"pivot":[356,847],"scale":1,"facing":1,"an":{"head":[425,192],"mouth":[425,226],"chest":[408,380],"fist":[937,482],"sword":[937,482]},"src":"art/roy/roy_wave.webp"},
  windup:{"w":881,"h":957,"pivot":[567,917],"scale":1,"facing":1,"an":{"head":[594,159],"mouth":[594,193],"chest":[577,347],"fist":[731,39],"sword":[731,39]},"src":"art/roy/roy_windup.webp"},
  wounded:{"w":860,"h":943,"pivot":[311,894],"scale":1,"facing":1,"an":{"head":[526,181],"mouth":[526,215],"chest":[509,369],"fist":[646,300],"sword":[646,300]},"src":"art/roy/roy_wounded.webp"}
};
 p.base=p.ready; p.flinch=p.hurt; p.kneelR=p.wounded; p.cast=p.guard; p.shield=p.guard; p.charge=p.ultcall; p.odT1=p.transform;
 const q={
  claw:{"w":954,"h":944,"pivot":[442,888],"scale":1,"facing":1,"an":{"head":[647,209],"mouth":[647,243],"chest":[630,397],"fist":[766,626],"sword":[766,626]},"src":"art/roy/roy_claw.webp"},
  claw2:{"w":927,"h":971,"pivot":[487,910],"scale":1,"facing":1,"an":{"head":[343,300],"mouth":[343,334],"chest":[326,487],"fist":[821,170],"sword":[821,170]},"src":"art/roy/roy_claw2.webp"},
  maelcoil:{"w":962,"h":957,"pivot":[447,885],"scale":1,"facing":1,"an":{"head":[635,189],"mouth":[635,223],"chest":[618,377],"fist":[276,377],"sword":[276,377]},"src":"art/roy/roy_maelcoil.webp"},
  maeldive:{"w":927,"h":891,"pivot":[566,771],"scale":1,"facing":1,"an":{"head":[669,389],"mouth":[669,423],"chest":[652,576],"fist":[891,850],"sword":[891,850]},"src":"art/roy/roy_maeldive.webp"},
  maelmaw:{"w":982,"h":915,"pivot":[491,725],"scale":1,"facing":1,"an":{"head":[628,172],"mouth":[628,206],"chest":[610,360],"fist":[576,735],"sword":[576,735]},"src":"art/roy/roy_maelmaw.webp"},
  pounce:{"w":738,"h":968,"pivot":[346,900],"scale":1,"facing":1,"an":{"head":[568,177],"mouth":[568,211],"chest":[551,365],"fist":[397,40],"sword":[397,40]},"src":"art/roy/roy_pounce.webp"},
  revert:{"w":487,"h":962,"pivot":[328,896],"scale":1,"facing":1,"an":{"head":[355,94],"mouth":[355,128],"chest":[338,281],"fist":[458,554],"sword":[458,554]},"src":"art/roy/roy_revert.webp"},
  surge:{"w":964,"h":937,"pivot":[418,874],"scale":1,"facing":1,"an":{"head":[623,236],"mouth":[623,270],"chest":[605,424],"fist":[793,441],"sword":[793,441]},"src":"art/roy/roy_surge.webp"},
  tail:{"w":983,"h":947,"pivot":[375,897],"scale":1,"facing":1,"an":{"head":[392,157],"mouth":[392,191],"chest":[375,345],"fist":[955,396],"sword":[955,396]},"src":"art/roy/roy_tail.webp"},
  tdash:{"w":984,"h":535,"pivot":[423,506],"scale":1,"facing":1,"an":{"head":[781,65],"mouth":[781,99],"chest":[764,253],"fist":[952,355],"sword":[952,355]},"src":"art/roy/roy_tdash.webp"},
  thurt:{"w":970,"h":954,"pivot":[482,917],"scale":1,"facing":1,"an":{"head":[448,73],"mouth":[448,108],"chest":[431,261],"fist":[721,193],"sword":[721,193]},"src":"art/roy/roy_thurt.webp"},
  tready:{"w":934,"h":955,"pivot":[389,915],"scale":1,"facing":1,"an":{"head":[611,140],"mouth":[611,174],"chest":[594,327],"fist":[867,532],"sword":[867,532]},"src":"art/roy/roy_tready.webp"},
  tvictory:{"w":833,"h":989,"pivot":[367,941],"scale":1,"facing":1,"an":{"head":[418,149],"mouth":[418,183],"chest":[401,336],"fist":[725,353],"sword":[725,353]},"src":"art/roy/roy_tvictory.webp"}
};
 q.base=q.tready; q.run=q.tdash; q.flinch=q.thurt; q.hurt=q.thurt; q.kneelR=q.thurt; q.victory=q.tvictory; q.cast=q.maelcoil; q.charge=q.maelcoil; q.windup=q.pounce; q.slash=q.claw2; q.follow=q.claw2; q.counter=q.claw; q.guard=q.tready; q.shield=q.tready; q.transform=q.maelcoil;
 window.SPRITES=window.SPRITES||{}; SPRITES.roy={ref:760,poses:p,idle:"ready",lowIdle:"wounded",blend:1,sqK:.5}; SPRITES.roy_od={ref:760,poses:q,idle:"tready",blend:1,sqK:.4}; })();
