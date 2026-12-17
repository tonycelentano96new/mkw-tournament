const characters = [
  // Gruppo 1
  { id: "baby_peach", name: "Baby Peach", img: "assets/baby_peach.png", stats: { MTB: 4, SPDS: 0, SPDR: 0, SPDW: 0, ACC: 7, WGT: 0, HNDS: 6, HNDR: 6, HNDW: 6, COIN: 9 } },
  { id: "baby_daisy", name: "Baby Daisy", img: "assets/baby_daisy.png", stats: { MTB: 4, SPDS: 0, SPDR: 0, SPDW: 0, ACC: 7, WGT: 0, HNDS: 6, HNDR: 6, HNDW: 6, COIN: 9 } },
  { id: "swooper", name: "Swooper", img: "assets/swooper.png", stats: { MTB: 4, SPDS: 0, SPDR: 0, SPDW: 0, ACC: 7, WGT: 0, HNDS: 6, HNDR: 6, HNDW: 6, COIN: 9 } },
  { id: "para_biddybud", name: "Para-Biddybud", img: "assets/para_biddybud.png", stats: { MTB: 4, SPDS: 0, SPDR: 0, SPDW: 0, ACC: 7, WGT: 0, HNDS: 6, HNDR: 6, HNDW: 6, COIN: 9 } },
  // Gruppo 2
  { id: "baby_mario", name: "Baby Mario", img: "assets/baby_mario.png", stats: { MTB: 3, SPDS: 1, SPDR: 0, SPDW: 0, ACC: 6, WGT: 1, HNDS: 7, HNDR: 5, HNDW: 5, COIN: 8 } },
  { id: "goomba", name: "Goomba", img: "assets/goomba.png", stats: { MTB: 3, SPDS: 1, SPDR: 0, SPDW: 0, ACC: 6, WGT: 1, HNDS: 7, HNDR: 5, HNDW: 5, COIN: 8 } },
  { id: "spike", name: "Spike", img: "assets/spike.png", stats: { MTB: 3, SPDS: 1, SPDR: 0, SPDW: 0, ACC: 6, WGT: 1, HNDS: 7, HNDR: 5, HNDW: 5, COIN: 8 } },
  // Gruppo 3
  { id: "baby_luigi", name: "Baby Luigi", img: "assets/baby_luigi.png", stats: { MTB: 3, SPDS: 0, SPDR: 1, SPDW: 0, ACC: 6, WGT: 1, HNDS: 5, HNDR: 7, HNDW: 5, COIN: 8 } },
  { id: "dry_bones", name: "Dry Bones", img: "assets/dry_bones.png", stats: { MTB: 3, SPDS: 0, SPDR: 1, SPDW: 0, ACC: 6, WGT: 1, HNDS: 5, HNDR: 7, HNDW: 5, COIN: 8 } },
  { id: "peepa", name: "Peepa", img: "assets/peepa.png", stats: { MTB: 3, SPDS: 0, SPDR: 1, SPDW: 0, ACC: 6, WGT: 1, HNDS: 5, HNDR: 7, HNDW: 5, COIN: 8 } },
  // Gruppo 4
  { id: "baby_rosalina", name: "Baby Rosalina", img: "assets/baby_rosalina.png", stats: { MTB: 3, SPDS: 0, SPDR: 0, SPDW: 1, ACC: 6, WGT: 1, HNDS: 5, HNDR: 5, HNDW: 7, COIN: 8 } },
  { id: "sidestepper", name: "Sidestepper", img: "assets/sidestepper.png", stats: { MTB: 3, SPDS: 0, SPDR: 0, SPDW: 1, ACC: 6, WGT: 1, HNDS: 5, HNDR: 5, HNDW: 7, COIN: 8 } },
  { id: "fishbone", name: "Fishbone", img: "assets/fishbone.png", stats: { MTB: 3, SPDS: 0, SPDR: 0, SPDW: 1, ACC: 6, WGT: 1, HNDS: 5, HNDR: 5, HNDW: 7, COIN: 8 } },
  // Gruppo 5
  { id: "toadette", name: "Toadette", img: "assets/toadette.png", stats: { MTB: 3, SPDS: 2, SPDR: 1, SPDW: 1, ACC: 5, WGT: 2, HNDS: 6, HNDR: 4, HNDW: 4, COIN: 7 } },
  { id: "nabbit", name: "Nabbit", img: "assets/nabbit.png", stats: { MTB: 3, SPDS: 2, SPDR: 1, SPDW: 1, ACC: 5, WGT: 2, HNDS: 6, HNDR: 4, HNDW: 4, COIN: 7 } },
  // Gruppo 6
  { id: "toad", name: "Toad", img: "assets/toad.png", stats: { MTB: 3, SPDS: 1, SPDR: 2, SPDW: 1, ACC: 5, WGT: 2, HNDS: 4, HNDR: 6, HNDW: 4, COIN: 7 } },
  { id: "shy_guy", name: "Shy Guy", img: "assets/shy_guy.png", stats: { MTB: 3, SPDS: 1, SPDR: 2, SPDW: 1, ACC: 5, WGT: 2, HNDS: 4, HNDR: 6, HNDW: 4, COIN: 7 } },
  { id: "stingby", name: "Stingby", img: "assets/stingby.png", stats: { MTB: 3, SPDS: 1, SPDR: 2, SPDW: 1, ACC: 5, WGT: 2, HNDS: 4, HNDR: 6, HNDW: 4, COIN: 7 } },
  // Gruppo 7
  { id: "koopa_troopa", name: "Koopa Troopa", img: "assets/koopa_troopa.png", stats: { MTB: 3, SPDS: 1, SPDR: 1, SPDW: 2, ACC: 5, WGT: 2, HNDS: 4, HNDR: 4, HNDW: 6, COIN: 7 } },
  { id: "lakitu", name: "Lakitu", img: "assets/lakitu.png", stats: { MTB: 3, SPDS: 1, SPDR: 1, SPDW: 2, ACC: 5, WGT: 2, HNDS: 4, HNDR: 4, HNDW: 6, COIN: 7 } },
  { id: "cheep_cheep", name: "Cheep Cheep", img: "assets/cheep_cheep.png", stats: { MTB: 3, SPDS: 1, SPDR: 1, SPDW: 2, ACC: 5, WGT: 2, HNDS: 4, HNDR: 4, HNDW: 6, COIN: 7 } },
  // Gruppo 8
  { id: "peach", name: "Peach", img: "assets/peach.png", stats: { MTB: 2, SPDS: 3, SPDR: 2, SPDW: 2, ACC: 4, WGT: 3, HNDS: 5, HNDR: 3, HNDW: 3, COIN: 5 } },
  { id: "daisy", name: "Daisy", img: "assets/daisy.png", stats: { MTB: 2, SPDS: 3, SPDR: 2, SPDW: 2, ACC: 4, WGT: 3, HNDS: 5, HNDR: 3, HNDW: 3, COIN: 5 } },
  { id: "coin_coffer", name: "Coin Coffer", img: "assets/coin_coffer.png", stats: { MTB: 2, SPDS: 3, SPDR: 2, SPDW: 2, ACC: 4, WGT: 3, HNDS: 5, HNDR: 3, HNDW: 3, COIN: 5 } },
  // Gruppo 9
  { id: "yoshi", name: "Yoshi", img: "assets/yoshi.png", stats: { MTB: 2, SPDS: 2, SPDR: 3, SPDW: 2, ACC: 4, WGT: 3, HNDS: 3, HNDR: 5, HNDW: 3, COIN: 5 } },
  { id: "monty_mole", name: "Monty Mole", img: "assets/monty_mole.png", stats: { MTB: 2, SPDS: 2, SPDR: 3, SPDW: 2, ACC: 4, WGT: 3, HNDS: 3, HNDR: 5, HNDW: 3, COIN: 5 } },
  // Gruppo 10
  { id: "bowser_jr", name: "Bowser Jr.", img: "assets/bowser_jr.png", stats: { MTB: 2, SPDS: 2, SPDR: 2, SPDW: 3, ACC: 4, WGT: 3, HNDS: 3, HNDR: 3, HNDW: 5, COIN: 5 } },
  { id: "dolphin", name: "Dolphin", img: "assets/dolphin.png", stats: { MTB: 2, SPDS: 2, SPDR: 2, SPDW: 3, ACC: 4, WGT: 3, HNDS: 3, HNDR: 3, HNDW: 5, COIN: 5 } },
  // Gruppo 11
  { id: "mario", name: "Mario", img: "assets/mario.png", stats: { MTB: 1, SPDS: 4, SPDR: 3, SPDW: 3, ACC: 3, WGT: 4, HNDS: 4, HNDR: 2, HNDW: 2, COIN: 4 } },
  { id: "rocky_wrench", name: "Rocky Wrench", img: "assets/rocky_wrench.png", stats: { MTB: 1, SPDS: 4, SPDR: 3, SPDW: 3, ACC: 3, WGT: 4, HNDS: 4, HNDR: 2, HNDW: 2, COIN: 4 } },
  // Gruppo 12
  { id: "luigi", name: "Luigi", img: "assets/luigi.png", stats: { MTB: 1, SPDS: 3, SPDR: 4, SPDW: 3, ACC: 3, WGT: 4, HNDS: 2, HNDR: 4, HNDW: 2, COIN: 4 } },
  { id: "hammer_bro", name: "Hammer Bro", img: "assets/hammer_bro.png", stats: { MTB: 1, SPDS: 3, SPDR: 4, SPDW: 3, ACC: 3, WGT: 4, HNDS: 2, HNDR: 4, HNDW: 2, COIN: 4 } },
  { id: "pokey", name: "Pokey", img: "assets/pokey.png", stats: { MTB: 1, SPDS: 3, SPDR: 4, SPDW: 3, ACC: 3, WGT: 4, HNDS: 2, HNDR: 4, HNDW: 2, COIN: 4 } },
  // Gruppo 13
  { id: "birdo", name: "Birdo", img: "assets/birdo.png", stats: { MTB: 1, SPDS: 3, SPDR: 3, SPDW: 4, ACC: 3, WGT: 4, HNDS: 2, HNDR: 2, HNDW: 4, COIN: 4 } },
  { id: "penguin", name: "Penguin", img: "assets/penguin.png", stats: { MTB: 1, SPDS: 3, SPDR: 3, SPDW: 4, ACC: 3, WGT: 4, HNDS: 2, HNDR: 2, HNDW: 4, COIN: 4 } },
  // Gruppo 14
  { id: "pauline", name: "Pauline", img: "assets/pauline.png", stats: { MTB: 0, SPDS: 5, SPDR: 4, SPDW: 4, ACC: 2, WGT: 5, HNDS: 3, HNDR: 1, HNDW: 1, COIN: 2 } },
  { id: "snowman", name: "Snowman", img: "assets/snowman.png", stats: { MTB: 0, SPDS: 5, SPDR: 4, SPDW: 4, ACC: 2, WGT: 5, HNDS: 3, HNDR: 1, HNDW: 1, COIN: 2 } },
  { id: "piranha_plant", name: "Piranha Plant", img: "assets/piranha_plant.png", stats: { MTB: 0, SPDS: 5, SPDR: 4, SPDW: 4, ACC: 2, WGT: 5, HNDS: 3, HNDR: 1, HNDW: 1, COIN: 2 } },
  // Gruppo 15
  { id: "king_boo", name: "King Boo", img: "assets/king_boo.png", stats: { MTB: 0, SPDS: 4, SPDR: 5, SPDW: 4, ACC: 2, WGT: 5, HNDS: 1, HNDR: 3, HNDW: 1, COIN: 2 } },
  { id: "conkdor", name: "Conkdor", img: "assets/conkdor.png", stats: { MTB: 0, SPDS: 4, SPDR: 5, SPDW: 4, ACC: 2, WGT: 5, HNDS: 1, HNDR: 3, HNDW: 1, COIN: 2 } },
  // Gruppo 16
  { id: "rosalina", name: "Rosalina", img: "assets/rosalina.png", stats: { MTB: 0, SPDS: 4, SPDR: 4, SPDW: 5, ACC: 2, WGT: 5, HNDS: 1, HNDR: 1, HNDW: 3, COIN: 2 } },
  { id: "cataquack", name: "Cataquack", img: "assets/cataquack.png", stats: { MTB: 0, SPDS: 4, SPDR: 4, SPDW: 5, ACC: 2, WGT: 5, HNDS: 1, HNDR: 1, HNDW: 3, COIN: 2 } },
  // Gruppo 17
  { id: "wario", name: "Wario", img: "assets/wario.png", stats: { MTB: 0, SPDS: 6, SPDR: 5, SPDW: 5, ACC: 1, WGT: 6, HNDS: 2, HNDR: 0, HNDW: 0, COIN: 1 } },
  { id: "wiggler", name: "Wiggler", img: "assets/wiggler.png", stats: { MTB: 0, SPDS: 6, SPDR: 5, SPDW: 5, ACC: 1, WGT: 6, HNDS: 2, HNDR: 0, HNDW: 0, COIN: 1 } },
  // Gruppo 18
  { id: "donkey_kong", name: "Donkey Kong", img: "assets/donkey_kong.png", stats: { MTB: 0, SPDS: 5, SPDR: 6, SPDW: 5, ACC: 1, WGT: 6, HNDS: 0, HNDR: 2, HNDW: 0, COIN: 1 } },
  { id: "chargin_chuck", name: "Chargin' Chuck", img: "assets/chargin_chuck.png", stats: { MTB: 0, SPDS: 5, SPDR: 6, SPDW: 5, ACC: 1, WGT: 6, HNDS: 0, HNDR: 2, HNDW: 0, COIN: 1 } },
  { id: "cow", name: "Cow", img: "assets/cow.png", stats: { MTB: 0, SPDS: 5, SPDR: 6, SPDW: 5, ACC: 1, WGT: 6, HNDS: 0, HNDR: 2, HNDW: 0, COIN: 1 } },
  // Gruppo 19
  { id: "waluigi", name: "Waluigi", img: "assets/waluigi.png", stats: { MTB: 0, SPDS: 5, SPDR: 5, SPDW: 6, ACC: 1, WGT: 6, HNDS: 0, HNDR: 0, HNDW: 2, COIN: 1 } },
  { id: "pianta", name: "Pianta", img: "assets/pianta.png", stats: { MTB: 0, SPDS: 5, SPDR: 5, SPDW: 6, ACC: 1, WGT: 6, HNDS: 0, HNDR: 0, HNDW: 2, COIN: 1 } },
  // Bowser
  { id: "bowser", name: "Bowser", img: "assets/bowser.png", stats: { MTB: 0, SPDS: 6, SPDR: 6, SPDW: 6, ACC: 0, WGT: 7, HNDS: 0, HNDR: 0, HNDW: 0, COIN: 0 } }
];

const vehicles = [
  // Gruppo 1
  { id: "standard_bike", name: "Standard Bike", img: "assets/standard_bike.png", stats: { MTB: 9, SPDS: 1, SPDR: 1, SPDW: 1, ACC: 9, WGT: 0, HNDS: 8, HNDR: 8, HNDW: 8, COIN: 6 } },
  { id: "tune_thumper", name: "Tune Thumper", img: "assets/tune_thumper.png", stats: { MTB: 9, SPDS: 1, SPDR: 1, SPDW: 1, ACC: 9, WGT: 0, HNDS: 8, HNDR: 8, HNDW: 8, COIN: 6 } },
  { id: "cute_scoot", name: "Cute Scoot", img: "assets/cute_scoot.png", stats: { MTB: 9, SPDS: 1, SPDR: 1, SPDW: 1, ACC: 9, WGT: 0, HNDS: 8, HNDR: 8, HNDW: 8, COIN: 6 } },
  // Pipe Frame
  { id: "pipe_frame", name: "Pipe Frame", img: "assets/pipe_frame.png", stats: { MTB: 8, SPDS: 2, SPDR: 2, SPDW: 2, ACC: 8, WGT: 1, HNDS: 7, HNDR: 7, HNDW: 7, COIN: 5 } },
  // Loco Moto
  { id: "loco_moto", name: "Loco Moto", img: "assets/loco_moto.png", stats: { MTB: 6, SPDS: 4, SPDR: 4, SPDW: 4, ACC: 6, WGT: 1, HNDS: 7, HNDR: 7, HNDW: 7, COIN: 5 } },
  // Gruppo 4
  { id: "standard_kart", name: "Standard Kart", img: "assets/standard_kart.png", stats: { MTB: 5, SPDS: 5, SPDR: 5, SPDW: 5, ACC: 5, WGT: 2, HNDS: 6, HNDR: 6, HNDW: 6, COIN: 4 } },
  { id: "plushbuggy", name: "Plushbuggy", img: "assets/plushbuggy.png", stats: { MTB: 5, SPDS: 5, SPDR: 5, SPDW: 5, ACC: 5, WGT: 2, HNDS: 6, HNDR: 6, HNDW: 6, COIN: 4 } },
  // Blastronaut III
  { id: "blastronaut_iii", name: "Blastronaut III", img: "assets/blastronaut_iii.png", stats: { MTB: 6, SPDS: 5, SPDR: 5, SPDW: 5, ACC: 6, WGT: 3, HNDS: 4, HNDR: 4, HNDW: 4, COIN: 3 } },
  // W-Twin Chopper
  { id: "w_twin_chopper", name: "W-Twin Chopper", img: "assets/w_twin_chopper.png", stats: { MTB: 3, SPDS: 7, SPDR: 7, SPDW: 7, ACC: 3, WGT: 2, HNDS: 6, HNDR: 6, HNDW: 6, COIN: 4 } },
  // Reel Racer
  { id: "reel_racer", name: "Reel Racer", img: "assets/reel_racer.png", stats: { MTB: 2, SPDS: 8, SPDR: 8, SPDW: 8, ACC: 2, WGT: 3, HNDS: 5, HNDR: 5, HNDW: 5, COIN: 3 } },
  // Junkyard Hog
  { id: "junkyard_hog", name: "Junkyard Hog", img: "assets/junkyard_hog.png", stats: { MTB: 3, SPDS: 8, SPDR: 8, SPDW: 8, ACC: 3, WGT: 4, HNDS: 3, HNDR: 3, HNDW: 3, COIN: 2 } },
  // Dread Sled
  { id: "dread_sled", name: "Dread Sled", img: "assets/dread_sled.png", stats: { MTB: 3, SPDS: 3, SPDR: 9, SPDW: 5, ACC: 3, WGT: 3, HNDS: 4, HNDR: 10, HNDW: 5, COIN: 3 } },
  // Stellar Sled
  { id: "stellar_sled", name: "Stellar Sled", img: "assets/stellar_sled.png", stats: { MTB: 0, SPDS: 6, SPDR: 8, SPDW: 11, ACC: 0, WGT: 5, HNDS: 2, HNDR: 3, HNDW: 9, COIN: 1 } },
  // Gruppo 11
  { id: "mach_rocket", name: "Mach Rocket", img: "assets/mach_rocket.png", stats: { MTB: 7, SPDS: 6, SPDR: 1, SPDW: 1, ACC: 7, WGT: 0, HNDS: 11, HNDR: 7, HNDW: 7, COIN: 6 } },
  { id: "rob_hog", name: "R.O.B. H.O.G.", img: "assets/rob_hog.png", stats: { MTB: 7, SPDS: 6, SPDR: 1, SPDW: 1, ACC: 7, WGT: 0, HNDS: 11, HNDR: 7, HNDW: 7, COIN: 6 } },
  // Baby Blooper
  { id: "baby_blooper", name: "Baby Blooper", img: "assets/baby_blooper.png", stats: { MTB: 6, SPDS: 7, SPDR: 2, SPDW: 2, ACC: 6, WGT: 1, HNDS: 10, HNDR: 6, HNDW: 6, COIN: 5 } },
  // Gruppo 13
  { id: "roadster_royale", name: "Roadster Royale", img: "assets/roadster_royale.png", stats: { MTB: 4, SPDS: 8, SPDR: 4, SPDW: 4, ACC: 4, WGT: 3, HNDS: 9, HNDR: 4, HNDW: 4, COIN: 3 } },
  { id: "b_dasher", name: "B-Dasher", img: "assets/b_dasher.png", stats: { MTB: 4, SPDS: 8, SPDR: 4, SPDW: 4, ACC: 4, WGT: 3, HNDS: 9, HNDR: 4, HNDW: 4, COIN: 3 } },
  { id: "hot_rod", name: "Hot Rod", img: "assets/hot_rod.png", stats: { MTB: 4, SPDS: 8, SPDR: 4, SPDW: 4, ACC: 4, WGT: 3, HNDS: 9, HNDR: 4, HNDW: 4, COIN: 3 } },
  { id: "bumble_v", name: "Bumble V", img: "assets/bumble_v.png", stats: { MTB: 4, SPDS: 8, SPDR: 4, SPDW: 4, ACC: 4, WGT: 3, HNDS: 9, HNDR: 4, HNDW: 4, COIN: 3 } },
  // Gruppo 14
  { id: "billdozer", name: "Billdozer", img: "assets/billdozer.png", stats: { MTB: 2, SPDS: 9, SPDR: 6, SPDW: 6, ACC: 2, WGT: 5, HNDS: 8, HNDR: 2, HNDW: 2, COIN: 1 } },
  { id: "big_horn", name: "Big Horn", img: "assets/big_horn.png", stats: { MTB: 2, SPDS: 9, SPDR: 6, SPDW: 6, ACC: 2, WGT: 5, HNDS: 8, HNDR: 2, HNDW: 2, COIN: 1 } },
  // Rallygator
  { id: "rallygator", name: "Rallygator", img: "assets/rallygator.png", stats: { MTB: 3, SPDS: 9, SPDR: 6, SPDW: 6, ACC: 3, WGT: 6, HNDS: 6, HNDR: 0, HNDW: 0, COIN: 0 } },
  // Gruppo 16
  { id: "rally_bike", name: "Rally Bike", img: "assets/rally_bike.png", stats: { MTB: 8, SPDS: 0, SPDR: 5, SPDW: 0, ACC: 8, WGT: 0, HNDS: 7, HNDR: 11, HNDW: 7, COIN: 6 } },
  { id: "hyper_pipe", name: "Hyper Pipe", img: "assets/hyper_pipe.png", stats: { MTB: 8, SPDS: 0, SPDR: 5, SPDW: 0, ACC: 8, WGT: 0, HNDS: 7, HNDR: 11, HNDW: 7, COIN: 6 } },
  // Biddybuggy
  { id: "biddybuggy", name: "Biddybuggy", img: "assets/biddybuggy.png", stats: { MTB: 7, SPDS: 1, SPDR: 6, SPDW: 1, ACC: 7, WGT: 1, HNDS: 6, HNDR: 10, HNDW: 6, COIN: 5 } },
  // Gruppo 18
  { id: "rally_kart", name: "Rally Kart", img: "assets/rally_kart.png", stats: { MTB: 4, SPDS: 4, SPDR: 8, SPDW: 4, ACC: 4, WGT: 3, HNDS: 4, HNDR: 9, HNDW: 4, COIN: 3 } },
  { id: "zoom_buggy", name: "Zoom Buggy", img: "assets/zoom_buggy.png", stats: { MTB: 4, SPDS: 4, SPDR: 8, SPDW: 4, ACC: 4, WGT: 3, HNDS: 4, HNDR: 9, HNDW: 4, COIN: 3 } },
  // Gruppo 19
  { id: "bowser_bruiser", name: "Bowser Bruiser", img: "assets/bowser_bruiser.png", stats: { MTB: 1, SPDS: 7, SPDR: 10, SPDW: 7, ACC: 1, WGT: 5, HNDS: 2, HNDR: 8, HNDW: 2, COIN: 1 } },
  { id: "lil_dumpy", name: "Li'l Dumpy", img: "assets/lil_dumpy.png", stats: { MTB: 1, SPDS: 7, SPDR: 10, SPDW: 7, ACC: 1, WGT: 5, HNDS: 2, HNDR: 8, HNDW: 2, COIN: 1 } },
  { id: "chargin_truck", name: "Chargin' Truck", img: "assets/chargin_truck.png", stats: { MTB: 1, SPDS: 7, SPDR: 10, SPDW: 7, ACC: 1, WGT: 5, HNDS: 2, HNDR: 8, HNDW: 2, COIN: 1 } },
  { id: "tiny_titan", name: "Tiny Titan", img: "assets/tiny_titan.png", stats: { MTB: 1, SPDS: 7, SPDR: 10, SPDW: 7, ACC: 1, WGT: 5, HNDS: 2, HNDR: 8, HNDW: 2, COIN: 1 } },
  // Gruppo 20
  { id: "dolphin_dasher", name: "Dolphin Dasher", img: "assets/dolphin_dasher.png", stats: { MTB: 8, SPDS: 0, SPDR: 0, SPDW: 5, ACC: 8, WGT: 0, HNDS: 7, HNDR: 7, HNDW: 11, COIN: 6 } },
  { id: "fin_twin", name: "Fin Twin", img: "assets/fin_twin.png", stats: { MTB: 8, SPDS: 0, SPDR: 0, SPDW: 5, ACC: 8, WGT: 0, HNDS: 7, HNDR: 7, HNDW: 11, COIN: 6 } },
  // Gruppo 21
  { id: "cloud_9", name: "Cloud 9", img: "assets/cloud_9.png", stats: { MTB: 4, SPDS: 4, SPDR: 4, SPDW: 8, ACC: 4, WGT: 3, HNDS: 4, HNDR: 4, HNDW: 9, COIN: 3 } },
  { id: "ribbit_revster", name: "Ribbit Revster", img: "assets/ribbit_revster.png", stats: { MTB: 4, SPDS: 4, SPDR: 4, SPDW: 8, ACC: 4, WGT: 3, HNDS: 4, HNDR: 4, HNDW: 9, COIN: 3 } },
  { id: "carpet_flyer", name: "Carpet Flyer", img: "assets/carpet_flyer.png", stats: { MTB: 4, SPDS: 4, SPDR: 4, SPDW: 8, ACC: 4, WGT: 3, HNDS: 4, HNDR: 4, HNDW: 9, COIN: 3 } },
  // Funky Dorrie
  { id: "funky_dorrie", name: "Funky Dorrie", img: "assets/funky_dorrie.png", stats: { MTB: 5, SPDS: 4, SPDR: 4, SPDW: 8, ACC: 5, WGT: 4, HNDS: 2, HNDR: 2, HNDW: 7, COIN: 2 } },
  // Mecha Trike
  { id: "mecha_trike", name: "Mecha Trike", img: "assets/mecha_trike.png", stats: { MTB: 1, SPDS: 7, SPDR: 7, SPDW: 10, ACC: 1, WGT: 5, HNDS: 2, HNDR: 2, HNDW: 8, COIN: 1 } },
  // Lobster Roller
  { id: "lobster_roller", name: "Lobster Roller", img: "assets/lobster_roller.png", stats: { MTB: 2, SPDS: 7, SPDR: 7, SPDW: 10, ACC: 2, WGT: 6, HNDS: 0, HNDR: 0, HNDW: 6, COIN: 0 } }
];