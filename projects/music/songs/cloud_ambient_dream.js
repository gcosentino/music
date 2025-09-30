// Cloud Ambient Dream - Generative Ethereal Soundscape
// Using Markov chains and advanced techniques from collection
// Copy/paste into https://strudel.cc

setcpm(70)

// Markov chain for evolving harmony (inspired by markovchain.js)
let markovstates = {};
const markovtables = {
  'harmony': [
    [.3, .3, .2, .2],  // Em -> Em, Am, C, G
    [.2, .2, .4, .2],  // Am -> Em, Am, C, G  
    [.3, .2, .2, .3],  // C -> Em, Am, C, G
    [.4, .3, .2, .1]   // G -> Em, Am, C, G
  ]
};

const markov = register('markov', (id, pat) => pat.withHap((hap) => {
  if(markovstates[id]===undefined) markovstates[id]=[0];
  const mystate = markovstates[id];
  const mytable = markovtables[id];
  const p = hap.whole.begin.n;
  while(mystate.length<=p) {
    const prev = mystate[mystate.length-1];
    const t = mytable[prev];
    let next = prev;
    for(let i=0,j=t[i];i<t.length;i++,j+=t[i]) if(hap.value<j) { next = i; break; }
    mystate.push(next);
  }
  return hap.withValue((v)=>mystate[p]);
}))

// Generative harmony using Markov chains
const evolvingHarmony = chord(
  rand.segment(1).markov('harmony').pick(["Em9", "Am7", "Cmaj7", "Gadd9"])
)
  .voicing()
  .s("sawtooth")
  .gain(0.2)
  .lpf(sine.range(400, 1200).slow(16))
  .attack(2)
  .release(4)
  .room(0.9)
  .slow(4)

// Breathing pad with LFO modulation
const breathingPad = note("e3")
  .s("sine")
  .gain(sine.range(0.1, 0.3).slow(12))
  .lpf(sine.range(200, 800).slow(8))
  .room(0.95)
  .attack(3)
  .release(5)

// Generative melodic particles
const particles = note(
  rand.range(0, 7)
    .segment(8)
    .scale("E:dorian")
    .add("60")
)
  .s("triangle")
  .gain(0.15)
  .lpf(3000)
  .room(0.8)
  .pan(sine.range(-1, 1).slow(4))
  .sometimes(x => x.delay(0.5).delaytime(0.25).delayfeedback(0.5))
  .rarely(x => x.add(12))
  .mask("<t ~ ~ t ~ t ~ ~>")

// Field recording simulation (rain/nature)
const fieldRecording = s("shaker*64")
  .gain(rand.range(0.01, 0.03))
  .hpf(rand.range(8000, 14000))
  .room(0.7)
  .pan(rand.range(-1, 1))

// Sparse bass pulses
const bassPulse = note("<e1 ~ ~ ~ ~ ~ a1 ~ ~ ~ ~ ~ c1 ~ ~ ~ ~ ~ g1 ~ ~ ~ ~ ~>")
  .s("sine")
  .gain(0.4)
  .lpf(60)
  .attack(0.5)
  .release(2)
  .room(0.6)

// Wind-like sweeps
const windSweep = note("e6")
  .s("sine")
  .gain(sine.range(0, 0.1).slow(20))
  .lpf(sine.range(1000, 4000).slow(15))
  .pan(sine.range(-1, 1).slow(10))
  .room(0.98)

// Occasional bell tones (inspired by 'appealingtovenus.js')
const bells = note("<e5 ~ ~ g5 ~ ~ b5 ~ ~ a5 ~ ~>")
  .s("triangle")
  .gain(0.2)
  .lpf(5000)
  .room(0.85)
  .attack(0.01)
  .release(3)
  .delay(0.4)
  .delaytime(0.666)
  .delayfeedback(0.4)
  .mask("<~ ~ t ~ ~ t ~ t ~ ~ ~ t>")

// Granular texture layer
const granular = note("e4 g4 b4 e5 d5 a4")
  .fast(32)
  .gain(0.02)
  .s("sine")
  .lpf(rand.range(1000, 5000))
  .pan(rand.range(-1, 1))
  .room(0.99)
  .sometimes(x => x.add(choose([0, 7, 12, -12])))

// Main ambient arrangement
const ambient = arrange(
  [8, stack(breathingPad, fieldRecording)],          // Atmospheric opening
  [16, stack(breathingPad, fieldRecording, evolvingHarmony)], // Add harmony
  [16, stack(breathingPad, fieldRecording, evolvingHarmony, particles)], // Add particles
  [8, stack(breathingPad, fieldRecording, bassPulse, windSweep)], // Bass entrance
  [16, stack(breathingPad, fieldRecording, evolvingHarmony, particles, bassPulse)], // Build
  [8, stack(fieldRecording, windSweep, bells)],      // Sparse interlude
  [16, stack(breathingPad, fieldRecording, evolvingHarmony, particles, bassPulse, granular)], // Full texture
  [8, stack(breathingPad, fieldRecording, evolvingHarmony.gain(0.1), bells)], // Wind down
  [16, stack(breathingPad.gain(0.05), fieldRecording.gain(0.01), windSweep)], // Long fade
  [8, fieldRecording.gain(0.005)]                    // Just field recording
)

ambient