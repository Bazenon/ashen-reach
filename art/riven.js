/* Riven: one drawn stance for now; every action pose uses it until his action poses are drawn */
(function(){
 const p={ base:{"w":619,"h":1131,"pivot":[235,1127],"scale":1,"facing":1,"an":{"fist":[545,215],"chest":[230,330],"head":[225,150],"mouth":[225,195],"sword":[505,690]},"src":"art/riven/riven_base.webp"} };
 for(const k of ["windup","run","smear","strike","follow","settle","recover","smearU","upper","smearP","guard","cast","charge","throw","jump","flinch","hurt","kneelR","wounded","victory"]) p[k]=p.base;
 SPRITES.riven={ref:957,poses:p};
})();
