/* Iron Sentry: Warden gunner with a slag cannon. Every pose faces east */
(function(){ const p={
  ready:{"w":1039,"h":986,"pivot":[507,954],"scale":1,"facing":1,"an":{"head":[549,91],"mouth":[549,125],"chest":[544,276],"fist":[1023,529],"sword":[1023,529]},"src":"art/sentry/sentry_ready.webp"},
  run:{"w":1036,"h":942,"pivot":[476,910],"scale":1,"facing":1,"an":{"head":[630,103],"mouth":[630,137],"chest":[625,288],"fist":[1021,460],"sword":[1021,460]},"src":"art/sentry/sentry_run.webp"},
  ramwind:{"w":812,"h":1052,"pivot":[457,1020],"scale":1,"facing":1,"an":{"head":[513,180],"mouth":[513,213],"chest":[508,364],"fist":[21,415],"sword":[21,415]},"src":"art/sentry/sentry_ramwind.webp"},
  ram:{"w":982,"h":988,"pivot":[478,956],"scale":1,"facing":1,"an":{"head":[479,103],"mouth":[479,137],"chest":[473,288],"fist":[964,291],"sword":[964,291]},"src":"art/sentry/sentry_ram.webp"},
  ramrecover:{"w":990,"h":1034,"pivot":[469,1002],"scale":1,"facing":1,"an":{"head":[461,92],"mouth":[461,125],"chest":[455,277],"fist":[974,552],"sword":[974,552]},"src":"art/sentry/sentry_ramrecover.webp"},
  kneel:{"w":1035,"h":930,"pivot":[608,898],"scale":1,"facing":1,"an":{"head":[471,131],"mouth":[471,165],"chest":[465,316],"fist":[1020,177],"sword":[1020,177]},"src":"art/sentry/sentry_kneel.webp"},
  fire:{"w":1100,"h":789,"pivot":[529,757],"scale":1,"facing":1,"an":{"head":[446,101],"mouth":[446,134],"chest":[440,285],"fist":[888,143],"sword":[888,143]},"src":"art/sentry/sentry_fire.webp"},
  recoil:{"w":974,"h":941,"pivot":[605,908],"scale":1,"facing":1,"an":{"head":[413,154],"mouth":[413,188],"chest":[408,339],"fist":[924,182],"sword":[924,182]},"src":"art/sentry/sentry_recoil.webp"},
  shot1:{"w":1059,"h":951,"pivot":[471,919],"scale":1,"facing":1,"an":{"head":[440,97],"mouth":[440,131],"chest":[435,282],"fist":[969,199],"sword":[969,199]},"src":"art/sentry/sentry_shot1.webp"},
  shot2:{"w":1004,"h":971,"pivot":[483,939],"scale":1,"facing":1,"an":{"head":[488,103],"mouth":[488,136],"chest":[483,287],"fist":[988,211],"sword":[988,211]},"src":"art/sentry/sentry_shot2.webp"},
  plant:{"w":938,"h":1043,"pivot":[376,1010],"scale":1,"facing":1,"an":{"head":[492,111],"mouth":[492,144],"chest":[486,295],"fist":[750,233],"sword":[750,233]},"src":"art/sentry/sentry_plant.webp"},
  shield:{"w":877,"h":1031,"pivot":[393,999],"scale":1,"facing":1,"an":{"head":[528,232],"mouth":[528,266],"chest":[522,417],"fist":[711,318],"sword":[711,318]},"src":"art/sentry/sentry_shield.webp"},
  guard:{"w":920,"h":993,"pivot":[475,961],"scale":1,"facing":1,"an":{"head":[576,106],"mouth":[576,140],"chest":[571,291],"fist":[736,178],"sword":[736,178]},"src":"art/sentry/sentry_guard.webp"},
  breach:{"w":1109,"h":915,"pivot":[474,883],"scale":1,"facing":1,"an":{"head":[575,107],"mouth":[575,140],"chest":[569,292],"fist":[923,281],"sword":[923,281]},"src":"art/sentry/sentry_breach.webp"},
  heat2:{"w":623,"h":1015,"pivot":[285,982],"scale":1,"facing":1,"an":{"head":[291,115],"mouth":[291,149],"chest":[285,300],"fist":[608,257],"sword":[608,257]},"src":"art/sentry/sentry_heat2.webp"},
  meltcharge:{"w":859,"h":919,"pivot":[462,887],"scale":1,"facing":1,"an":{"head":[405,93],"mouth":[405,127],"chest":[399,278],"fist":[844,126],"sword":[844,126]},"src":"art/sentry/sentry_meltcharge.webp"},
  meltfire:{"w":1071,"h":917,"pivot":[461,885],"scale":1,"facing":1,"an":{"head":[382,97],"mouth":[382,131],"chest":[376,282],"fist":[773,130],"sword":[773,130]},"src":"art/sentry/sentry_meltfire.webp"},
  vent:{"w":809,"h":1020,"pivot":[417,988],"scale":1,"facing":1,"an":{"head":[542,106],"mouth":[542,140],"chest":[537,291],"fist":[793,802],"sword":[793,802]},"src":"art/sentry/sentry_vent.webp"},
  jumpback:{"w":1010,"h":1011,"pivot":[337,978],"scale":1,"facing":1,"an":{"head":[461,96],"mouth":[461,129],"chest":[456,281],"fist":[995,382],"sword":[995,382]},"src":"art/sentry/sentry_jumpback.webp"},
  hurt:{"w":1044,"h":1019,"pivot":[558,987],"scale":1,"facing":1,"an":{"head":[365,71],"mouth":[365,105],"chest":[359,256],"fist":[1028,528],"sword":[1028,528]},"src":"art/sentry/sentry_hurt.webp"},
  wounded:{"w":980,"h":944,"pivot":[487,912],"scale":1,"facing":1,"an":{"head":[577,126],"mouth":[577,160],"chest":[571,311],"fist":[774,236],"sword":[774,236]},"src":"art/sentry/sentry_wounded.webp"},
  victory:{"w":618,"h":1004,"pivot":[259,971],"scale":1,"facing":1,"an":{"head":[288,114],"mouth":[288,148],"chest":[283,299],"fist":[602,254],"sword":[602,254]},"src":"art/sentry/sentry_victory.webp"},
  charge:{"w":986,"h":993,"pivot":[471,961],"scale":1,"facing":1,"an":{"head":[501,101],"mouth":[501,135],"chest":[495,286],"fist":[970,297],"sword":[970,297]},"src":"art/sentry/sentry_charge.webp"}
};
 p.base=p.ready; p.flinch=p.hurt; p.kneelR=p.wounded; p.cast=p.plant; p.windup=p.ramwind;
 window.SPRITES=window.SPRITES||{}; SPRITES.sentry={ref:810,poses:p,idle:"ready",lowIdle:"wounded",blend:1,sqK:.45}; })();
