// Classic Funk Carioca with 3 Phases (130 BPM)
// Copy/paste into https://strudel.cc

// Phase 1: Intro (builds up gradually)
const intro = stack(
  // Start with just kick
  s("bd ~ ~ ~").gain(0.8).room(0.1),
  // Add hi-hats after 2 cycles
  s("hh*4").gain(0.2).hpf(8000).late(2),
  // Add snare after 4 cycles
  s("~ ~ sn ~").gain(0.6).hpf(300).late(4)
)

// Phase 2: Main groove (full pattern)
const main = stack(
  s("bd ~ bd ~").gain(0.9).room(0.2),
  s("~ sn ~ sn").gain(0.8).hpf(300),
  s("hh*8").gain(0.3).hpf(8000),
  n("c2 ~ c2 g1").s("sawtooth").gain(0.9).lpf(150),
  // Add some variations
  n("~ ~ eb3 ~").s("square").gain(0.5).attack(0.01).decay(0.15).every(4, rev)
)

// Phase 3: Outro (fade out elements)
const outro = stack(
  s("bd ~ ~ ~").gain(0.7).room(0.3),
  s("~ sn").gain(0.5).hpf(300),
  s("hh*4").gain(0.2).hpf(8000),
  n("c2 ~ ~ ~").s("sawtooth").gain(0.6).lpf(120)
)

// Song structure using arrange
const song = arrange(
  [8, intro],   // 8 cycles intro
  [16, main],   // 16 cycles main section
  [8, main.every(2, rev)], // 8 cycles variation
  [16, main],   // 16 cycles main again
  [4, outro]    // 4 cycles outro
).cpm(130)

// Play the complete song
song

// Alternative: Using cat for simpler sequencing
// const simpleSong = cat(
//   intro.slow(8),
//   main.slow(16),
//   outro.slow(4)
// ).cpm(130)