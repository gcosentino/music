// Ostentação with 3 Phases (140 BPM) - Brighter & Luxurious
// Copy/paste into https://strudel.cc

// Phase 1: Intro (luxurious build-up)
const intro = cat(
  // First 2 cycles: just synth stab
  stack(
    n("c3 ~ eb3 ~").s("square").gain(0.5).attack(0.01).decay(0.12).room(0.4)
  ),
  // Next 2 cycles: add bass
  stack(
    n("c3 ~ eb3 ~").s("square").gain(0.6).attack(0.01).decay(0.12).room(0.4),
    n("c1 ~ ~ ~").s("sawtooth").gain(0.7).lpf(100)
  ),
  // Final 2 cycles: add drums
  stack(
    s("bd ~ ~ ~").gain(0.8),
    s("hh*4").gain(0.25),
    n("c3 ~ eb3 ~").s("square").gain(0.65).attack(0.01).decay(0.12).room(0.4),
    n("c1 ~ g1 ~").s("sawtooth").gain(0.8).lpf(110)
  )
).slow(2)

// Phase 2: Main section (full ostentação vibe)
const main = stack(
  s("bd ~ bd ~").gain(0.95),
  s("~ sn ~ sn").gain(0.85),
  s("hh*8").gain(0.3),
  n("c1 ~ g1 bb1").s("sawtooth").gain(1.0).lpf(120),
  n("c3 ~ eb3 ~").s("square").gain(0.65).attack(0.01).decay(0.12),
  // Add luxury synth sweeps
  n("<c5 eb5 g5 bb5>").s("triangle").gain(0.3).lpf(2000).room(0.5).slow(4),
  // Occasional brass hits
  n("~ ~ ~ [c4,eb4,g4]").s("sawtooth").gain(0.7).attack(0.001).decay(0.2).every(4, x => x)
)

// Phase 3: Breakdown (strip back, then build)
const breakdown = cat(
  // Strip to minimal
  stack(
    s("bd ~ ~ ~").gain(0.9),
    n("c1 ~ ~ ~").s("sawtooth").gain(0.9).lpf(80),
    n("~ ~ eb3 ~").s("square").gain(0.5).attack(0.01).decay(0.12)
  ),
  // Build back up
  stack(
    s("bd ~ bd ~").gain(0.95),
    s("hh*16").gain(0.35).hpf(10000),
    n("c1 ~ g1 bb1").s("sawtooth").gain(1.0).lpf(120),
    n("<c3 eb3 g3 bb3>*2").s("square").gain(0.7).attack(0.01).decay(0.08)
  )
).slow(4)

// Phase 4: Outro (fade with style)
const outro = stack(
  s("bd ~ ~ ~").gain(0.7).room(0.4),
  s("hh*4").gain(0.2).hpf(8000),
  n("c1").s("sawtooth").gain(0.5).lpf(100).release(2),
  n("c5 ~ ~ ~").s("triangle").gain(0.3).lpf(1500).room(0.7)
)

// Complete song structure
const song = arrange(
  [6, intro],              // 6 cycles intro
  [16, main],              // 16 cycles main
  [8, breakdown],          // 8 cycles breakdown
  [16, main.ply(2).every(8, x => x.jux(rev))], // 16 cycles main with variations
  [8, breakdown],          // 8 cycles breakdown again
  [8, main],               // 8 cycles main
  [4, outro]               // 4 cycles outro
).cpm(140)

// Play the song
song

// Alternative with smooth transitions using cat
// const altSong = cat(
//   intro.slow(6),
//   main.slow(16),
//   breakdown.slow(8),
//   main.slow(16),
//   outro.slow(4)
// ).cpm(140)