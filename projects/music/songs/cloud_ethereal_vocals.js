// Cloud Ethereal Vocals - Space for Singing
// Inspired by patterns from strudel-songs-collection
// Copy/paste into https://strudel.cc

setcpm(75)

// Soft percussion inspired by 'appealingtovenus.js' minimal approach
const softPerc = stack(
  s("~ ~ ~ rim").gain(0.2).hpf(3000).room(0.4),
  s("shaker*8").gain(0.08).hpf(10000).room(0.6).pan(sine.range(-0.3,0.3).slow(8)),
  s("~ ~ ~ ~ ~ ~ cp ~").gain(0.15).hpf(1000).room(0.5).every(8, rev)
)

// Atmospheric pad with advanced voicing
const dreamPad = chord("<Em9 Am7 Cmaj7 G6>")
  .voicing()
  .layer(
    x => x.s("sawtooth").gain(0.25).lpf(800).attack(1.5).release(4),
    x => x.s("triangle").gain(0.15).lpf(1200).attack(2).release(5).late(0.125)
  )
  .room(0.8)
  .slow(2)

// Sparse melodic elements - lots of space for vocals
const vocalSpace = note("e4 ~ ~ ~ g4 ~ ~ ~ b4 ~ ~ ~ a4 ~ ~ ~")
  .s("sine")
  .gain(0.35)
  .lpf(2000)
  .room(0.7)
  .attack(0.3)
  .release(2)
  .delay(0.2)
  .delaytime(0.375)
  .delayfeedback(0.3)

// Deep sub bass - minimal, just foundation
const subBass = note("<e1 ~ ~ ~ a1 ~ ~ ~ c1 ~ ~ ~ g1 ~ ~ ~>")
  .s("sine")
  .gain(0.5)
  .lpf(80)
  .attack(0.1)
  .release(1.5)

// Texture layer inspired by 'swimandsleep.js' granular approach
const texture = note("e5 g5 b5 e6")
  .fast(16)
  .sometimes(x => x.add(12))
  .rarely(x => x.add(-12))
  .s("triangle")
  .gain(0.03)
  .lpf(4000)
  .room(0.95)
  .pan(rand.range(-1,1))

// Gentle arpeggio inspired by collection patterns
const arp = note("e3 g3 b3 e4 b3 g3")
  .struct("t ~ t ~ ~ t")
  .s("triangle")
  .gain(0.25)
  .lpf(2500)
  .room(0.5)
  .delay(0.15)
  .delaytime(0.25)
  .delayfeedback(0.25)

// Main arrangement with vocal gaps
const song = arrange(
  [4, dreamPad],                                      // Intro - just pad
  [8, stack(dreamPad, subBass, softPerc.gain(0.1))], // Build
  [16, stack(dreamPad, subBass, vocalSpace, softPerc, arp)], // Verse - space for vocals
  [8, stack(dreamPad, subBass, softPerc.gain(0.2), texture)], // Break
  [16, stack(dreamPad, subBass, vocalSpace.every(4, rev), softPerc, arp)], // Verse 2
  [8, stack(dreamPad.gain(0.15), subBass.gain(0.3), texture)], // Breakdown
  [16, stack(dreamPad, subBass, vocalSpace, softPerc, arp, texture)], // Full arrangement
  [8, stack(dreamPad.gain(0.1), subBass.gain(0.2))], // Outro fade
  [4, dreamPad.gain(0.05).room(0.95)]                // Final fade
)

song