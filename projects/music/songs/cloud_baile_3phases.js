// Cloud Baile Funk with 3 Phases - Ethereal Brazilian Funk
// Copy/paste into https://strudel.cc

const cpm = 130

// Phase 1: Atmospheric Intro (cloud vibes building)
const intro = cat(
  // Start with just ambient pad
  stack(
    n("c4 ~ ~ ~").s("sawtooth").gain(0.3).lpf(800).attack(0.5).release(2).room(0.6)
  ),
  // Add subtle percussion
  stack(
    s("hh*4").gain(0.15).hpf(10000).room(0.4),
    n("c4 ~ bb3 ~").s("sawtooth").gain(0.35).lpf(1000).attack(0.3).release(1.5).room(0.5)
  ),
  // Introduce kick and bass
  stack(
    s("bd ~ ~ ~").gain(0.7).lpf(120),
    s("hh*8").gain(0.2).hpf(9000),
    n("c2 ~ ~ ~").s("sawtooth").gain(0.6).lpf(100),
    n("c4 ~ bb3 ~").s("sawtooth").gain(0.4).lpf(1200).attack(0.2).release(1.2).room(0.4)
  )
).slow(2)

// Phase 2: Main Cloud Funk (ethereal groove)
const main = stack(
  // Tamborzão foundation
  s("bd ~ bd ~").gain(0.95).lpf(150),
  s("~ sn ~ sn").gain(0.8).hpf(300),
  s("hh*8").gain(0.3).hpf(8000),
  // Sub bass
  n("c2 ~ c2 g1").s("sawtooth").gain(1.0).lpf(120),
  // Airy pad with movement
  n("c4 ~ bb3 ~").s("sawtooth").gain(0.4).lpf(1200).attack(0.15).release(1.2).room(0.35),
  // Melodic stabs
  n("g3 ~ a3 ~").s("square").gain(0.35).attack(0.01).decay(0.12),
  // Vocal-like synth (space for actual vocals)
  n("<eb4 g4 bb4 c5>").s("triangle").gain(0.25).lpf(2500).room(0.5).slow(4),
  // Ambient texture
  n("c5").s("sawtooth").gain(0.15).lpf(600).attack(1).release(4).room(0.7).slow(8)
)

// Phase 3: Euphoric Drop (cloud nine moment)
const drop = stack(
  // Intensified drums
  s("bd ~ bd ~").gain(1.0).lpf(160),
  s("~ sn ~ sn").gain(0.85).hpf(350),
  s("hh*16").gain(0.35).hpf(9000),
  // Driving bass
  n("c2 ~ c2 [g1,c2]").s("sawtooth").gain(1.0).lpf(130),
  // Soaring pads
  n("[c4,eb4] ~ [bb3,d4] ~").s("sawtooth").gain(0.5).lpf(1500).attack(0.1).release(1.0).room(0.4),
  // Arpeggiated melody
  n("c5 eb5 g5 bb5").fast(2).s("triangle").gain(0.3).lpf(3000).room(0.3),
  // Extra synth layers
  n("~ [g3,bb3,d4] ~ [a3,c4,eb4]").s("square").gain(0.4).attack(0.01).decay(0.15),
  // Ethereal sweep
  n("c6 ~ ~ ~").s("sine").gain(0.2).lpf(4000).room(0.8).every(4, x => x.rev())
)

// Phase 4: Breakdown (breathing space)
const breakdown = cat(
  // Minimal with focus on atmosphere
  stack(
    s("bd ~ ~ ~").gain(0.8).lpf(140).room(0.3),
    s("hh*4").gain(0.2).hpf(8000).room(0.5),
    n("c2 ~ ~ ~").s("sawtooth").gain(0.7).lpf(100),
    n("c4 ~ ~ ~").s("sawtooth").gain(0.35).lpf(800).attack(0.4).release(2).room(0.6)
  ),
  // Build back energy
  stack(
    s("bd ~ bd ~").gain(0.9).lpf(145),
    s("hh*8").gain(0.25).hpf(8500),
    n("c2 ~ g1 ~").s("sawtooth").gain(0.85).lpf(110),
    n("c4 ~ bb3 ~").s("sawtooth").gain(0.4).lpf(1000).attack(0.2).release(1.3).room(0.45),
    n("~ ~ [g3,bb3] ~").s("square").gain(0.3).attack(0.01).decay(0.1)
  )
).slow(4)

// Phase 5: Outro (fade into clouds)
const outro = stack(
  s("bd ~ ~ ~").gain(0.6).lpf(130).room(0.5),
  s("hh*4").gain(0.15).hpf(9000).room(0.7),
  n("c2 ~ ~ ~").s("sawtooth").gain(0.5).lpf(90).release(3),
  // Lingering pad
  n("c4").s("sawtooth").gain(0.3).lpf(600).attack(0.8).release(4).room(0.8),
  // Final ethereal note
  n("c5 ~ ~ ~").s("sine").gain(0.2).lpf(2000).room(0.9).slow(4)
)

// Complete cloud journey structure
const song = arrange(
  [6, intro],              // 6 cycles atmospheric intro
  [16, main],              // 16 cycles main cloud funk
  [8, drop],               // 8 cycles euphoric drop
  [8, breakdown],          // 8 cycles breathing space
  [8, drop.every(4, x => x.jux(rev))], // 8 cycles drop with variations
  [16, main.every(8, x => x.fast(1.1))], // 16 cycles main with tempo play
  [8, breakdown],          // 8 cycles breakdown again
  [8, main],               // 8 cycles return to main
  [6, outro]               // 6 cycles fade to clouds
).cpm(cpm)

// Play the ethereal journey
song

// Alternative for live mixing
// const liveMix = cat(
//   intro.slow(6),
//   main.slow(16),
//   drop.slow(8),
//   breakdown.slow(8),
//   main.slow(16),
//   outro.slow(6)
// ).cpm(cpm)