// Nuvem da Esquina - Live Coding Version
// Build up the song section by section
// Copy/paste into https://strudel.cc

setcpm(60)

// Start with just atmosphere
$: note("[e2,b2]")
  .s("sawtooth")
  .gain(sine.range(0.15, 0.25).slow(16))
  .lpf(400)
  .attack(3)
  .release(4)
  .room(0.9)
  .slow(2)

// Add texture
$: s("shaker*32")
  .gain(rand.range(0.01, 0.02))
  .hpf(12000)
  .pan(perlin.range(-0.5, 0.5))
  .slow(2)

// Add drums
$: s("bd ~ ~ ~ bd ~ ~ ~")
  .gain(0.7)
  .lpf(150)
  .shape(0.3)
  .slow(2)

// Add hats
$: s("hh*<4 8 6 12>")
  .gain(0.15)
  .hpf(10000)
  .speed("<1 1 2 1>")
  .slow(2)

// Add bass
$: note("e1 ~ ~ b0 ~ ~ g1 ~")
  .s("sine")
  .gain(0.6)
  .lpf(80)
  .attack(0.05)
  .release(0.5)
  .slow(2)

// Add strings
$: note("<[e3,g3,b3] [d3,f#3,a3] [c3,e3,g3] [b2,d3,f#3]>")
  .s("gm_string_ensemble_1")
  .gain(0.35)
  .lpf(2000)
  .room(0.6)
  .attack(0.5)
  .release(2)
  .slow(2)

// Add lead melody
$: note("e5 ~ g5 ~ b5 ~ a5 ~ g5 ~ e5 ~ d5 ~ b4 ~")
  .s("gm_music_box")
  .gain(0.5)
  .lpf(perlin.range(3000, 8000).slow(8))
  .phaser(2)
  .vib(4)
  .vibmod(0.2)
  .echo(4, 1/16, 0.7)
  .slow(2)

// Add vocal harmonies
$: note("<[e4,g4,b4] [g4,b4,d5] [a4,c5,e5] [b4,d5,f#5]>")
  .s("gm_choir_aahs")
  .gain(0.25)
  .vowel("<a e i o>")
  .room(0.9)
  .attack(0.3)
  .release(1.5)
  .slow(2)