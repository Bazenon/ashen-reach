/* Blue: standing, wind-up, slash, command, dash, divide, ready-stance and jump-back drawings (Chainbound minion, red sword "Brother") */
(function(){ const p={ base:{"w": 487, "h": 950, "pivot": [272, 945], "scale": 1, "facing": 1, "an": {"head": [257, 109], "mouth": [252, 141], "chest": [250, 259], "fist": [322, 544], "sword": [187, 714]}, "src": "art/blue/blue_base.webp"},
  windup:{"w": 536, "h": 935, "pivot": [281, 933], "scale": 1, "facing": 1, "an": {"head": [256, 225], "mouth": [256, 280], "chest": [246, 385], "fist": [101, 335], "sword": [511, 10]}, "src": "art/blue/blue_windup.webp"},
  slash:{"w": 956, "h": 887, "pivot": [325, 887], "scale": 1, "facing": 1, "an": {"head": [386, 190], "mouth": [386, 242], "chest": [369, 346], "fist": [578, 311], "sword": [934, 216]}, "src": "art/blue/blue_slash.webp"},
  command:{"w": 536, "h": 833, "pivot": [262, 833], "scale": 1, "facing": 1, "an": {"head": [262, 47], "mouth": [270, 104], "chest": [262, 207], "fist": [502, 122], "sword": [532, 229]}, "src": "art/blue/blue_command.webp"},
  dash:{"w": 532, "h": 681, "pivot": [263, 681], "scale": 1, "facing": 1, "an": {"head": [418, 55], "mouth": [413, 100], "chest": [383, 220], "fist": [148, 215], "sword": [530, 375]}, "src": "art/blue/blue_dash.webp"},
  divide:{"w": 544, "h": 643, "pivot": [250, 643], "scale": 1, "facing": 1, "an": {"head": [350, 59], "mouth": [347, 97], "chest": [330, 219], "fist": [285, 369], "sword": [540, 619]}, "src": "art/blue/blue_divide.webp"},
  ready:{"w": 484, "h": 947, "pivot": [271, 947], "scale": 1, "facing": 1, "an": {"head": [251, 97], "mouth": [248, 137], "chest": [246, 252], "fist": [321, 547], "sword": [6, 935]}, "src": "art/blue/blue_ready.webp"},
  jumpback:{"w": 529, "h": 881, "pivot": [286, 881], "scale": 1, "facing": 1, "an": {"head": [306, 101], "mouth": [306, 141], "chest": [286, 241], "fist": [211, 316], "sword": [514, 8]}, "src": "art/blue/blue_jumpback.webp"} };
SPRITES.blue={ref:845,poses:p,idle:"ready"};   // battle stance; "base" stays the relaxed standing picture for roster, story and pop-ups
})();
