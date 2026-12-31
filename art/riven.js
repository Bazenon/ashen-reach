/* Riven: his stance plus the 27 drawn action poses */
(function(){
 const p={
  ready:{"w":930,"h":969,"pivot":[353,931],"scale":1.1541,"facing":1,"an":{"head":[420,116],"mouth":[420,161],"chest":[404,363],"fist":[436,537],"sword":[897,760]},"src":"art/riven/riven2_ready.webp"},
  base:{"w":619,"h":1131,"pivot":[235,1127],"scale":1,"facing":1,"an":{"fist":[545,215],"chest":[230,330],"head":[225,150],"mouth":[225,195],"sword":[505,690]},"src":"art/riven/riven_base_2k.webp"},
  windup:{"w":746,"h":975,"pivot":[388,937],"scale":1.1541,"facing":1,"an":{"head":[434,233],"mouth":[434,278],"chest":[418,480],"fist":[609,313],"sword":[52,43]},"src":"art/riven/riven2_windup.webp"},
  run:{"w":922,"h":855,"pivot":[449,836],"scale":1.1541,"facing":1,"an":{"head":[831,76],"mouth":[831,121],"chest":[656,338],"fist":[417,386],"sword":[4,720]},"src":"art/riven/riven2_run.webp"},
  cleave:{"w":965,"h":895,"pivot":[369,876],"scale":1.1541,"facing":1,"an":{"head":[411,118],"mouth":[411,163],"chest":[363,388],"fist":[554,452],"sword":[965,706]},"src":"art/riven/riven2_cleave.webp"},
  follow:{"w":937,"h":943,"pivot":[362,909],"scale":1.1541,"facing":1,"an":{"head":[499,107],"mouth":[499,152],"chest":[467,361],"fist":[689,266],"sword":[817,918]},"src":"art/riven/riven2_follow.webp"},
  settle:{"w":712,"h":991,"pivot":[378,942],"scale":1.1541,"facing":1,"an":{"head":[360,71],"mouth":[360,116],"chest":[360,342],"fist":[567,199],"sword":[11,48]},"src":"art/riven/riven2_settle.webp"},
  lasso:{"w":589,"h":986,"pivot":[271,941],"scale":1.247,"facing":1,"an":{"head":[299,149],"mouth":[299,194],"chest":[275,403],"fist":[171,85],"sword":[521,308]},"src":"art/riven/riven2_lasso.webp"},
  throw:{"w":930,"h":929,"pivot":[245,884],"scale":1.247,"facing":1,"an":{"head":[279,92],"mouth":[279,137],"chest":[295,330],"fist":[581,132],"sword":[486,187]},"src":"art/riven/riven2_throw.webp"},
  recall:{"w":781,"h":910,"pivot":[366,865],"scale":1.247,"facing":1,"an":{"head":[388,73],"mouth":[388,118],"chest":[372,343],"fist":[308,272],"sword":[603,184]},"src":"art/riven/riven2_recall.webp"},
  recalled:{"w":533,"h":910,"pivot":[245,865],"scale":1.247,"facing":1,"an":{"head":[251,73],"mouth":[251,118],"chest":[251,343],"fist":[123,470],"sword":[465,184]},"src":"art/riven/riven2_recalled.webp"},
  swing:{"w":951,"h":949,"pivot":[424,920],"scale":1.1541,"facing":1,"an":{"head":[472,97],"mouth":[472,142],"chest":[440,320],"fist":[305,344],"sword":[941,479]},"src":"art/riven/riven2_swing.webp"},
  charge2:{"w":964,"h":754,"pivot":[633,728],"scale":1.1541,"facing":1,"an":{"head":[681,65],"mouth":[681,110],"chest":[633,264],"fist":[442,360],"sword":[13,622]},"src":"art/riven/riven2_charge2.webp"},
  lift:{"w":906,"h":952,"pivot":[356,924],"scale":1.247,"facing":1,"an":{"head":[403,131],"mouth":[403,176],"chest":[403,354],"fist":[499,481],"sword":[888,20]},"src":"art/riven/riven2_lift.webp"},
  recover:{"w":833,"h":817,"pivot":[479,756],"scale":1.1541,"facing":1,"an":{"head":[519,90],"mouth":[519,135],"chest":[503,305],"fist":[741,178],"sword":[455,806]},"src":"art/riven/riven2_recover.webp"},
  toss:{"w":845,"h":969,"pivot":[236,928],"scale":1.247,"facing":1,"an":{"head":[259,136],"mouth":[259,181],"chest":[211,390],"fist":[498,136],"sword":[831,677]},"src":"art/riven/riven2_toss.webp"},
  pull:{"w":944,"h":891,"pivot":[480,851],"scale":1.247,"facing":1,"an":{"head":[407,75],"mouth":[407,120],"chest":[407,329],"fist":[661,305],"sword":[152,91]},"src":"art/riven/riven2_pull.webp"},
  plant:{"w":745,"h":964,"pivot":[331,927],"scale":1.247,"facing":1,"an":{"head":[376,127],"mouth":[376,172],"chest":[351,337],"fist":[581,197],"sword":[581,902]},"src":"art/riven/riven2_plant.webp"},
  shield:{"w":733,"h":977,"pivot":[351,942],"scale":1.247,"facing":1,"an":{"head":[467,215],"mouth":[467,260],"chest":[387,375],"fist":[587,190],"sword":[687,950]},"src":"art/riven/riven2_shield.webp"},
  charge:{"w":913,"h":958,"pivot":[556,929],"scale":1.1541,"facing":1,"an":{"head":[627,96],"mouth":[627,141],"chest":[596,303],"fist":[516,470],"sword":[23,748]},"src":"art/riven/riven2_charge.webp"},
  release:{"w":910,"h":964,"pivot":[361,936],"scale":1.247,"facing":1,"an":{"head":[393,184],"mouth":[393,229],"chest":[385,390],"fist":[528,478],"sword":[894,9]},"src":"art/riven/riven2_release.webp"},
  after:{"w":950,"h":850,"pivot":[411,823],"scale":1.1541,"facing":1,"an":{"head":[530,69],"mouth":[530,114],"chest":[483,292],"fist":[236,482],"sword":[936,737]},"src":"art/riven/riven2_after.webp"},
  leap:{"w":828,"h":1124,"pivot":[420,1124],"scale":1,"facing":1,"an":{"head":[504,290],"mouth":[516,356],"chest":[492,488],"fist":[642,458],"sword":[612,488]},"src":"art/riven/riven_leap.webp"},
  slam:{"w":842,"h":827,"pivot":[378,727],"scale":1.3592,"facing":1,"an":{"head":[523,163],"mouth":[523,208],"chest":[488,343],"fist":[678,153],"sword":[668,768]},"src":"art/riven/riven2_slam.webp"},
  land:{"w":836,"h":958,"pivot":[420,834],"scale":1,"facing":1,"an":{"head":[439,164],"mouth":[451,230],"chest":[427,362],"fist":[577,332],"sword":[547,362]},"src":"art/riven/riven_land.webp"},
  hurt:{"w":881,"h":1144,"pivot":[477,1140],"scale":1,"facing":1,"an":{"head":[328,140],"mouth":[340,206],"chest":[316,338],"fist":[466,308],"sword":[436,338]},"src":"art/riven/riven_hurt.webp"},
  wounded:{"w":875,"h":889,"pivot":[432,830],"scale":0.9976,"facing":1,"an":{"head":[562,217],"mouth":[562,262],"chest":[492,397],"fist":[772,177],"sword":[762,857]},"src":"art/riven/riven2_wounded.webp"},
  victory:{"w":833,"h":1170,"pivot":[314,1166],"scale":1,"facing":1,"an":{"head":[307,140],"mouth":[319,206],"chest":[295,338],"fist":[445,308],"sword":[415,338]},"src":"art/riven/riven_victory.webp"},
  unbroken:{"w":848,"h":1131,"pivot":[368,1126],"scale":1,"facing":1,"an":{"head":[418,172],"mouth":[430,238],"chest":[406,370],"fist":[556,340],"sword":[741,464]},"src":"art/riven/riven_unbroken.webp"},
  vleap:{"w":825,"h":1487,"pivot":[447,1539],"scale":1,"facing":1,"an":{"head":[611,490],"mouth":[603,539],"chest":[545,670],"fist":[545,440],"sword":[78,63],"guard":[490,245],"btip":[40,38]},"src":"art/riven/riven_vleap.webp"},
  vcleave:{"w":1034,"h":1016,"pivot":[454,1016],"scale":1,"facing":1,"an":{"head":[577,153],"mouth":[594,214],"chest":[532,315],"fist":[543,604],"sword":[1002,987]},"src":"art/riven/riven_vcleave.webp"}
 };
 const al={"smear": "cleave", "strike": "cleave", "smearU": "cleave", "upper": "cleave", "smearP": "cleave", "guard": "shield", "cast": "plant", "jump": "leap", "flinch": "hurt", "kneelR": "wounded"};
 for(const k in al) p[k]=p[al[k]];
 SPRITES.riven={ref:957,poses:p,idle:"ready",lowIdle:"wounded",blend:1,sqK:.3};
})();
