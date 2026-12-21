'use strict';
/* Manifest zasobów: ścieżki do grafik + metadane klatek.
   tools/build.py zamienia ścieżki na data-URI przy budowaniu jednego pliku HTML. */
const A={
 "far": "assets/level/far.webp",
 "wall": "assets/level/wall.webp",
 "wall2": "assets/level/wall2.webp",
 "wall3": "assets/level/wall3.webp",
 "lodz": {"far": "assets/level/lodz/far.webp", "a1": "assets/level/lodz/a1.webp", "a2": "assets/level/lodz/a2.webp", "a3": "assets/level/lodz/a3.webp", "a4": "assets/level/lodz/a4.webp", "b1": "assets/level/lodz/b1.webp", "b2": "assets/level/lodz/b2.webp", "c1": "assets/level/lodz/c1.webp", "c2": "assets/level/lodz/c2.webp", "ziemia": "assets/level/lodz/ziemia.png"},
 "farma": {"far":"assets/level/farma/far.webp","a1":"assets/level/farma/a1.webp","a2":"assets/level/farma/a2.webp","b1":"assets/level/farma/b1.webp","b2":"assets/level/farma/b2.webp","c1":"assets/level/farma/c1.webp","c2":"assets/level/farma/c2.webp","ziemia":"assets/level/farma/ziemia.png"},
 "tiles": "assets/level/tiles.png",
 "plat": "assets/level/platform.png",
 "propsN": {"butla": "assets/props/nawalon/butla.png", "dystrybutor": "assets/props/nawalon/dystrybutor.png", "ksero": "assets/props/nawalon/ksero.png", "wozek": "assets/props/nawalon/wozek.png", "kroplowka": "assets/props/nawalon/kroplowka.png", "szafka": "assets/props/nawalon/szafka.png", "krzeslo": "assets/props/nawalon/krzeslo.png", "fikus": "assets/props/nawalon/fikus.png", "reanimacja": "assets/props/nawalon/reanimacja.png", "niszczarka": "assets/props/nawalon/niszczarka.png", "znak": "assets/props/nawalon/znak.png", "lozko": "assets/props/nawalon/lozko.png", "serwerownia": "assets/props/nawalon/serwerownia.png", "plat_biurka": "assets/props/nawalon/plat_biurka.png", "plat_nosze": "assets/props/nawalon/plat_nosze.png", "plat_kanal": "assets/props/nawalon/plat_kanal.png", "plat_regal": "assets/props/nawalon/plat_regal.png"},
 "nawalon": {"far": "assets/level/nawalon/far.webp", "a": "assets/level/nawalon/a.webp", "b": "assets/level/nawalon/b.webp", "c": "assets/level/nawalon/c.webp"},
 "propsL": {"toksyk": "assets/props/lodz/toksyk.png", "robot": "assets/props/lodz/robot.png", "automat": "assets/props/lodz/automat.png", "auto": "assets/props/lodz/auto.png", "holo": "assets/props/lodz/holo.png", "smieci": "assets/props/lodz/smieci.png", "hulajnoga": "assets/props/lodz/hulajnoga.png", "serwery": "assets/props/lodz/serwery.png", "wozek": "assets/props/lodz/wozek.png", "strzalka": "assets/props/lodz/strzalka.png", "kosz": "assets/props/lodz/kosz.png", "sciek": "assets/props/lodz/sciek.png", "plat_hover": "assets/props/lodz/plat_hover.png", "plat_rusztowanie": "assets/props/lodz/plat_rusztowanie.png", "plat_skrzynie": "assets/props/lodz/plat_skrzynie.png", "plat_klimy": "assets/props/lodz/plat_klimy.png"},
 "propsF": {"kapusta": "assets/props/farma/kapusta.png", "ul": "assets/props/farma/ul.png", "tv": "assets/props/farma/tv.png", "strach": "assets/props/farma/strach.png", "krasnal": "assets/props/farma/krasnal.png", "labedz": "assets/props/farma/labedz.png", "wanna": "assets/props/farma/wanna.png", "butla": "assets/props/farma/butla.png", "gasior": "assets/props/farma/gasior.png", "buda": "assets/props/farma/buda.png", "rower": "assets/props/farma/rower.png", "wiadro": "assets/props/farma/wiadro.png", "placek1": "assets/props/farma/placek1.png", "placek2": "assets/props/farma/placek2.png", "placek3": "assets/props/farma/placek3.png", "plat_siano": "assets/props/farma/plat_siano.png", "plat_palety": "assets/props/farma/plat_palety.png", "gnojowka": "assets/props/farma/gnojowka.png", "bryzg": "assets/props/farma/bryzg.png", "bryzg2": "assets/props/farma/bryzg2.png", "babel": "assets/props/farma/babel.png", "babel_pek": "assets/props/farma/babel_pek.png", "smrod": "assets/props/farma/smrod.png"},
 "props": {
  "slimebarrel": "assets/props/slimebarrel.png",
  "car": "assets/props/car.png",
  "tires": "assets/props/tires.png",
  "cabinet": "assets/props/cabinet.png",
  "can": "assets/props/can.png",
  "shelf": "assets/props/shelf.png",
  "rubble": "assets/props/rubble.png",
  "pallet": "assets/props/pallet.png",
  "barrel": "assets/props/barrel.png"
 },
 "boss": "assets/boss/brs_static.png",
 "FW": 96,
 "heroes": {
  "b": {
   "meta": {
    "idle": {
     "n": 8,
     "muz": [
      [
       72,
       64
      ],
      [
       72,
       64
      ],
      [
       71,
       64
      ],
      [
       71,
       64
      ],
      [
       71,
       64
      ],
      [
       71,
       64
      ],
      [
       72,
       64
      ],
      [
       72,
       64
      ]
     ],
     "order": [
      6,
      7,
      0,
      1,
      0,
      7
     ]
    },
    "run": {
     "n": 8,
     "muz": [
      [
       71,
       65
      ],
      [
       70,
       65
      ],
      [
       70,
       64
      ],
      [
       70,
       63
      ],
      [
       70,
       65
      ],
      [
       70,
       64
      ],
      [
       70,
       64
      ],
      [
       70,
       65
      ]
     ],
     "order": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ]
    },
    "jump": {
     "n": 8,
     "muz": [
      [
       72,
       64
      ],
      [
       72,
       65
      ],
      [
       70,
       67
      ],
      [
       70,
       64
      ],
      [
       69,
       63
      ],
      [
       70,
       63
      ],
      [
       71,
       63
      ],
      [
       70,
       64
      ]
     ],
     "order": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ]
    },
    "shoot": {
     "n": 4,
     "muz": [
      [
       72,
       64
      ],
      [
       70,
       62
      ],
      [
       68,
       60
      ],
      [
       72,
       64
      ]
     ],
     "order": [
      0,
      1,
      2,
      3
     ]
    },
    "up": {
     "n": 8,
     "muz": [
      [
       71,
       47
      ],
      [
       72,
       46
      ],
      [
       72,
       45
      ],
      [
       72,
       46
      ],
      [
       72,
       47
      ],
      [
       73,
       46
      ],
      [
       72,
       44
      ],
      [
       71,
       45
      ]
     ],
     "order": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ]
    },
    "down": {
     "n": 8,
     "muz": [
      [
       74,
       86
      ],
      [
       74,
       84
      ],
      [
       74,
       82
      ],
      [
       74,
       85
      ],
      [
       74,
       87
      ],
      [
       74,
       84
      ],
      [
       75,
       84
      ],
      [
       75,
       86
      ]
     ],
     "order": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ]
    },
    "hit": {
     "n": 4,
     "muz": [
      [
       70,
       60
      ],
      [
       70,
       60
      ],
      [
       70,
       60
      ],
      [
       70,
       60
      ]
     ],
     "order": [
      0,
      1,
      2,
      3
     ],
     "fw": 96
    },
    "die": {
     "n": 8,
     "muz": [
      [
       70,
       60
      ],
      [
       70,
       60
      ],
      [
       70,
       60
      ],
      [
       70,
       60
      ],
      [
       70,
       60
      ],
      [
       70,
       60
      ],
      [
       70,
       60
      ],
      [
       70,
       60
      ]
     ],
     "order": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ],
     "fw": 128
    },
    "victory": {
     "fw": 63,
     "fh": 85,
     "n": 8,
     "flash": [
      58,
      30,
      4
     ]
    }
   },
   "idle": "assets/heroes/badziejek/idle.png", "climb": "assets/heroes/badziejek/climb.png",
   "run": "assets/heroes/badziejek/run.png",
   "jump": "assets/heroes/badziejek/jump.png",
   "shoot": "assets/heroes/badziejek/shoot.png",
   "up": "assets/heroes/badziejek/up.png",
   "down": "assets/heroes/badziejek/down.png",
   "hit": "assets/heroes/badziejek/hit.png",
   "die": "assets/heroes/badziejek/die.png",
   "victory": "assets/heroes/badziejek/victory.png"
  },
  "m": {
   "meta": {
    "idle": {
     "n": 8,
     "muz": [
      [
       73,
       64
      ],
      [
       73,
       64
      ],
      [
       73,
       64
      ],
      [
       73,
       65
      ],
      [
       73,
       65
      ],
      [
       73,
       65
      ],
      [
       73,
       64
      ],
      [
       73,
       64
      ]
     ],
     "order": [
      0,
      1,
      2,
      3,
      6,
      7,
      6,
      3,
      2,
      1
     ]
    },
    "run": {
     "n": 8,
     "muz": [
      [
       72,
       64
      ],
      [
       72,
       62
      ],
      [
       72,
       61
      ],
      [
       72,
       64
      ],
      [
       72,
       64
      ],
      [
       72,
       62
      ],
      [
       72,
       61
      ],
      [
       72,
       65
      ]
     ],
     "order": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ]
    },
    "jump": {
     "n": 8,
     "muz": [
      [
       72,
       61
      ],
      [
       72,
       57
      ],
      [
       72,
       58
      ],
      [
       71,
       58
      ],
      [
       72,
       59
      ],
      [
       72,
       59
      ],
      [
       72,
       58
      ],
      [
       72,
       62
      ]
     ],
     "order": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ]
    },
    "shoot": {
     "n": 4,
     "muz": [
      [
       73,
       64
      ],
      [
       73,
       64
      ],
      [
       69,
       67
      ],
      [
       69,
       66
      ]
     ],
     "order": [
      0,
      1,
      2,
      3
     ]
    },
    "up": {
     "n": 8,
     "muz": [
      [
       72,
       40
      ],
      [
       73,
       37
      ],
      [
       73,
       37
      ],
      [
       73,
       39
      ],
      [
       72,
       38
      ],
      [
       73,
       35
      ],
      [
       72,
       38
      ],
      [
       72,
       42
      ]
     ],
     "order": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ]
    },
    "down": {
     "n": 8,
     "muz": [
      [
       70,
       82
      ],
      [
       71,
       84
      ],
      [
       70,
       81
      ],
      [
       71,
       83
      ],
      [
       71,
       82
      ],
      [
       70,
       80
      ],
      [
       70,
       82
      ],
      [
       71,
       84
      ]
     ],
     "order": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ]
    },
    "hit": {
     "n": 4,
     "muz": [
      [
       70,
       60
      ],
      [
       70,
       60
      ],
      [
       70,
       60
      ],
      [
       70,
       60
      ]
     ],
     "order": [
      0,
      1,
      2,
      3
     ],
     "fw": 96
    },
    "die": {
     "n": 8,
     "muz": [
      [
       70,
       60
      ],
      [
       70,
       60
      ],
      [
       70,
       60
      ],
      [
       70,
       60
      ],
      [
       70,
       60
      ],
      [
       70,
       60
      ],
      [
       70,
       60
      ],
      [
       70,
       60
      ]
     ],
     "order": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ],
     "fw": 128
    },
    "victory": {
     "fw": 51,
     "fh": 76,
     "n": 4,
     "ox": -20,
     "oy": -75
    }
   },
   "idle": "assets/heroes/marewik/idle.png", "climb": "assets/heroes/marewik/climb.png",
   "run": "assets/heroes/marewik/run.png",
   "jump": "assets/heroes/marewik/jump.png",
   "shoot": "assets/heroes/marewik/shoot.png",
   "up": "assets/heroes/marewik/up.png",
   "down": "assets/heroes/marewik/down.png",
   "hit": "assets/heroes/marewik/hit.png",
   "die": "assets/heroes/marewik/die.png",
   "victory": "assets/heroes/marewik/victory.png"
  },
  "l": {
   "meta": {
    "idle": {
     "n": 8,
     "muz": [
      [
       72,
       64
      ],
      [
       72,
       64
      ],
      [
       72,
       64
      ],
      [
       72,
       64
      ],
      [
       72,
       64
      ],
      [
       72,
       64
      ],
      [
       72,
       64
      ],
      [
       72,
       64
      ]
     ],
     "order": [
      0,
      1,
      2,
      3,
      5,
      6,
      7,
      6,
      5,
      3,
      2,
      1
     ]
    },
    "run": {
     "n": 8,
     "muz": [
      [
       72,
       67
      ],
      [
       72,
       64
      ],
      [
       72,
       61
      ],
      [
       72,
       66
      ],
      [
       72,
       67
      ],
      [
       72,
       63
      ],
      [
       72,
       64
      ],
      [
       72,
       67
      ]
     ],
     "order": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ]
    },
    "jump": {
     "n": 8,
     "muz": [
      [
       73,
       67
      ],
      [
       73,
       68
      ],
      [
       73,
       58
      ],
      [
       72,
       65
      ],
      [
       72,
       62
      ],
      [
       72,
       59
      ],
      [
       73,
       57
      ],
      [
       73,
       64
      ]
     ],
     "order": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ]
    },
    "shoot": {
     "n": 4,
     "muz": [
      [
       72,
       67
      ],
      [
       70,
       71
      ],
      [
       69,
       65
      ],
      [
       70,
       71
      ]
     ],
     "order": [
      0,
      1,
      2,
      3
     ]
    },
    "up": {
     "n": 8,
     "muz": [
      [
       80,
       39
      ],
      [
       81,
       37
      ],
      [
       81,
       35
      ],
      [
       81,
       37
      ],
      [
       81,
       38
      ],
      [
       81,
       35
      ],
      [
       80,
       38
      ],
      [
       81,
       38
      ]
     ],
     "order": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ]
    },
    "down": {
     "n": 8,
     "muz": [
      [
       74,
       88
      ],
      [
       74,
       85
      ],
      [
       73,
       85
      ],
      [
       75,
       82
      ],
      [
       76,
       84
      ],
      [
       75,
       86
      ],
      [
       75,
       84
      ],
      [
       75,
       83
      ]
     ],
     "order": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ]
    },
    "hit": {
     "n": 4,
     "muz": [
      [
       70,
       60
      ],
      [
       70,
       60
      ],
      [
       70,
       60
      ],
      [
       70,
       60
      ]
     ],
     "order": [
      0,
      1,
      2,
      3
     ],
     "fw": 96
    },
    "die": {
     "n": 8,
     "muz": [
      [
       70,
       60
      ],
      [
       70,
       60
      ],
      [
       70,
       60
      ],
      [
       70,
       60
      ],
      [
       70,
       60
      ],
      [
       70,
       60
      ],
      [
       70,
       60
      ],
      [
       70,
       60
      ]
     ],
     "order": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7
     ],
     "fw": 128
    },
    "victory": {
     "fw": 55,
     "fh": 75,
     "n": 4,
     "ox": -25,
     "oy": -74
    }
   },
   "idle": "assets/heroes/lysa/idle.png", "climb": "assets/heroes/lysa/climb.png",
   "run": "assets/heroes/lysa/run.png",
   "jump": "assets/heroes/lysa/jump.png",
   "shoot": "assets/heroes/lysa/shoot.png",
   "up": "assets/heroes/lysa/up.png",
   "down": "assets/heroes/lysa/down.png",
   "hit": "assets/heroes/lysa/hit.png",
   "die": "assets/heroes/lysa/die.png",
   "victory": "assets/heroes/lysa/victory.png"
  }
 },
 "bul2": {"b": ["assets/bullets/badziejek_1.png", "assets/bullets/badziejek_2.png", "assets/bullets/badziejek_3.png"], "m": ["assets/bullets/marewik_1.png", "assets/bullets/marewik_2.png", "assets/bullets/marewik_3.png"], "l": ["assets/bullets/lysa_1.png", "assets/bullets/lysa_2.png", "assets/bullets/lysa_3.png"]},
 "bfx": {"b": {"flash": "assets/bullets/badziejek_flash.png", "hit": "assets/bullets/badziejek_hit.png"}, "m": {"flash": "assets/bullets/marewik_flash.png", "hit": "assets/bullets/marewik_hit.png"}, "l": {"flash": "assets/bullets/lysa_flash.png", "hit": "assets/bullets/lysa_hit.png"}},
 "bul": {
  "b": "assets/bullets/badziejek.png",
  "m": "assets/bullets/marewik.png",
  "l": "assets/bullets/lysa.png"
 },
 "por": {
  "b": "assets/portraits/badziejek.png",
  "m": "assets/portraits/marewik.png",
  "l": "assets/portraits/lysa.png"
 },
 "xb": {"fire": "assets/fx/boom_fire.png", "column": "assets/fx/boom_column.png", "debris": "assets/fx/boom_debris.png", "wreck": "assets/fx/brs_wreck.png"},
 "pu": {
  "dopalka": "assets/pickups/dopalka.png",
  "kamizelka": "assets/pickups/kamizelka.png",
  "folia": "assets/pickups/folia.png",
  "zlotowka": "assets/pickups/zlotowka.png",
  "drugie_sniadanie": "assets/pickups/drugie_sniadanie.png",
  "energetyk": "assets/pickups/energetyk.png",
  "magnes": "assets/pickups/magnes.png",
  "klapki": "assets/pickups/klapki.png",
  "kapsula": "assets/pickups/kapsula.png",
  "kebab": "assets/pickups/kebab.png",
  "pierogi": "assets/pickups/pierogi.png",
  "smalec": "assets/pickups/smalec.png",
  "tuptus": "assets/pickups/tuptus.png",
  "kapsle": "assets/pickups/kapsle.png",
  "petardy": "assets/pickups/petardy.png",
  "kawa": "assets/pickups/kawa.png",
  "nalewka": "assets/pickups/nalewka.png"
 },
 "title": "assets/ui/title_bg.webp",
 "logo": "assets/ui/logo.webp",
 "music": "assets/music/maintheme.mp3",
 "musicLvl": "assets/music/piwnica.mp3",
 "musicBoss": "assets/music/boss.mp3",
 "musicLodz": "assets/music/lodz.mp3",
 "musicNawalon": "assets/music/nawalon.mp3",
 "musicFarma": "assets/music/farma.mp3",
 "musicWin": "assets/music/victory.mp3",
 "musicOver": "assets/music/gameover.mp3",
 "ult": {
  "b1": {
   "img": "assets/ult/badziejek_1.png",
   "ax": 26,
   "h": 72
  },
  "b2": {
   "img": "assets/ult/badziejek_2.png",
   "ax": 24,
   "h": 66
  },
  "m1": {
   "img": "assets/ult/marewik_1.png",
   "ax": 25,
   "h": 75
  },
  "m2": {
   "img": "assets/ult/marewik_2.png",
   "ax": 19,
   "h": 76
  },
  "l1": {
   "img": "assets/ult/lysa_1.png",
   "ax": 44,
   "h": 74
  },
  "gr": {
   "img": "assets/fx/grenade.png"
  },
  "bthrow": {
   "img": "assets/ult/badziejek_throw.png",
   "fw": 96,
   "n": 8
  },
  "arm_front": {
   "img": "assets/boss/arm_front.png"
  },
  "arm_back": {
   "img": "assets/boss/arm_back.png"
  },
  "teabag": {
   "img": "assets/boss/teabag.png"
  }
 },
 "enemies": {
  "szczur_run": {
   "img": "assets/enemies/szczur_run.png",
   "fw": 60,
   "fh": 60,
   "n": 8
  },
  "robol_walk": {
   "img": "assets/enemies/robol_walk.png",
   "fw": 92,
   "fh": 92,
   "n": 8
  },
  "beczka_hop": {
   "img": "assets/enemies/beczka_hop.png",
   "fw": 62,
   "fh": 62,
   "n": 8
  },
  "kanalarz_walk": {
   "img": "assets/enemies/kanalarz_walk.png",
   "fw": 106,
   "fh": 106,
   "n": 8
  },
  "robol_spit": {
   "img": "assets/enemies/robol_spit.png",
   "fw": 92,
   "fh": 92,
   "n": 4
  },
  "kanalarz_shoot": {
   "img": "assets/enemies/kanalarz_shoot.png",
   "fw": 106,
   "fh": 106,
   "n": 4
  }
 },
 "bossA": {
  "walk": {
   "img": "assets/boss/brs_walk.png",
   "n": 8,
   "ox": -11,
   "oy": -24
  },
  "shoot": {
   "img": "assets/boss/brs_shoot.png",
   "n": 4,
   "ox": -11,
   "oy": -24
  },
  "whistle": {
   "img": "assets/boss/brs_whistle.png",
   "n": 6,
   "ox": -11,
   "oy": -24
  },
  "die": {
   "img": "assets/boss/brs_die.png",
   "n": 8,
   "ox": -11,
   "oy": -24
  }
 },
 "tower": {"sp": {"ac": "assets/tower/sp/ac.png", "agent_dodge": "assets/tower/sp/agent_dodge.png", "agent_shoot": "assets/tower/sp/agent_shoot.png", "agent_walk": "assets/tower/sp/agent_walk.png", "blkA": "assets/tower/sp/blkA.png", "blkB": "assets/tower/sp/blkB.png", "blkL": "assets/tower/sp/blkL.png", "blkR": "assets/tower/sp/blkR.png", "boom": "assets/tower/sp/boom.png", "boss": "assets/tower/sp/boss.png", "boxes": "assets/tower/sp/boxes.png", "bricks": "assets/tower/sp/bricks.png", "cabinet": "assets/tower/sp/cabinet.png", "cable": "assets/tower/sp/cable.png", "cables": "assets/tower/sp/cables.png", "cam": "assets/tower/sp/cam.png", "chair": "assets/tower/sp/chair.png", "chim": "assets/tower/sp/chim.png", "dCab": "assets/tower/sp/dCab.png", "dDoor": "assets/tower/sp/dDoor.png", "dPil": "assets/tower/sp/dPil.png", "dPipe": "assets/tower/sp/dPipe.png", "dSink": "assets/tower/sp/dSink.png", "dVent": "assets/tower/sp/dVent.png", "dWin": "assets/tower/sp/dWin.png", "desk": "assets/tower/sp/desk.png", "dish": "assets/tower/sp/dish.png", "drone": "assets/tower/sp/drone.png", "fan0": "assets/tower/sp/fan0.png", "fan1": "assets/tower/sp/fan1.png", "fan2": "assets/tower/sp/fan2.png", "fan3": "assets/tower/sp/fan3.png", "flA": "assets/tower/sp/flA.png", "flB": "assets/tower/sp/flB.png", "grL": "assets/tower/sp/grL.png", "grM": "assets/tower/sp/grM.png", "grR": "assets/tower/sp/grR.png", "grT": "assets/tower/sp/grT.png", "gurney": "assets/tower/sp/gurney.png", "hut": "assets/tower/sp/hut.png", "korpo_run": "assets/tower/sp/korpo_run.png", "korpo_walk": "assets/tower/sp/korpo_walk.png", "ladTop": "assets/tower/sp/ladTop.png", "ladder": "assets/tower/sp/ladder.png", "lamp": "assets/tower/sp/lamp.png", "lift": "assets/tower/sp/lift.png", "palarnia": "assets/tower/sp/palarnia.png", "parL": "assets/tower/sp/parL.png", "parM": "assets/tower/sp/parM.png", "parR": "assets/tower/sp/parR.png", "pipeV": "assets/tower/sp/pipeV.png", "puddle": "assets/tower/sp/puddle.png", "radiator": "assets/tower/sp/radiator.png", "rail": "assets/tower/sp/rail.png", "rblk0": "assets/tower/sp/rblk0.png", "rblk1": "assets/tower/sp/rblk1.png", "rblk2": "assets/tower/sp/rblk2.png", "rblk3": "assets/tower/sp/rblk3.png", "rblk4": "assets/tower/sp/rblk4.png", "rcwL": "assets/tower/sp/rcwL.png", "rcwM": "assets/tower/sp/rcwM.png", "rcwR": "assets/tower/sp/rcwR.png", "rfL": "assets/tower/sp/rfL.png", "rfM": "assets/tower/sp/rfM.png", "rfR": "assets/tower/sp/rfR.png", "scaf": "assets/tower/sp/scaf.png", "shelf": "assets/tower/sp/shelf.png", "sill": "assets/tower/sp/sill.png", "spkD": "assets/tower/sp/spkD.png", "spkU": "assets/tower/sp/spkU.png", "vent": "assets/tower/sp/vent.png", "wlA": "assets/tower/sp/wlA.png", "wlB": "assets/tower/sp/wlB.png", "wlL": "assets/tower/sp/wlL.png", "wlR": "assets/tower/sp/wlR.png", "wlV": "assets/tower/sp/wlV.png", "zap0": "assets/tower/sp/zap0.png", "zap1": "assets/tower/sp/zap1.png", "zap2": "assets/tower/sp/zap2.png", "zapB": "assets/tower/sp/zapB.png", "zlob": "assets/tower/sp/zlob.png", "hippie": "assets/tower/sp/hippie.png", "heavy": "assets/tower/sp/heavy.png", "hr": "assets/tower/sp/hr.png", "crate": "assets/tower/sp/crate.png", "pbul": "assets/tower/sp/pbul.png", "mug": "assets/tower/sp/mug.png", "eorb": "assets/tower/sp/eorb.png", "zwreck": "assets/tower/sp/zwreck.png"}, "bg": {"archiwum": "assets/tower/bg/archiwum.png", "dach": "assets/tower/bg/dach.png", "izolatka": "assets/tower/bg/izolatka.png", "korytarz": "assets/tower/bg/korytarz.png", "openspace": "assets/tower/bg/openspace.png", "szyb": "assets/tower/bg/szyb.png"}, "porZb": "assets/portraits/prezes.png"},
 "belt": {"street": "assets/level/lodz/belt/ulica.png", "alley": "assets/level/lodz/belt/zaulek.png", "tram": "assets/level/lodz/belt/tram.png", "neon": {"barto": "assets/level/lodz/belt/neon_barto.png", "long": "assets/level/lodz/belt/neon_long.png", "longbig": "assets/level/lodz/belt/neon_longbig.png", "arrow": "assets/level/lodz/belt/neon_arrow.png", "vert": "assets/level/lodz/belt/neon_vert.png", "square": "assets/level/lodz/belt/neon_square.png"}, "por": {"lm": "assets/portraits/lady_m.png", "gr": "assets/portraits/ghost.png", "pr": "assets/portraits/profesor.png"}, "sp": {"meta": {"lm_idle": {"n": 8, "w": 53, "h": 74, "ax": 27, "ay": 74}, "lm_shoot": {"n": 8, "w": 62, "h": 74, "ax": 25, "ay": 74}, "lm_kneel": {"n": 8, "w": 58, "h": 74, "ax": 27, "ay": 74}, "lm_hit": {"n": 6, "w": 74, "h": 80, "ax": 43, "ay": 80}, "lm_run": {"n": 8, "w": 52, "h": 78, "ax": 26, "ay": 78}, "lm_flip": {"n": 8, "w": 66, "h": 71, "ax": 32, "ay": 71}, "gr_walk": {"n": 8, "w": 89, "h": 102, "ax": 42, "ay": 102}, "gr_pump": {"n": 8, "w": 97, "h": 101, "ax": 40, "ay": 101}, "gr_slash": {"n": 8, "w": 111, "h": 127, "ax": 48, "ay": 127}, "gr_kick": {"n": 8, "w": 95, "h": 102, "ax": 43, "ay": 102}, "gr_stun": {"n": 8, "w": 91, "h": 103, "ax": 46, "ay": 103}, "gr_down": {"n": 8, "w": 136, "h": 101, "ax": 68, "ay": 101}, "gr_charge": {"n": 8, "w": 97, "h": 99, "ax": 49, "ay": 99}, "gr_idle": {"n": 8, "w": 81, "h": 101, "ax": 40, "ay": 101}, "sw_ride": {"n": 8, "w": 51, "h": 74, "ax": 26, "ay": 74}, "sw_throw": {"n": 7, "w": 84, "h": 81, "ax": 38, "ay": 81}, "sw_crash": {"n": 8, "w": 105, "h": 100, "ax": 52, "ay": 100}, "rb_drive": {"n": 8, "w": 38, "h": 47, "ax": 19, "ay": 47}, "rb_break": {"n": 8, "w": 63, "h": 66, "ax": 31, "ay": 65}, "lm_reload": {"n": 1, "w": 52, "h": 74, "ax": 24, "ay": 74}, "fx_wave": {"n": 6, "w": 60, "h": 58, "ax": 52, "ay": 29}, "fx_fire": {"n": 6, "w": 62, "h": 52, "ax": 31, "ay": 48}, "mob_dres_atk": {"n": 8, "w": 99, "h": 76, "ax": 50, "ay": 76}, "mob_neon_atk": {"n": 8, "w": 60, "h": 72, "ax": 27, "ay": 72}, "mob_butel_atk": {"n": 8, "w": 83, "h": 83, "ax": 41, "ay": 83}, "mob_kark_atk": {"n": 8, "w": 120, "h": 92, "ax": 60, "ay": 91}, "mob_dres_die": {"n": 8, "w": 104, "h": 81, "ax": 51, "ay": 81}, "mob_neon_die": {"n": 8, "w": 95, "h": 72, "ax": 45, "ay": 72}, "mob_butel_die": {"n": 8, "w": 102, "h": 75, "ax": 52, "ay": 75}, "mob_kark_die": {"n": 8, "w": 128, "h": 95, "ax": 64, "ay": 95}, "mob_dres_walk": {"n": 8, "w": 47, "h": 76, "ax": 23, "ay": 76}, "mob_neon_walk": {"n": 8, "w": 50, "h": 74, "ax": 25, "ay": 74}, "mob_butel_walk": {"n": 8, "w": 57, "h": 75, "ax": 28, "ay": 75}, "mob_kark_walk": {"n": 8, "w": 76, "h": 94, "ax": 38, "ay": 94}, "gr_scream": {"n": 1, "w": 87, "h": 90, "ax": 43, "ay": 90}, "prof_idle": {"n": 8, "w": 46, "h": 72, "ax": 23, "ay": 72}, "apteczka": {"n": 1, "w": 35, "h": 30, "ax": 17, "ay": 30}}, "img": {"lm_idle": "assets/boss/lodz/lm_idle.png", "lm_shoot": "assets/boss/lodz/lm_shoot.png", "lm_kneel": "assets/boss/lodz/lm_kneel.png", "lm_hit": "assets/boss/lodz/lm_hit.png", "lm_run": "assets/boss/lodz/lm_run.png", "lm_flip": "assets/boss/lodz/lm_flip.png", "gr_walk": "assets/boss/lodz/gr_walk.png", "gr_pump": "assets/boss/lodz/gr_pump.png", "gr_slash": "assets/boss/lodz/gr_slash.png", "gr_kick": "assets/boss/lodz/gr_kick.png", "gr_stun": "assets/boss/lodz/gr_stun.png", "gr_down": "assets/boss/lodz/gr_down.png", "gr_charge": "assets/boss/lodz/gr_charge.png", "gr_idle": "assets/boss/lodz/gr_idle.png", "sw_ride": "assets/boss/lodz/sw_ride.png", "sw_throw": "assets/boss/lodz/sw_throw.png", "sw_crash": "assets/boss/lodz/sw_crash.png", "rb_drive": "assets/boss/lodz/rb_drive.png", "rb_break": "assets/boss/lodz/rb_break.png", "lm_reload": "assets/boss/lodz/lm_reload.png", "fx_wave": "assets/boss/lodz/fx_wave.png", "fx_fire": "assets/boss/lodz/fx_fire.png", "mob_dres_atk": "assets/boss/lodz/mob_dres_atk.png", "mob_neon_atk": "assets/boss/lodz/mob_neon_atk.png", "mob_butel_atk": "assets/boss/lodz/mob_butel_atk.png", "mob_kark_atk": "assets/boss/lodz/mob_kark_atk.png", "mob_dres_die": "assets/boss/lodz/mob_dres_die.png", "mob_neon_die": "assets/boss/lodz/mob_neon_die.png", "mob_butel_die": "assets/boss/lodz/mob_butel_die.png", "mob_kark_die": "assets/boss/lodz/mob_kark_die.png", "mob_dres_walk": "assets/boss/lodz/mob_dres_walk.png", "mob_neon_walk": "assets/boss/lodz/mob_neon_walk.png", "mob_butel_walk": "assets/boss/lodz/mob_butel_walk.png", "mob_kark_walk": "assets/boss/lodz/mob_kark_walk.png", "gr_scream": "assets/boss/lodz/gr_scream.png", "prof_idle": "assets/boss/lodz/prof_idle.png", "apteczka": "assets/boss/lodz/apteczka.png"}}}
};
