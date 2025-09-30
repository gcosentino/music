// Cloud Rap Baile - Trap meets Brazilian Funk
// Ethereal cloud rap production with tamborzão foundation
// Copy/paste into https://strudel.cc

setcpm(65) // Slowed down cloud rap tempo (half speed)

// Production effects
Pattern.prototype.sidechain = function() {
  return this.gain(sine.range(0.7, 1).fast(8)) // Pumping effect
}

Pattern.prototype.cloudy = function() {
  return this
    .room(0.6)
    .delay(0.2)
    .delaytime(0.125)
    .delayfeedback(0.3)
    .lpf(rand.range(2000, 4000))
}

// CONSTANT ELEMENTS (throughout entire song for cohesion)

// Atmospheric pad - always present, varies in intensity
const atmospherePad = note("e2")
  .s("sawtooth")
  .gain(sine.range(0.15, 0.25).slow(16))
  .lpf(sine.range(200, 600).slow(12))
  .room(0.9)
  .attack(2)
  .release(4)

// Sub bass drone - constant low frequency presence
const subDrone = note("e1")
  .s("sine")
  .gain(0.3)
  .lpf(60)
  .sidechain()

// Vinyl simulation - texture throughout
const vinylTexture = s("shaker*32")
  .gain(rand.range(0.015, 0.025))
  .hpf(8000)
  .pan(rand.range(-0.3, 0.3))

// INTRO ELEMENTS

const introSweep = note("e4")
  .s("sawtooth")
  .gain(sine.range(0, 0.3).slow(4))
  .lpf(sine.range(100, 3000).slow(4))
  .room(0.95)

// TAMBORZÃO PATTERNS (Brazilian Funk foundation)

const tamborzaoKick = s("bd ~ bd bd ~ bd ~ bd")
  .gain(1.0)
  .lpf(120)
  .shape(0.3)

const tamborzaoSnare = s("~ ~ ~ sn ~ ~ ~ sn")
  .gain(0.8)
  .hpf(200)
  .room(0.2)

const tamborzaoHats = s("hh*8")  // Reduced from *16 to *8
  .gain(0.15)  // Reduced gain
  .hpf(10000)
  .pan(sine.range(-0.2, 0.2).slow(8))  // Slower panning

const atabaque = s("cp ~ cp cp ~ cp ~ ~")
  .gain(0.4)
  .hpf(800)
  .room(0.3)
  .speed(0.9)

// CLOUD RAP ELEMENTS

// Trap hi-hats with occasional rolls (much calmer)
const trapHats = s("hh*4")  // Reduced from *8 to *4
  .gain(0.2)  // Reduced gain
  .hpf(8000)
  .rarely(x => x.fast(1.5))  // Less frequent and slower rolls
  .pan(rand.range(-0.3, 0.3))

// 808 bass following tamborzão pattern
const bass808 = note("<e1 ~ e1 e1 ~ g1 ~ a1>")
  .s("sawtooth")
  .gain(0.9)
  .lpf(150)
  .shape(0.5)
  .attack(0.01)
  .release(0.5)
  .sidechain()

// Cloud rap melody - autotuned style
const cloudMelody = note("e4 ~ g4 ~ ~ b4 ~ a4 ~ g4 ~ e4 ~ d4 ~ ~")
  .s("square")
  .gain(0.4)
  .lpf(2500)
  .vibrato(6)
  .room(0.7)
  .delay(0.3)
  .delaytime(0.1875)
  .delayfeedback(0.4)

// Pitched vocal chops
const vocalChops = note("<e3 ~ ~ g3 ~ a3 ~ ~ b3 ~ ~ g3 ~ e3 ~ ~>")
  .s("gm_voice_oohs")
  .gain(0.35)
  .lpf(1500)
  .room(0.8)
  .sometimes(x => x.add(12))
  .rarely(x => x.add(-12))
  .chop(4)

// BRAZILIAN ELEMENTS

// Cavaquinho simulation (more prominent)
const cavaquinho = note("<[e3,g3,b3] ~ [d3,f#3,a3] ~ [c3,e3,g3] ~ [b2,d3,f#3] ~>")
  .s("gm_acoustic_guitar_nylon")
  .gain(0.5)  // Increased gain
  .clip(0.5)  // Increased clip for more presence
  .hpf(300)  // Lower HPF to keep more body
  .lpf(5000)  // Add LPF to control brightness
  .room(0.2)  // Add slight room
  .struct("~ 1 1 1 ~ 1 ~ 1")

// Cuíca simulation (pitch bend effect)
const cuica = note("g3")
  .s("sawtooth")
  .gain(0.25)
  .lpf(sine.range(500, 2000).fast(3))
  .attack(0.001)
  .release(0.1)
  .struct("~ ~ ~ 1 ~ ~ 1 ~")
  .sometimes(x => x.add(rand.range(-5, 5)))

// MELODIC VARIATIONS

// Synth lead for chorus
const synthLead = note("e5 ~ d5 c5 ~ b4 ~ a4 ~ b4 ~ c5 ~ d5 ~ e5")
  .s("sawtooth")
  .gain(0.45)
  .lpf(3000)
  .attack(0.01)
  .release(0.3)
  .room(0.5)
  .cloudy()

// Arp pattern
const arpPattern = note("e3 g3 b3 e4 d4 b3 g3 d3")
  .fast(2)
  .s("triangle")
  .gain(0.25)
  .lpf(4000)
  .delay(0.4)
  .delaytime(0.125)
  .delayfeedback(0.5)

// SONG SECTIONS

// Intro - Atmospheric build
const intro = stack(
  atmospherePad,
  subDrone.gain(0.2),
  vinylTexture,
  introSweep,
  trapHats.gain(0.15)
)

// Verse 1 - Tamborzão enters
const verse1 = stack(
  atmospherePad,
  subDrone,
  vinylTexture,
  tamborzaoKick.gain(0.7),
  tamborzaoSnare.gain(0.6),
  tamborzaoHats,
  bass808.gain(0.6),
  cloudMelody,
  vocalChops.gain(0.25)
)

// Pre-Chorus - Building energy
const preChorus = stack(
  atmospherePad.gain(0.3),
  subDrone,
  vinylTexture,
  tamborzaoKick,
  tamborzaoSnare,
  tamborzaoHats,
  trapHats,
  bass808,
  atabaque,
  vocalChops,
  arpPattern
)

// Pre-Chorus 2 - Different build variation
const preChorus2 = stack(
  atmospherePad.gain(0.35),
  subDrone.gain(0.35),
  vinylTexture,
  tamborzaoKick.gain(0.9),
  tamborzaoSnare.gain(0.8),
  trapHats.gain(0.25).fast(1.2),  // Reduced speed and gain
  bass808.gain(0.85),
  atabaque.gain(0.5),
  vocalChops.gain(0.35),
  arpPattern.every(2, rev),
  note("e5 ~ ~ g5 ~ ~ b5 ~").s("sine").gain(0.3).lpf(4000).room(0.8)
)

// Chorus - Full energy with Brazilian elements
const chorus = stack(
  atmospherePad,
  subDrone,
  vinylTexture,
  tamborzaoKick,
  tamborzaoSnare,
  tamborzaoHats,
  trapHats,
  bass808,
  atabaque,
  cavaquinho,
  synthLead,
  vocalChops.gain(0.4),
  cuica
)

// Chorus 2 - Variation with more intensity
const chorus2 = stack(
  atmospherePad.gain(0.3),
  subDrone.gain(0.35),
  vinylTexture,
  tamborzaoKick.gain(1.05),
  tamborzaoSnare.gain(0.85),
  tamborzaoHats.gain(0.3),
  trapHats.gain(0.35).sometimes(x => x.fast(2)),
  bass808.gain(0.95),
  atabaque.gain(0.5),
  cavaquinho.gain(0.35),
  synthLead.every(4, x => x.add(12)),
  vocalChops.gain(0.45),
  cuica.gain(0.35),
  arpPattern.gain(0.25)
)

// Chorus 3 - Final chorus with all elements
const chorus3 = stack(
  atmospherePad.gain(0.35),
  subDrone.gain(0.4),
  vinylTexture,
  tamborzaoKick.gain(1.1).shape(0.4),
  tamborzaoSnare.gain(0.9),
  tamborzaoHats.gain(0.35),
  trapHats.gain(0.25).fast(1.2),  // Reduced speed and gain
  bass808.gain(1.0).shape(0.5),
  atabaque.gain(0.55),
  cavaquinho.gain(0.4),
  synthLead.gain(0.5),
  cloudMelody.gain(0.35),
  vocalChops.gain(0.5),
  cuica.gain(0.4),
  arpPattern.gain(0.3),
  note("e5 g5 b5 e6").fast(4).s("triangle").gain(0.2).lpf(5000).room(0.7)
)

// Verse 2 - Variation with more trap influence
const verse2 = stack(
  atmospherePad,
  subDrone,
  vinylTexture,
  tamborzaoKick.gain(0.8),
  tamborzaoSnare.gain(0.7),
  trapHats.gain(0.35),
  bass808.gain(0.7),
  cloudMelody.every(4, rev),
  vocalChops.gain(0.3),
  cavaquinho.gain(0.2)
)

// Bridge - Breakdown with Brazilian focus
const bridge = stack(
  atmospherePad.gain(0.4),
  subDrone.gain(0.4),
  vinylTexture,
  tamborzaoKick.gain(0.5).struct("1 ~ ~ ~ ~ ~ ~ ~"),
  atabaque.gain(0.5),
  cavaquinho.gain(0.4),
  cuica.gain(0.3),
  vocalChops.gain(0.2),
  note("e2 ~ g2 ~ a2 ~ b2 ~").s("sine").gain(0.4).lpf(300)
)

// Bridge 2 - More atmospheric variation (with minimal hats)
const bridge2 = stack(
  atmospherePad.gain(0.5).lpf(400),
  subDrone.gain(0.3),
  vinylTexture,
  s("bd ~ ~ ~ ~ ~ ~ ~").gain(0.4).lpf(100),
  s("hh ~ ~ hh ~ ~ ~ ~").gain(0.1).hpf(8000),  // Very sparse hats
  cavaquinho.gain(0.6).every(4, rev),  // Increased cavaquinho
  cuica.gain(0.4),
  vocalChops.gain(0.25).room(0.9),
  note("e3 g3 b3 e4").s("triangle").gain(0.3).lpf(2000).delay(0.5).delaytime(0.375).delayfeedback(0.6),
  s("shaker*32").gain(0.2).hpf(10000).pan(sine.range(-1, 1).slow(4))
)

// Drop - Maximum energy
const drop = stack(
  atmospherePad.gain(0.35),
  subDrone.gain(0.4),
  vinylTexture,
  tamborzaoKick.gain(1.1).shape(0.4),
  tamborzaoSnare.gain(0.9),
  tamborzaoHats.gain(0.3),
  trapHats.gain(0.25).fast(1.2),  // Reduced speed and gain
  bass808.gain(1.0).shape(0.6),
  atabaque.gain(0.5),
  cavaquinho.gain(0.35),
  synthLead.gain(0.5),
  vocalChops.gain(0.45),
  cuica.gain(0.35),
  arpPattern.gain(0.3)
)

// Outro - Fade with atmosphere
const outro = stack(
  atmospherePad.gain(0.2).room(0.95),
  subDrone.gain(0.15),
  vinylTexture,
  tamborzaoKick.gain(0.4).struct("1 ~ ~ ~ ~ ~ ~ ~"),
  vocalChops.gain(0.15).room(0.9),
  introSweep.gain(0.1)
)

// FULL SONG STRUCTURE (Now ~8:00 total at 65 BPM)
const fullTrack = arrange(
  [8, intro],          // 0:00-0:30 - Atmospheric intro
  [16, verse1],        // 0:30-1:32 - First verse
  [8, preChorus],      // 1:32-2:02 - Build up
  [16, chorus],        // 2:02-3:04 - First chorus
  [8, bridge],         // 3:04-3:34 - Brazilian breakdown
  [16, verse2],        // 3:34-4:36 - Second verse
  [8, preChorus2],     // 4:36-5:06 - Different build
  [16, chorus2],       // 5:06-6:08 - Second chorus variation
  [8, bridge2],        // 6:08-6:38 - Atmospheric bridge
  [16, drop],          // 6:38-7:40 - Final drop
  [16, chorus3],       // 7:40-8:42 - Ultimate chorus
  [8, outro]           // 8:42-9:12 - Extended fade
)

fullTrack