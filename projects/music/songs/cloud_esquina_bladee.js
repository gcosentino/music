// Nuvem da Esquina - Fixed Timing & Volumes
// Clube da Esquina x Dean Blunt x Bladee inspired
// Fixed: More bass, consistent hi-hats, quieter lead melody
// Copy/paste into https://strudel.cc

setcpm(60) // Real-time: 1 cycle = 1 second

// === INTRO (8 seconds) ===
const intro = stack(
  // Ambient pad foundation
  note("[e2,b2]")
    .s("sawtooth")
    .gain(sine.range(0.1, 0.15).slow(16))
    .lpf(300)
    .attack(3)
    .release(4)
    .room(0.95)
    .roomsize(10),
  
  // Deep sub bass - NEW: added to intro for consistency
  note("e1 ~ ~ ~ ~ ~ ~ ~")
    .s("sine")
    .gain(0.2)
    .lpf(60),
  
  // Sparse rim hits
  s("~ ~ ~ rim ~ ~ ~ ~").gain(0.1).hpf(4000).room(0.9).echo(4, 1/8, 0.75),
  
  // Vinyl crackle texture
  s("shaker*32").gain(rand.range(0.008, 0.01)).hpf(14000).pan(perlin.range(-0.3, 0.3))
)

// === PRE-CHORUS A (4 seconds) ===
const preChorusA = stack(
  // Ambient pad continues
  note("[e2,b2]")
    .s("sawtooth")
    .gain(sine.range(0.12, 0.17).slow(12))
    .lpf(sine.range(350, 450).slow(8))
    .attack(2.5)
    .release(3.5)
    .room(0.9)
    .roomsize(9),
    
  // Sub bass - MORE PRESENT
  note("e1 ~ ~ ~ ~ ~ g1 ~")
    .s("sine")
    .gain(0.35)
    .lpf(70)
    .attack(0.2)
    .release(1),
  
  // Additional bass layer - NEW
  note("e2 ~ ~ ~ ~ ~ g2 ~")
    .s("sawtooth")
    .gain(0.15)
    .lpf(200),
  
  // Strings enter softly - Very delicate
  note("[e3,g3,b3] ~ [d3,f#3,a3] ~ [c3,e3,g3] ~ [b2,d3,f#3] ~")
    .s("gm_pad_warm")
    .gain(0.12)
    .lpf(1000)
    .room(0.75)
    .attack(2)
    .release(4),
  
  // Percussion
  s("~ ~ ~ rim ~ ~ ~ ~").gain(0.1).hpf(4500).room(0.5),
  s("shaker*8").gain(0.04).hpf(12000),
  s("bd ~ ~ ~ bd ~ ~ ~").gain(0.3).lpf(90),
  
  // Hi-hats - INCREASED VOLUME
  s("hh ~ hh ~ hh ~ hh ~").gain(0.15).hpf(10000)
)

// === PRE-CHORUS B (4 seconds) ===
const preChorusB = stack(
  // Pad
  note("[e2,b2,g2]")
    .s("sawtooth")
    .gain(0.18)
    .lpf(500)
    .attack(1.5)
    .release(2.5)
    .room(0.85),
    
  // Sub bass - MORE MOVEMENT
  note("e1 ~ ~ b0 ~ ~ g1 ~")
    .s("sine")
    .gain(0.45)
    .lpf(75)
    .attack(0.1)
    .release(0.8),
  
  // Additional bass layer
  note("e2 ~ ~ b1 ~ ~ g2 ~")
    .s("sawtooth")
    .gain(0.2)
    .lpf(250),
  
  // Strings building - Slightly more present but still delicate
  note("[e3,g3,b3] ~ [d3,f#3,a3] ~ [c3,e3,g3] ~ [a2,c3,e3] ~")
    .s("gm_pad_warm")
    .gain(0.18)
    .lpf(1400)
    .room(0.7)
    .attack(1.2)
    .release(3),
  
  // Drums with CONSISTENT HI-HATS
  s("hh ~ hh ~ hh ~ hh ~").gain(0.18).hpf(10000),
  s("~ ~ rim ~ ~ ~ ~ rim").gain(0.12).hpf(4000).room(0.4),
  s("bd ~ ~ bd ~ ~ ~ ~").gain(0.4).lpf(100),
  s("~ ~ sd ~ ~ ~ ~ ~").gain(0.2).hpf(600).room(0.2)
)

// === CHORUS 1 (8 seconds) ===
const chorus1 = stack(
  // Foundation - Delicate warm pad base
  note("[e2,b2,e3] ~ [g2,d3,g3] ~ [a2,e3,a3] ~ [b2,f#3,b3] ~")
    .s("gm_pad_warm")
    .gain(0.22)
    .room(0.8)
    .roomsize(6)
    .lpf(1800)
    .attack(0.8)
    .release(3),
  
  // Mid layer - Choir pad for ethereal quality
  note("[e3,b3] ~ [g3,d4] ~ [a3,e4] ~ [b3,f#4] ~")
    .s("gm_pad_choir")
    .gain(0.15)
    .lpf(2200)
    .room(0.75)
    .attack(1)
    .release(3.5),
  
  // Top layer - Delicate acoustic guitar
  note("[e3,b3] ~ [g3,d4] ~ [a3,e4] ~ [b3,f#4] ~")
    .s("gm_acoustic_guitar_nylon")
    .gain(0.12)
    .room(0.6)
    .clip(0.7),
  
  // Lead melody - Clube da Esquina No. 2 inspired (wide intervals, floating)
  // Using perfect 4ths, 5ths, and 6ths for that open MPB sound
  note("e5 ~ a5 ~ ~ f#5 ~ b4")  // P4 up (E to A), then M6 down (A to F#), P5 down (F# to B)
    .s("gm_vibraphone")
    .gain(0.18)
    .lpf(perlin.range(4000, 6000).slow(12))
    .room(0.8)
    .vib(2)
    .vibmod(0.15),
  
  // Secondary melody - Counter melody with Clube da Esquina character
  note("~ ~ ~ g5 ~ ~ e5 ~")  // Complementary intervals
    .s("gm_music_box")
    .gain(0.12)
    .lpf(5000)
    .phaser(1)
    .echo(2, 1/8, 0.4)
    .pan(0.3),
  
  // Vocals
  note("~ [e4,g4,b4] ~ ~ ~ [g4,b4,d5] ~ ~")
    .s("gm_choir_aahs")
    .gain(0.15)
    .vowel("a")
    .room(0.85)
    .attack(0.6)
    .release(2.5),
  
  // Drums with BOOSTED HI-HATS
  s("bd ~ ~ bd ~ ~ bd ~").gain(0.5).lpf(100),
  s("~ ~ sd ~ ~ ~ ~ sd").gain(0.35).hpf(600).room(0.15),
  s("hh ~ hh hh ~ hh hh ~").gain(0.2).hpf(10000),  // Increased from 0.1
  s("~ rim ~ ~ rim ~ ~ ~").gain(0.15).hpf(3500),
  
  // ENHANCED BASS
  note("e1 ~ ~ b0 ~ g1 ~ a1")
    .s("gm_acoustic_bass")
    .gain(0.55)  // Increased
    .lpf(150),
  
  // Additional sub bass layer
  note("e1 ~ ~ b0 ~ g1 ~ a1")
    .s("sine")
    .gain(0.3)
    .lpf(80)
)

// === BRIDGE A (4 seconds) ===
const bridgeA = stack(
  // Ambient wash
  note("[e2,b2,e3]")
    .s("gm_pad_warm")
    .gain(0.2)
    .lpf(sine.range(400, 1200).slow(8))
    .room(0.98)
    .roomsize(12)
    .attack(3)
    .release(5),
  
  // Keep some bass presence
  note("e1 ~ ~ ~ ~ ~ ~ ~")
    .s("sine")
    .gain(0.25)
    .lpf(70),
  
  // Minimal percussion with audible hi-hats
  s("shaker*8").gain(0.03).hpf(13000).room(0.6),
  s("hh*4").gain(0.12).hpf(11000),  // Added hi-hats
  s("~ ~ ~ rim ~ ~ ~ ~").gain(0.08).hpf(5500).delay(0.5).delaytime(3/16),
  
  // Floating melody
  note("~ e5 ~ ~ g4 ~ b4 ~")
    .s("gm_acoustic_guitar_nylon")
    .gain(0.22)
    .room(0.85)
    .clip(0.5)
    .pan(tri.range(-0.4, 0.4).slow(4))
)

// === CHORUS 2 (8 seconds) ===
const chorus2 = stack(
  // Foundation - Fuller but still delicate
  note("[e2,b2,e3] ~ [g2,d3,g3] ~ [a2,e3,a3] ~ [b2,f#3,b3] ~")
    .s("gm_pad_warm")
    .gain(0.28)
    .room(0.8)
    .roomsize(7)
    .lpf(2200)
    .attack(0.6)
    .release(2.5),
  
  // Double layer - Choir pad
  note("[e3,b3,e4] ~ [g3,d4,g4] ~ [a3,e4,a4] ~ [b3,f#4,b4] ~")
    .s("gm_pad_choir")
    .gain(0.18)
    .lpf(3000)
    .room(0.7)
    .attack(0.8)
    .release(3),
  
  // Accent layer - Harp for sparkle
  note("~ [b3] ~ [d4] ~ [e4] ~ [f#4]")
    .s("gm_orchestral_harp")
    .gain(0.15)
    .room(0.75)
    .pan(sine.range(-0.3, 0.3).slow(8)),
  
  // Lead melody - Clube da Esquina inspired variation 2
  note("a5 ~ e5 ~ g5 b4 ~ d5")  // P4 down, M3 up, M6 down, M3 up
    .s("gm_vibraphone")
    .gain(0.22)
    .lpf(perlin.range(4500, 7000).slow(10))
    .room(0.75)
    .vib(3)
    .vibmod(0.2),
  
  // Counter melody - Floating response
  note("~ f#5 ~ ~ d5 ~ b4 ~")
    .s("gm_music_box")
    .gain(0.15)
    .lpf(6000)
    .phaser(2)
    .echo(3, 1/16, 0.5)
    .pan(sine.range(-0.2, 0.2).slow(4)),
  
  // Vocals
  note("[e4,g4,b4] ~ [g4,b4,d5] ~ [a4,c5,e5] ~ [b4,d5,f#5] ~")
    .s("gm_choir_aahs")
    .gain(0.2)
    .vowel("<a e i>")
    .room(0.9)
    .attack(0.4)
    .release(2),
  
  // Drums with CONSISTENT HI-HATS
  s("bd ~ bd ~ ~ bd ~ bd").gain(0.55).lpf(110),
  s("~ sd ~ sd ~ ~ sd ~").gain(0.4).hpf(700).room(0.18),
  s("hh hh hh hh hh hh hh hh").gain(0.22).hpf(10500).degradeBy(0.15),  // Boosted
  s("rim ~ rim ~ ~ rim ~ ~").gain(0.18).hpf(3500),
  
  // STRONGER BASS
  note("e1 ~ e1 b0 ~ g1 a1 b0")
    .s("gm_acoustic_bass")
    .gain(0.6)  // Increased
    .lpf(180),
  
  // Sub bass layer
  note("e1 ~ e1 b0 ~ g1 a1 b0")
    .s("sine")
    .gain(0.35)
    .lpf(80)
)

// === BRIDGE B (4 seconds) ===
const bridgeB = stack(
  // Chopped vocals
  note("e4 ~ g4 ~ b4 ~ d5 ~")
    .s("gm_voice_oohs")
    .gain(0.18)
    .chop(8)
    .vowel("<a e i o>")
    .room(0.7),
  
  // Glitch percussion with audible hi-hats
  s("bd bd ~ bd ~ ~ bd ~").gain(0.35).lpf(90).speed("<1 1 1 0.5>"),
  s("hh*8").gain(0.18).hpf(11000).degradeBy(0.3),  // Increased volume
  
  // Bass continues
  note("e1 ~ ~ b0 ~ ~ g1 ~")
    .s("sine")
    .gain(0.4)
    .lpf(75),
  
  // Detuned pad
  note("[e2,b2]")
    .s("gm_pad_polysynth")
    .gain(0.2)
    .detune(perlin.range(-8, 8))
    .lpf(1500)
    .room(0.8),
  
  // Scattered melody
  note("~ e5 ~ ~ g5 ~ b4 ~")
    .s("gm_kalimba")
    .gain(0.25)
    .room(0.7)
)

// === CHORUS 3 (8 seconds) - Final ===
const chorus3 = stack(
  // Triple layer - Maximum delicacy with fullness
  note("[e2,b2,e3] ~ [g2,d3,g3] ~ [a2,e3,a3] ~ [b2,f#3,b3] ~")
    .s("gm_pad_warm")
    .gain(0.32)
    .room(0.85)
    .roomsize(8)
    .lpf(2500)
    .attack(0.5)
    .release(2),
  
  note("[e3,b3,e4] ~ [g3,d4,g4] ~ [a3,e4,a4] ~ [b3,f#4,b4] ~")
    .s("gm_pad_choir")
    .gain(0.2)
    .lpf(3500)
    .room(0.75)
    .attack(0.6)
    .release(2.5),
  
  // Acoustic guitar for Brazilian texture
  note("[e3,b3] ~ [g3,d4] ~ [a3,e4] ~ [b3,f#4] ~")
    .s("gm_acoustic_guitar_nylon")
    .gain(0.15)
    .room(0.6)
    .clip(0.8)
    .pan(sine.range(-0.2, 0.2).slow(6)),
  
  // Full melody - Clube da Esquina climax (wider leaps, more dramatic)
  note("b5 e5 ~ a4 f#5 b4 e5 a5")  // P5 down, P4 down, M6 up, P4 down, P4 up, P4 up
    .s("gm_vibraphone")
    .gain(0.25)
    .lpf(perlin.range(5000, 8000).slow(8))
    .room(0.7)
    .vib(4)
    .vibmod(0.25),
  
  // High melody - Ethereal response
  note("~ g6 ~ e6 ~ a5 ~ f#6")
    .s("gm_glockenspiel")
    .gain(0.15)
    .lpf(9000)
    .room(0.5),
  
  // Vocals
  note("[e4,g4,b4] [g4,b4,d5] [a4,c5,e5] [b4,d5,f#5] [e4,g4,b4] [g4,b4,d5] [a4,c5,e5] [b4,d5,f#5]")
    .s("gm_choir_aahs")
    .gain(0.25)
    .vowel("<a e i o>")
    .room(0.95)
    .attack(0.3)
    .release(1.8),
  
  // Full drums with PROMINENT HI-HATS
  s("bd bd ~ bd ~ bd bd ~").gain(0.6).lpf(120),
  s("~ sd ~ sd ~ sd ~ sd").gain(0.45).hpf(800).room(0.2),
  s("hh*8").gain(0.25).hpf(11000).degradeBy(0.2),  // Boosted
  s("rim rim ~ rim ~ rim rim ~").gain(0.22).hpf(4000),
  
  // MAXIMUM BASS
  note("e1 e1 ~ b0 ~ g1 a1 b0")
    .s("gm_acoustic_bass")
    .gain(0.65)
    .lpf(200),
  
  // Sub bass layer
  note("e1 e1 ~ b0 ~ g1 a1 b0")
    .s("sine")
    .gain(0.4)
    .lpf(80)
)

// === OUTRO (4 seconds) ===
const outro = stack(
  // Fading strings - Extremely delicate ending
  note("[e2,g2,b2]")
    .s("gm_pad_warm")
    .gain(sine.range(0.15, 0).slow(8))
    .lpf(500)
    .room(0.98)
    .roomsize(15)
    .attack(2)
    .release(10),
  
  // Bass fades out
  note("e1 ~ ~ ~ ~ ~ ~ ~")
    .s("sine")
    .gain(sine.range(0.3, 0).slow(8))
    .lpf(70),
  
  // Last melody
  note("~ e5 ~ ~ ~ b4 ~ ~")
    .s("gm_vibraphone")
    .gain(0.15)
    .room(0.95)
    .delay(0.6)
    .delaytime(1/4)
    .delayfeedback(0.6),
  
  // Fade texture
  s("shaker*16").gain(sine.range(0.02, 0).slow(8)).hpf(15000),
  s("rim ~ ~ ~ ~ ~ ~ ~").gain(0.08).room(0.99).echo(6, 1/8, 0.8)
)

// === SONG ARRANGEMENT (Total: 52 seconds at 60cpm) ===
arrange(
  [8, intro],           // 8 seconds
  [4, preChorusA],      // 4 seconds 
  [4, preChorusB],      // 4 seconds
  [8, chorus1],         // 8 seconds
  [4, bridgeA],         // 4 seconds
  [8, chorus2],         // 8 seconds
  [4, bridgeB],         // 4 seconds
  [8, chorus3],         // 8 seconds
  [4, outro]            // 4 seconds
)  // Total: 52 seconds