// Cloud Bedroom Pop - Lo-fi Ethereal Vibes
// Using advanced techniques from the collection
// Copy/paste into https://strudel.cc

setcpm(80)

// Custom humanize function inspired by collection
Pattern.prototype.humanize = function() {
  return this.late(rand.range(0, 0.008))
}

// Lo-fi drums with swing
const lofiBeat = stack(
  s("bd ~ ~ bd ~ ~ bd ~").gain(0.7).lpf(200).humanize(),
  s("~ ~ sn ~").gain(0.5).hpf(1000).room(0.3),
  s("hh*8").gain(0.15).hpf(8000).every(2, x => x.fast(2)).humanize()
)

// Warm jazz chords with variations
const warmChords = chord("<Em9 Gmaj7 Am7 D7sus4>")
  .voicing()
  .layer(
    x => x.s("gm_electric_piano_1").gain(0.4),
    x => x.s("sawtooth").gain(0.2).lpf(600)
  )
  .room(0.5)
  .sometimes(x => x.add("<0 7 0 -7>"))
  .slow(2)

// Melodic fragments - conversational style
const melodyA = note("~ e4 ~ g4 ~ ~ a4 ~").s("triangle").gain(0.45)
const melodyB = note("b4 ~ ~ a4 ~ g4 ~ ~").s("sine").gain(0.4)
const melodyC = note("~ ~ e5 ~ ~ d5 ~ b4").s("triangle").gain(0.35)

const melodies = cat(melodyA, melodyB, melodyA, melodyC)
  .lpf(2200)
  .room(0.6)
  .attack(0.1)
  .release(1.5)
  .delay(0.1)
  .delaytime(0.333)
  .delayfeedback(0.2)

// Walking bass inspired by jazz
const walkingBass = note("<e2 g2 a2 b2 c2 b2 a2 g2>")
  .sometimes(x => x.add("-12"))
  .s("sawtooth")
  .gain(0.6)
  .lpf(150)
  .attack(0.05)
  .release(0.5)

// Vinyl crackle texture
const vinyl = s("shaker*32")
  .gain(0.04)
  .hpf(12000)
  .room(0.2)
  .pan(sine.range(-0.8,0.8).slow(16))

// Guitar-like strumming pattern (simplified from 'clubbed.js')
const strum = note("<[e3,g3,b3] [g3,b3,d4] [a3,c4,e4] [d3,f#3,a3]>")
  .struct("~ u d ~ u d u ~")
  .s("gm_acoustic_guitar_nylon")
  .gain(0.3)
  .clip(0.3)
  .room(0.4)
  .humanize()

// Arrangement with breathing room
const arrangement = arrange(
  [4, stack(vinyl, warmChords.gain(0.2))],           // Quiet intro
  [8, stack(vinyl, warmChords, walkingBass.gain(0.3))], // Add bass
  [16, stack(vinyl, lofiBeat, warmChords, walkingBass, melodies)], // Full verse
  [8, stack(vinyl, warmChords, walkingBass, strum)], // Guitar break
  [16, stack(vinyl, lofiBeat, warmChords, walkingBass, melodies.every(4, rev), strum)], // Verse 2
  [4, stack(vinyl, warmChords.gain(0.3), walkingBass.gain(0.4))], // Breakdown
  [16, stack(vinyl, lofiBeat.gain(0.8), warmChords, walkingBass, melodies, strum)], // Chorus
  [8, stack(vinyl, warmChords.gain(0.15), melodies.gain(0.2))], // Outro
  [4, vinyl.gain(0.02)]                              // Vinyl fade
)

arrangement