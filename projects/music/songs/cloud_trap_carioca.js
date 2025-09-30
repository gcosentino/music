// Cloud Trap Carioca - Smooth & Cohesive
// Ambient trap production with funk carioca groove
// Copy/paste into https://strudel.cc

setcpm(65) // Slowed down for proper cloud rap vibe

// Global texture functions
Pattern.prototype.wash = function() {
  return this
    .room(0.7)
    .delay(0.3)
    .delaytime(0.1875)
    .delayfeedback(0.4)
}

Pattern.prototype.pump = function() {
  return this.gain(sine.range(0.8, 1).fast(4))
}

// COHESION LAYER - Always present, never stops
const cohesionLayer = stack(
  // Fundamental drone - constant presence
  note("e1")
    .s("sine")
    .gain(sine.range(0.2, 0.3).slow(32))
    .lpf(50),
  
  // Atmosphere pad - breathing throughout
  note("[e2,b2]")
    .s("sawtooth")
    .gain(sine.range(0.1, 0.2).slow(16))
    .lpf(sine.range(300, 700).slow(20))
    .room(0.9)
    .attack(3)
    .release(5),
  
  // Texture noise - glue element
  s("shaker*64")
    .gain(0.02)
    .hpf(6000)
    .lpf(12000)
    .room(0.4)
    .pan(sine.range(-0.5, 0.5).slow(24))
)

// RHYTHMIC FOUNDATION

// Tamborzão core (Brazilian funk DNA)
const tamborzao = stack(
  s("bd ~ bd bd ~ bd ~ bd").gain(0.9).lpf(130).shape(0.3),
  s("~ ~ ~ sn ~ ~ ~ sn").gain(0.7).hpf(300).room(0.2),
  s("hh*8").gain(0.12).hpf(9000)  // Reduced from *16 to *8, lower gain
).pump()

// Cloud trap drums overlay
const trapDrums = stack(
  s("808bd ~ ~ 808bd ~ ~ ~ ~").gain(0.6).lpf(100).shape(0.5),
  s("808sd ~ ~ ~ ~ ~ 808sd ~").gain(0.5).room(0.4),
  s("808hh*4").gain(0.18).hpf(10000)  // Reduced from *8 to *4, lower gain
    .rarely(x => x.fast(1.5))  // Less frequent, slower rolls
)

// BASS ELEMENTS

// Main 808 bassline
const bass808 = note("<e1 ~ e1 e1 ~ g1 ~ a1 ~ e1 ~ d1 ~ c1 ~ b0>")
  .s("sawtooth")
  .gain(0.8)
  .lpf(200)
  .shape(0.4)
  .attack(0.01)
  .release(0.4)
  .pump()

// Sub reinforcement
const subBass = note("<e1 ~ ~ ~ g1 ~ ~ ~ a1 ~ ~ ~ e1 ~ ~ ~>")
  .s("sine")
  .gain(0.5)
  .lpf(80)

// MELODIC ELEMENTS

// Cloud rap lead melody
const leadMelody = note("e4 ~ g4 ~ ~ b4 ~ a4 ~ ~ g4 ~ e4 ~ d4 ~")
  .s("square")
  .gain(0.4)
  .lpf(2500)
  .vibrato(5)
  .wash()

// Brazilian melodic accent
const brazilMelody = note("~ ~ e5 ~ g5 ~ ~ d5 ~ ~ c5 ~ b4 ~ ~ ~")
  .s("gm_music_box")
  .gain(0.35)
  .lpf(3500)
  .room(0.6)
  .pan(0.3)

// Vocal texture
const vocalLayer = note("<e3 ~ g3 ~ ~ a3 ~ b3 ~ ~ g3 ~ e3 ~ ~ d3>")
  .s("gm_choir_aahs")
  .gain(0.3)
  .lpf(1200)
  .room(0.85)
  .attack(0.5)
  .release(2)
  .detune(rand.range(-20, -10))
  .chop(8)

// HARMONIC ELEMENTS

// Chord progression
const chords = chord("<Em G Am C D Em B Em>")
  .voicing()
  .s("gm_electric_piano_2")
  .gain(0.35)
  .lpf(1800)
  .room(0.5)
  .wash()
  .slow(4)

// Pluck pattern
const plucks = note("e3 g3 b3 e4 ~ b3 g3 ~")
  .s("gm_pizzicato_strings")
  .gain(0.3)
  .room(0.4)
  .pan(sine.range(-0.3, 0.3).slow(8))
  .fast(2)

// BRAZILIAN FLAVOR

// Cavaquinho pattern (boosted for clarity)
const cavaquinho = note("<[e3,g3] ~ [d3,f#3] ~ [c3,e3] ~ [b2,d3] ~>")
  .s("gm_acoustic_guitar_nylon")
  .gain(0.45)  // Nearly doubled gain
  .clip(0.6)  // Increased clip
  .hpf(300)  // Lower HPF to keep more warmth
  .lpf(4000)  // Control brightness
  .room(0.15)  // Slight room for presence
  .pan(0.2)  // Pan slightly right to separate from mix
  .struct("~ 1 1 ~ 1 ~ 1 ~")

// Percussion extras
const brazilPerc = stack(
  s("cp ~ cp cp ~ cp ~ ~").gain(0.3).hpf(1000).room(0.3),
  s("shaker*8").gain(0.15).hpf(11000).pan(-0.4),
  s("rim ~ ~ rim ~ rim rim ~").gain(0.25).hpf(2000).pan(0.4)
)

// TRANSITION EFFECTS

// Riser for builds
const riser = note("e2")
  .s("sawtooth")
  .gain(sine.range(0, 0.4).slow(8))
  .lpf(sine.range(100, 5000).slow(8))
  .room(0.9)

// Impact for drops
const impact = stack(
  s("808bd").gain(1.2).lpf(80).shape(0.7),
  note("e1").s("sine").gain(1.0).lpf(60).release(2)
)

// SONG SECTIONS WITH SMOOTH TRANSITIONS

const intro = stack(
  cohesionLayer,
  chords.gain(0.2),
  plucks.gain(0.2),
  vocalLayer.gain(0.15)
)

const buildUp = stack(
  cohesionLayer,
  tamborzao.gain(0.5),
  bass808.gain(0.4),
  chords,
  plucks,
  vocalLayer.gain(0.2),
  riser
)

const verse = stack(
  cohesionLayer,
  tamborzao.gain(0.7),
  trapDrums.gain(0.5),
  bass808,
  subBass.gain(0.3),
  leadMelody,
  chords,
  plucks,
  vocalLayer
)

const preChorus = stack(
  cohesionLayer,
  tamborzao.gain(0.8),
  trapDrums.gain(0.6),
  bass808,
  subBass.gain(0.4),
  leadMelody,
  brazilMelody,
  chords,
  cavaquinho,
  vocalLayer,
  brazilPerc.gain(0.5),
  riser
)

// Pre-Chorus Variation 2 - More intense build
const preChorus2 = stack(
  cohesionLayer.gain(1.1),
  tamborzao.gain(0.85),
  trapDrums.gain(0.5).rarely(x => x.fast(1.2)),  // Calmer trap drums
  bass808.gain(0.9),
  subBass.gain(0.45),
  leadMelody.every(2, rev),
  brazilMelody.gain(0.4),
  chords.gain(0.4),
  cavaquinho.gain(0.35),
  vocalLayer.gain(0.35),
  brazilPerc.gain(0.6),
  plucks.gain(0.4).fast(2),
  riser.gain(0.4)
)

// Pre-Chorus Variation 3 - Minimal build
const preChorus3 = stack(
  cohesionLayer.gain(1.15),
  tamborzao.gain(0.5).struct("1 ~ 1 ~ ~ 1 ~ ~"),
  bass808.gain(0.7),
  subBass.gain(0.5),
  chords.gain(0.3).lpf(1000),
  vocalLayer.gain(0.4).room(0.9),
  s("shaker*32").gain(0.15).hpf(12000),
  note("e4").s("sine").gain(sine.range(0, 0.5).slow(4)).lpf(sine.range(500, 3000).slow(4))
)

const chorus = stack(
  cohesionLayer.gain(1.1),
  tamborzao,
  trapDrums.gain(0.7),
  bass808.gain(0.9),
  subBass,
  leadMelody.gain(0.45),
  brazilMelody.gain(0.4),
  chords.gain(0.4),
  plucks.gain(0.35),
  cavaquinho.gain(0.3),
  vocalLayer.gain(0.35),
  brazilPerc
)

// Chorus Variation 2 - Different melodic focus
const chorus2 = stack(
  cohesionLayer.gain(1.15),
  tamborzao.gain(1.05),
  trapDrums.gain(0.75),
  bass808.gain(0.95),
  subBass.gain(0.55),
  leadMelody.gain(0.35).every(4, x => x.add(12)),
  brazilMelody.gain(0.45).every(2, rev),
  chords.gain(0.45),
  plucks.gain(0.4).fast(1.5),
  cavaquinho.gain(0.35),
  vocalLayer.gain(0.4),
  brazilPerc.gain(0.65),
  note("e5 ~ d5 ~ c5 ~ b4 ~").s("square").gain(0.3).lpf(3000).wash()
)

// Chorus Variation 3 - Maximum energy
const chorus3 = stack(
  cohesionLayer.gain(1.2),
  tamborzao.gain(1.1).shape(0.4),
  trapDrums.gain(0.6).rarely(x => x.fast(1.3)),  // Reduced intensity
  bass808.gain(1.0).shape(0.5),
  subBass.gain(0.6),
  leadMelody.gain(0.5),
  brazilMelody.gain(0.5),
  chords.gain(0.5),
  plucks.gain(0.45).fast(2),
  cavaquinho.gain(0.4),
  vocalLayer.gain(0.45),
  brazilPerc.gain(0.7),
  note("e4 g4 b4 e5").fast(4).s("triangle").gain(0.25).lpf(4000).wash(),
  s("808hh*8").gain(0.12).hpf(12000).pan(sine.range(-0.5, 0.5).slow(4))  // Much calmer hats
)

const breakdown = stack(
  cohesionLayer.gain(1.2),
  tamborzao.gain(0.4).struct("1 ~ ~ ~ ~ ~ ~ ~"),
  subBass.gain(0.5),
  chords.gain(0.3).lpf(800),
  cavaquinho.gain(0.35),
  vocalLayer.gain(0.25),
  brazilPerc.gain(0.6)
)

// Breakdown Variation 2 - Ambient focus (no aggressive hats)
const breakdown2 = stack(
  cohesionLayer.gain(1.3),
  s("bd ~ ~ ~ ~ ~ ~ ~").gain(0.3).lpf(80),
  s("hh ~ ~ ~ ~ hh ~ ~").gain(0.08).hpf(10000),  // Super minimal hats
  subBass.gain(0.4),
  chords.gain(0.25).lpf(600).room(0.9),
  vocalLayer.gain(0.3).room(0.95),
  note("e3 g3 b3 e4").s("sine").gain(0.2).lpf(1500).delay(0.5).delaytime(0.5).delayfeedback(0.7),
  s("shaker*32").gain(0.08).hpf(14000)  // Reduced shaker intensity
)

// Bridge - New section for variety
const bridge = stack(
  cohesionLayer.gain(1.1),
  tamborzao.gain(0.5).every(4, x => x.struct("1 1 ~ ~ ~ ~ ~ ~")),
  bass808.gain(0.6),
  cavaquinho.gain(0.4).every(2, rev),
  vocalLayer.gain(0.35).chop(16),
  brazilPerc.gain(0.7),
  note("[e2,e3]").s("sawtooth").gain(0.3).lpf(sine.range(200, 1000).slow(8)).room(0.8)
)

const drop = stack(
  cohesionLayer.gain(1.2),
  impact,
  tamborzao.gain(1.1),
  trapDrums.gain(0.8),
  bass808.gain(1.0).shape(0.5),
  subBass.gain(0.6),
  leadMelody.gain(0.5),
  brazilMelody.gain(0.45),
  chords.gain(0.45),
  plucks.gain(0.4),
  cavaquinho.gain(0.35),
  vocalLayer.gain(0.4),
  brazilPerc.gain(0.7)
)

const outro = stack(
  cohesionLayer.gain(0.8),
  tamborzao.gain(0.3).struct("1 ~ ~ ~ ~ ~ ~ ~"),
  subBass.gain(0.2),
  chords.gain(0.2).room(0.9),
  vocalLayer.gain(0.1).room(0.95)
)

// COMPLETE TRACK STRUCTURE (Now ~8:30 at 65 BPM)
const cloudTrapCarioca = arrange(
  [8, intro],           // 0:00-0:30
  [8, buildUp],         // 0:30-1:00
  [16, verse],          // 1:00-2:02
  [8, preChorus],       // 2:02-2:32
  [16, chorus],         // 2:32-3:34
  [8, breakdown],       // 3:34-4:04
  [16, verse],          // 4:04-5:06
  [8, preChorus2],      // 5:06-5:36
  [16, chorus2],        // 5:36-6:38
  [8, bridge],          // 6:38-7:08
  [8, breakdown2],      // 7:08-7:38
  [8, preChorus3],      // 7:38-8:08
  [16, drop],           // 8:08-9:10
  [16, chorus3],        // 9:10-10:12
  [8, outro]            // 10:12-10:42
)

cloudTrapCarioca