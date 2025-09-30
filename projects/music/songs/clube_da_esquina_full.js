// Clube da Esquina Cloud Synth - Full Version
// Copy/paste into https://strudel.cc

// Main song elements
const drums = stack(
  s("~ ~ ~ rim").gain(0.3).hpf(1000),
  s("shaker*8").gain(0.15).hpf(8000)
)

const bass = note("e2 ~ a2 ~ d2 ~ g2 ~")
  .s("sawtooth")
  .gain(0.8)
  .lpf(200)
  .attack(0.05)
  .release(0.8)

const melody = note("e4 ~ g4 a4 ~ b4 ~ d5 ~ e5 ~ d5 b4 ~ a4 ~")
  .s("triangle")
  .gain(0.6)
  .lpf(2500)
  .room(0.5)
  .attack(0.1)
  .release(1.5)

const pads = note("<[e3,g3,b3] [a3,c4,e4] [d3,f#3,a3] [g3,b3,d4]>")
  .s("sawtooth")
  .gain(0.3)
  .lpf(1200)
  .attack(0.5)
  .release(3)
  .room(0.6)

const arp = note("e3 g3 b3 e4 b3 g3")
  .s("triangle")
  .gain(0.35)
  .lpf(3000)
  .delay(0.2)
  .delaytime(0.125)
  .delayfeedback(0.3)

// Full arrangement
stack(
  drums,
  bass,
  melody,
  pads,
  arp
).cpm(75)