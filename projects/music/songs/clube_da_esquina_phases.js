// Clube da Esquina with Phases - Using arrange()
// Copy/paste into https://strudel.cc

// Define the elements
const intro = note("[e3,g3,b3]").s("sawtooth").gain(0.2).lpf(800).room(0.7).attack(2).release(4)

const mainSection = stack(
  // Melody
  note("e4 ~ g4 a4 ~ b4 ~ d5 ~ e5 ~ d5 b4 ~ a4 ~").s("triangle").gain(0.6).lpf(2500).room(0.5),
  // Bass
  note("e2 ~ a2 ~ d2 ~ g2 ~").s("sawtooth").gain(0.8).lpf(200),
  // Pads
  note("<[e3,g3,b3] [a3,c4,e4] [d3,f#3,a3] [g3,b3,d4]>").s("sawtooth").gain(0.3).lpf(1200).room(0.6),
  // Drums
  s("~ ~ ~ rim").gain(0.3).hpf(1000),
  s("shaker*8").gain(0.15).hpf(8000)
)

const breakdown = stack(
  note("e2 ~ ~ ~").s("sawtooth").gain(0.6).lpf(150).release(2),
  note("e4 ~ ~ ~ g4 ~ ~ ~").s("sine").gain(0.4).lpf(1800).room(0.8)
)

const outro = note("[e3,g3,b3]").s("sawtooth").gain(0.15).lpf(600).room(0.9).release(5)

// Arrangement
arrange(
  [4, intro],
  [16, mainSection], 
  [4, breakdown],
  [16, mainSection],
  [4, outro]
).cpm(75)