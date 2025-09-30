// Hypnagogic Esquina - Dean Blunt meets Clube da Esquina (Fixed)
// Lo-fi art-pop with Brazilian harmonic sophistication
// Copy/paste into https://strudel.cc

setcpm(72) // Slow, contemplative tempo

// Custom degradation function for lo-fi aesthetic
Pattern.prototype.degrade = function() {
  return this
    .sometimes(x => x.gain(rand.range(0.8, 1)))
    .late(rand.range(0, 0.015)) // Loose timing
}

// Tape saturation simulation
Pattern.prototype.tape = function() {
  return this
    .lpf(rand.range(10000, 12000)) // Rolled-off highs
    .crush(rand.range(11, 12)) // Subtle bit crushing
    .gain(0.85) // Prevent clipping
}

// Vinyl/tape noise layer (constant presence)
const noiseFloor = s("shaker*64")
  .gain(0.025)
  .hpf(200)
  .lpf(8000)
  .room(0.3)
  .pan(sine.range(-0.2, 0.2).slow(32))

// Asymmetrical drum pattern - intentionally loose
const sparseDrums = stack(
  s("bd ~ ~ ~ ~ bd ~ ~ ~ ~ ~ ~").gain(0.6).lpf(150).degrade(),
  s("~ ~ ~ ~ sn ~ ~ ~ ~ ~ ~ ~ ~ sn ~").gain(0.4).hpf(800).room(0.5).degrade(),
  s("~ ~ hh ~ ~ ~ hh ~ ~ ~ ~ ~").gain(0.15).hpf(6000).every(7, rev).degrade()
).tape()

// Clube da Esquina harmony progression - simplified notation
const harmony = chord("<Em Am Dm G C F B Em>")
  .voicing()
  .layer(
    x => x.s("gm_electric_piano_2").gain(0.35).lpf(2000),
    x => x.s("sawtooth").gain(0.15).lpf(400).detune(20)
  )
  .room(0.7)
  .tape()
  .slow(4)

// Minimal bass - just roots, often missing
const sparseBass = note("<e1 ~ ~ a1 ~ d1 ~ g1 ~ c1 ~ ~ f1 ~ b1 ~ e1 ~>")
  .s("sine")
  .gain(0.5)
  .lpf(80)
  .sometimes(x => x.gain(0)) // Randomly drop out
  .slow(2)

// Field recording simulation - background texture
const fieldRecording = stack(
  s("shaker*32").gain(0.015).hpf(12000).pan(rand.range(-1, 1)),
  note("c1").s("sine").gain(0.05).lpf(40).slow(16)
)

// Melodic fragments - sparse, detuned, nostalgic
const melody1 = note("~ e4 ~ ~ g4 ~ ~ ~ ~ d4 ~ ~ ~ ~ ~ ~")
  .s("triangle")
  .gain(0.4)
  .lpf(1800)
  .detune(rand.range(-30, 30))
  .room(0.8)
  .delay(0.3)
  .delaytime(0.375)
  .delayfeedback(0.4)
  .tape()

const melody2 = note("~ ~ ~ b4 ~ ~ a4 ~ ~ ~ g4 ~ e4 ~ ~ ~")
  .s("gm_music_box")
  .gain(0.35)
  .lpf(2500)
  .detune(-15)
  .room(0.9)
  .tape()

// Pitched vocal sample simulation
const vocalGhost = note("<e3 ~ g3 ~ ~ a3 ~ ~ ~ d3 ~ ~>")
  .s("gm_choir_aahs")
  .gain(0.2)
  .lpf(1000)
  .attack(0.5)
  .release(2)
  .room(0.95)
  .detune(rand.range(-40, -20))
  .pan(sine.range(-0.3, 0.3).slow(8))
  .tape()

// Guitar-like texture with heavy chorus
const guitarTexture = note("<[e2,b2] ~ [a2,e3] ~ ~ [d2,a2] ~ [g2,d3] ~>")
  .s("gm_overdriven_guitar")
  .gain(0.25)
  .lpf(3000)
  .room(0.6)
  .vibrato(4)
  .clip(0.5)
  .tape()
  .slow(2)

// Casio/toy keyboard accent
const toyKeys = note("~ ~ ~ e5 ~ ~ g5 ~ ~ ~ ~ d5 ~ ~ ~ ~")
  .s("gm_celesta")
  .gain(0.3)
  .lpf(4000)
  .room(0.7)
  .sometimes(x => x.add(-12))
  .tape()
  .mask("<~ ~ 1 ~ ~ 1 ~ ~ ~ 1 ~ ~ ~ ~ ~ 1>")

// Main arrangement - asymmetrical structure
const song = arrange(
  [6, stack(noiseFloor, fieldRecording, harmony.gain(0.2))],
  [10, stack(noiseFloor, fieldRecording, harmony, sparseBass, vocalGhost)],
  [7, stack(noiseFloor, fieldRecording, harmony, sparseBass, sparseDrums.gain(0.5), melody1)],
  [12, stack(noiseFloor, fieldRecording, harmony, sparseBass, sparseDrums, melody1, guitarTexture)],
  [3, stack(noiseFloor, fieldRecording.gain(0.5), vocalGhost.gain(0.15))],
  [9, stack(noiseFloor, fieldRecording, harmony, melody2, toyKeys, vocalGhost)],
  [11, stack(noiseFloor, fieldRecording, harmony, sparseBass, sparseDrums, melody1.every(4, rev), guitarTexture)],
  [8, stack(noiseFloor, fieldRecording, harmony.gain(0.3), sparseBass.gain(0.3), melody2, vocalGhost)],
  [10, stack(
    noiseFloor, 
    fieldRecording, 
    harmony, 
    sparseBass, 
    sparseDrums.gain(0.4), 
    melody1.gain(0.3), 
    melody2.gain(0.25),
    guitarTexture.gain(0.2),
    toyKeys,
    vocalGhost
  )],
  [6, stack(noiseFloor, fieldRecording, harmony.gain(0.15).room(0.95), vocalGhost.gain(0.1))],
  [4, stack(noiseFloor.gain(0.02), fieldRecording.gain(0.3))]
)

song