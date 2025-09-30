// Melancholic Esquina - Full Song Structure (Fixed)
// Hypnagogic pop meets MPB - Complete composition
// Copy/paste into https://strudel.cc

setcpm(70)

// Production effects
Pattern.prototype.lofi = function() {
  return this
    .crush(12)
    .lpf(rand.range(8000, 10000))
    .gain(0.9)
}

Pattern.prototype.drift = function() {
  return this
    .detune(sine.range(-15, 15).slow(16))
    .late(rand.range(0, 0.01))
}

// Constant tape hiss
const tapeHiss = s("shaker*128")
  .gain(0.018)
  .hpf(1000)
  .lpf(6000)
  .room(0.2)

// VERSE - Sparse, intimate
const verseDrums = stack(
  s("bd ~ ~ ~ ~ ~ bd ~").gain(0.5).lpf(120),
  s("~ ~ ~ rim").gain(0.3).hpf(2000).room(0.4)
).lofi()

const verseHarmony = chord("<Em Am Dm G>")
  .voicing()
  .s("gm_electric_piano_1")
  .gain(0.35)
  .lpf(1500)
  .room(0.6)
  .drift()
  .slow(4)

const verseBass = note("<e1 ~ a1 ~ d1 ~ g1 ~>")
  .s("sine")
  .gain(0.45)
  .lpf(100)
  .slow(2)

const verseMelody = note("~ e4 ~ g4 ~ ~ a4 ~ ~ g4 ~ e4 ~ d4 ~ ~")
  .s("triangle")
  .gain(0.4)
  .lpf(2000)
  .room(0.8)
  .delay(0.2)
  .delaytime(0.333)
  .delayfeedback(0.3)
  .lofi()

// CHORUS - Fuller but still restrained
const chorusDrums = stack(
  s("bd ~ bd ~").gain(0.6).lpf(150),
  s("~ sn ~ sn").gain(0.45).hpf(1000).room(0.3),
  s("hh*8").gain(0.12).hpf(7000).every(4, x => x.fast(2))
).lofi()

const chorusHarmony = chord("<C D Em Em Am B Em Em>")
  .voicing()
  .layer(
    x => x.s("gm_electric_piano_1").gain(0.4),
    x => x.s("sawtooth").gain(0.2).lpf(600)
  )
  .room(0.7)
  .drift()
  .slow(4)

const chorusBass = note("<c2 c2 d2 d2 e2 e2 e2 b1 a1 a1 b1 b1 e2 e2 e2 e2>")
  .s("sawtooth")
  .gain(0.5)
  .lpf(200)
  .attack(0.01)
  .release(0.3)

const chorusMelody = note("e5 ~ d5 c5 ~ b4 ~ a4 ~ b4 ~ c5 ~ d5 ~ e5")
  .s("gm_music_box")
  .gain(0.45)
  .lpf(3000)
  .room(0.7)
  .drift()

// BRIDGE - Contrasting section
const bridgeTexture = note("[e3,g3,b3]")
  .s("gm_pad_warm")
  .gain(0.3)
  .lpf(sine.range(400, 1200).slow(8))
  .attack(2)
  .release(4)
  .room(0.9)
  .lofi()

const bridgeArp = note("e3 g3 b3 e4 d4 b3 g3 d3")
  .s("gm_celesta")
  .gain(0.35)
  .lpf(4000)
  .room(0.8)
  .delay(0.4)
  .delaytime(0.25)
  .delayfeedback(0.5)
  .fast(2)
  .lofi()

// Vocal simulation
const vocalPresence = note("<e3 ~ ~ g3 ~ a3 ~ ~ ~ d3 ~ ~ b2 ~ ~ ~>")
  .s("gm_voice_oohs")
  .gain(0.25)
  .lpf(1200)
  .attack(0.8)
  .release(3)
  .room(0.95)
  .detune(-25)
  .pan(sine.range(-0.4, 0.4).slow(12))
  .lofi()

// Additional textures
const vinylCrackle = s("shaker*16")
  .gain(rand.range(0.01, 0.03))
  .hpf(8000)
  .pan(rand.range(-0.5, 0.5))

const guitarStrum = note("<[e2,b2,e3] [a2,e3,a3] [d2,a2,d3] [g2,d3,g3]>")
  .s("gm_acoustic_guitar_steel")
  .gain(0.3)
  .struct("~ 1 1 ~ 1 ~")
  .clip(0.4)
  .room(0.5)
  .lofi()
  .slow(2)

// SONG STRUCTURE - Building sections
const intro = stack(
  tapeHiss,
  vinylCrackle,
  verseHarmony.gain(0.2),
  vocalPresence.gain(0.15)
)

const verse1 = stack(
  tapeHiss,
  vinylCrackle,
  verseDrums,
  verseHarmony,
  verseBass,
  verseMelody,
  vocalPresence
)

const chorus1 = stack(
  tapeHiss,
  vinylCrackle,
  chorusDrums,
  chorusHarmony,
  chorusBass,
  chorusMelody,
  vocalPresence.gain(0.3)
)

const verse2 = stack(
  tapeHiss,
  vinylCrackle,
  verseDrums,
  verseHarmony,
  verseBass,
  verseMelody.every(4, rev),
  guitarStrum,
  vocalPresence
)

const bridge = stack(
  tapeHiss,
  vinylCrackle,
  bridgeTexture,
  bridgeArp,
  verseBass.gain(0.3),
  vocalPresence.gain(0.35)
)

const chorus2 = stack(
  tapeHiss,
  vinylCrackle,
  chorusDrums.gain(0.7),
  chorusHarmony,
  chorusBass,
  chorusMelody,
  guitarStrum,
  vocalPresence.gain(0.3)
)

const outro = stack(
  tapeHiss,
  vinylCrackle.gain(0.02),
  verseHarmony.gain(0.15).room(0.95),
  vocalPresence.gain(0.1).room(0.98),
  bridgeTexture.gain(0.1)
)

// Full song arrangement
const fullSong = arrange(
  [4, intro],
  [12, verse1],
  [8, chorus1],
  [12, verse2],
  [8, bridge],
  [12, chorus2],
  [6, outro]
)

fullSong