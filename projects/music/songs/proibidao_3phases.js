// Proibidão with 3 Phases (150 BPM) - Heavy & Dark
// Copy/paste into https://strudel.cc

// Phase 1: Dark Intro (ominous build)
const intro = cat(
  // Start with just sub bass rumble
  stack(
    n("c1 ~ ~ ~").s("sawtooth").gain(0.8).lpf(60).room(0.5)
  ),
  // Add sparse kicks
  stack(
    s("bd ~ ~ ~").gain(0.9).lpf(80),
    n("c1 ~ c1 ~").s("sawtooth").gain(0.9).lpf(70)
  ),
  // Build tension with hi-hats
  stack(
    s("bd ~ bd ~").gain(0.95).lpf(90),
    s("hh*4").gain(0.3).hpf(12000),
    n("c1 ~ c1 g0").s("sawtooth").gain(0.95).lpf(75)
  )
).slow(2)

// Phase 2: Main assault (full proibidão energy)
const main = stack(
  s("bd ~ bd ~").gain(1.0).lpf(100),
  s("~ sn ~ sn").gain(0.9).hpf(400),
  s("hh*8").gain(0.4).hpf(10000),
  n("c1 ~ c1 g0").s("sawtooth").gain(1.0).lpf(80),
  // Aggressive synth stabs
  n("~ c2 ~ [g1,bb1]").s("square").gain(0.8).attack(0.001).decay(0.05).distort(0.3),
  // Dark atmosphere
  n("c0").s("sawtooth").gain(0.4).lpf(50).room(0.7).slow(4)
)

// Phase 3: Intense Drop (maximum energy)
const drop = stack(
  s("bd*2 ~ bd*2 ~").gain(1.0).lpf(90).distort(0.2),
  s("~ sn ~ sn").gain(0.95).hpf(500),
  s("hh*16").gain(0.45).hpf(11000),
  n("[c1,c2] ~ [c1,c2] [g0,g1]").s("sawtooth").gain(1.0).lpf(70).distort(0.4),
  // Rapid fire synth hits
  n("c2 g1 bb1 c2").fast(2).s("square").gain(0.7).attack(0.001).decay(0.03).distort(0.5),
  // Alarm-like sound
  n("<c5 g4>*8").s("triangle").gain(0.3).lpf(3000).every(2, x => x.rev())
)

// Phase 4: Breakdown (catch breath, then hit harder)
const breakdown = cat(
  // Strip to essentials
  stack(
    s("bd ~ ~ ~").gain(1.0).lpf(80),
    n("c1 ~ ~ ~").s("sawtooth").gain(1.0).lpf(60),
    s("~ ~ ~ sn").gain(0.8).hpf(600)
  ),
  // Build anticipation
  stack(
    s("bd ~ bd ~").gain(1.0).lpf(85),
    s("hh*8").gain(0.35).hpf(10000),
    n("c1 ~ g0 ~").s("sawtooth").gain(1.0).lpf(65),
    n("~ ~ ~ [c2,eb2,g2]").s("square").gain(0.9).attack(0.001).decay(0.1).distort(0.3)
  )
).slow(4)

// Phase 5: Outro (dark fadeout)
const outro = stack(
  s("bd ~ ~ ~").gain(0.8).lpf(70).room(0.6),
  n("c1 ~ ~ ~").s("sawtooth").gain(0.7).lpf(50).release(3),
  s("hh*4").gain(0.2).hpf(10000).room(0.8),
  // Distant echo
  n("c0").s("sawtooth").gain(0.3).lpf(40).room(0.9).slow(8)
)

// Complete heavy song structure
const song = arrange(
  [8, intro],              // 8 cycles dark intro
  [16, main],              // 16 cycles main section
  [8, drop],               // 8 cycles intense drop
  [8, breakdown],          // 8 cycles breakdown
  [8, drop.fast(1.1)],     // 8 cycles drop (slightly faster)
  [16, main.every(4, x => x.jux(rev))], // 16 cycles main with variations
  [8, breakdown],          // 8 cycles breakdown
  [8, drop],               // 8 cycles final drop
  [4, outro]               // 4 cycles dark outro
).cpm(150)

// Play the heavy track
song

// Alternative structure for live performance
// const liveSong = cat(
//   intro.slow(8),
//   main.slow(16),
//   drop.slow(8),
//   breakdown.slow(8),
//   main.slow(16),
//   outro.slow(4)
// ).cpm(150)