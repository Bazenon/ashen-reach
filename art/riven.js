/* Riven: his stance plus the 27 drawn action poses */
(function(){
 const p={ base:{"w":619,"h":1131,"pivot":[235,1127],"scale":1,"facing":1,"an":{"fist":[545,215],"chest":[230,330],"head":[225,150],"mouth":[225,195],"sword":[505,690]},"src":"art/riven/riven_base_2k.webp"},
  windup:{"w":846,"h":1142,"pivot":[292,1138],"scale":1,"facing":1,"an":{"head":[288,377],"mouth":[300,443],"chest":[276,575],"fist":[426,545],"sword":[396,575]},"src":"art/riven/riven_windup.webp"},
  run:{"w":1079,"h":797,"pivot":[410,791],"scale":1,"facing":1,"an":{"head":[882,148],"mouth":[894,214],"chest":[870,346],"fist":[1020,316],"sword":[990,346]},"src":"art/riven/riven_run.webp"},
  cleave:{"w":1115,"h":813,"pivot":[380,809],"scale":1,"facing":1,"an":{"head":[553,155],"mouth":[565,221],"chest":[541,353],"fist":[691,323],"sword":[661,353]},"src":"art/riven/riven_cleave.webp"},
  follow:{"w":787,"h":1070,"pivot":[315,1044],"scale":1,"facing":1,"an":{"head":[428,139],"mouth":[440,205],"chest":[416,337],"fist":[566,307],"sword":[536,337]},"src":"art/riven/riven_follow.webp"},
  settle:{"w":854,"h":1130,"pivot":[466,1127],"scale":1,"facing":1,"an":{"head":[494,158],"mouth":[506,224],"chest":[482,356],"fist":[632,326],"sword":[602,356]},"src":"art/riven/riven_settle.webp"},
  lasso:{"w":817,"h":1160,"pivot":[387,1155],"scale":1,"facing":1,"an":{"head":[465,339],"mouth":[477,405],"chest":[453,537],"fist":[310,197],"sword":[573,537]},"src":"art/riven/riven_lasso.webp"},
  throw:{"w":1181,"h":840,"pivot":[511,834],"scale":1,"facing":1,"an":{"head":[520,113],"mouth":[532,179],"chest":[508,311],"fist":[840,150],"sword":[628,311]},"src":"art/riven/riven_throw.webp"},
  recall:{"w":1153,"h":842,"pivot":[618,837],"scale":1,"facing":1,"an":{"head":[430,125],"mouth":[442,191],"chest":[418,323],"fist":[584,325],"sword":[206,385]},"src":"art/riven/riven_recall.webp"},
  recalled:{"w":929,"h":842,"pivot":[618,837],"scale":1,"facing":1,"an":{"head":[430,125],"mouth":[442,191],"chest":[418,323],"fist":[584,325],"sword":[206,385]},"src":"art/riven/riven_recalled.webp"},
  swing:{"w":1062,"h":853,"pivot":[564,851],"scale":1,"facing":1,"an":{"head":[595,140],"mouth":[607,206],"chest":[583,338],"fist":[845,253],"sword":[227,451]},"src":"art/riven/riven_swing.webp"},
  charge2:{"w":1057,"h":862,"pivot":[571,862],"scale":1,"facing":1,"an":{"head":[674,121],"mouth":[686,187],"chest":[662,319],"fist":[603,494],"sword":[273,326]},"src":"art/riven/riven_charge2.webp"},
  lift:{"w":1013,"h":869,"pivot":[524,869],"scale":1,"facing":1,"an":{"head":[593,140],"mouth":[605,206],"chest":[581,338],"fist":[845,253],"sword":[287,571]},"src":"art/riven/riven_lift.webp"},
  recover:{"w":1092,"h":866,"pivot":[559,865],"scale":1,"facing":1,"an":{"head":[629,121],"mouth":[641,187],"chest":[617,319],"fist":[558,494],"sword":[1038,794]},"src":"art/riven/riven_recover.webp"},
  toss:{"w":1013,"h":854,"pivot":[564,853],"scale":1,"facing":1,"an":{"head":[588,129],"mouth":[600,195],"chest":[576,327],"fist":[888,374],"sword":[558,380]},"src":"art/riven/riven_toss.webp"},
  pull:{"w":1166,"h":841,"pivot":[630,836],"scale":1,"facing":1,"an":{"head":[429,130],"mouth":[441,196],"chest":[417,328],"fist":[708,261],"sword":[537,328]},"src":"art/riven/riven_pull.webp"},
  plant:{"w":843,"h":1047,"pivot":[348,1035],"scale":1,"facing":1,"an":{"head":[495,151],"mouth":[507,217],"chest":[483,349],"fist":[633,319],"sword":[695,617]},"src":"art/riven/riven_plant.webp"},
  shield:{"w":860,"h":958,"pivot":[366,948],"scale":1,"facing":1,"an":{"head":[460,171],"mouth":[472,237],"chest":[448,369],"fist":[598,339],"sword":[691,496]},"src":"art/riven/riven_shield.webp"},
  charge:{"w":875,"h":1003,"pivot":[392,999],"scale":1,"facing":1,"an":{"head":[647,136],"mouth":[659,202],"chest":[635,334],"fist":[785,304],"sword":[107,340]},"src":"art/riven/riven_charge.webp"},
  release:{"w":1122,"h":807,"pivot":[395,803],"scale":1,"facing":1,"an":{"head":[437,150],"mouth":[449,216],"chest":[425,348],"fist":[575,318],"sword":[900,252]},"src":"art/riven/riven_release.webp"},
  after:{"w":884,"h":995,"pivot":[458,992],"scale":1,"facing":1,"an":{"head":[386,80],"mouth":[398,146],"chest":[374,278],"fist":[524,248],"sword":[494,278]},"src":"art/riven/riven_after.webp"},
  leap:{"w":828,"h":1124,"pivot":[420,1124],"scale":1,"facing":1,"an":{"head":[504,290],"mouth":[516,356],"chest":[492,488],"fist":[642,458],"sword":[612,488]},"src":"art/riven/riven_leap.webp"},
  slam:{"w":770,"h":1108,"pivot":[390,1108],"scale":1,"facing":1,"an":{"head":[488,318],"mouth":[500,384],"chest":[476,516],"fist":[626,486],"sword":[596,516]},"src":"art/riven/riven_slam.webp"},
  land:{"w":836,"h":958,"pivot":[420,834],"scale":1,"facing":1,"an":{"head":[439,164],"mouth":[451,230],"chest":[427,362],"fist":[577,332],"sword":[547,362]},"src":"art/riven/riven_land.webp"},
  hurt:{"w":881,"h":1144,"pivot":[477,1140],"scale":1,"facing":1,"an":{"head":[328,140],"mouth":[340,206],"chest":[316,338],"fist":[466,308],"sword":[436,338]},"src":"art/riven/riven_hurt.webp"},
  wounded:{"w":736,"h":925,"pivot":[336,888],"scale":1,"facing":1,"an":{"head":[440,126],"mouth":[452,192],"chest":[428,324],"fist":[578,294],"sword":[548,324]},"src":"art/riven/riven_wounded.webp"},
  victory:{"w":833,"h":1170,"pivot":[314,1166],"scale":1,"facing":1,"an":{"head":[307,140],"mouth":[319,206],"chest":[295,338],"fist":[445,308],"sword":[415,338]},"src":"art/riven/riven_victory.webp"},
  unbroken:{"w":848,"h":1131,"pivot":[368,1126],"scale":1,"facing":1,"an":{"head":[418,172],"mouth":[430,238],"chest":[406,370],"fist":[556,340],"sword":[741,464]},"src":"art/riven/riven_unbroken.webp"},
  vleap:{"w":825,"h":1487,"pivot":[447,1539],"scale":1,"facing":1,"an":{"head":[611,490],"mouth":[603,539],"chest":[545,670],"fist":[545,440],"sword":[78,63],"guard":[490,245],"btip":[40,38]},"src":"art/riven/riven_vleap.webp"},
  vcleave:{"w":1034,"h":1016,"pivot":[454,1016],"scale":1,"facing":1,"an":{"head":[577,153],"mouth":[594,214],"chest":[532,315],"fist":[543,604],"sword":[1002,987]},"src":"art/riven/riven_vcleave.webp"}
 };
 const al={"smear": "cleave", "strike": "cleave", "smearU": "cleave", "upper": "cleave", "smearP": "cleave", "guard": "shield", "cast": "plant", "jump": "leap", "flinch": "hurt", "kneelR": "wounded"};
 for(const k in al) p[k]=p[al[k]];
 SPRITES.riven={ref:957,poses:p,lowIdle:"wounded",blend:1};
})();
