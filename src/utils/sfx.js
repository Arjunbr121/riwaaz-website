/**
 * Sound effects made with the Web Audio API (no audio files needed):
 *  - a soft "scratch" rasp whose loudness follows how fast the guest scratches
 *  - a bright bell chime when the date unlocks
 *
 * Browsers only allow audio after a tap or click; both effects start from one,
 * so they always play when allowed. The music button mutes these too.
 */

let ctx = null
let master = null
let noiseBuffer = null
let muted = false

export function setSfxMuted(value) {
  muted = value
}

function getContext() {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return null
    ctx = new AudioCtx()
    master = ctx.createGain()
    master.gain.value = 0.9
    master.connect(ctx.destination)
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {})
  return ctx
}

/** Two seconds of grainy noise with little crackles, looped while scratching. */
function getNoise(ac) {
  if (noiseBuffer) return noiseBuffer
  const length = ac.sampleRate * 2
  noiseBuffer = ac.createBuffer(1, length, ac.sampleRate)
  const data = noiseBuffer.getChannelData(0)
  let last = 0
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1
    last = last * 0.55 + white * 0.45 // slightly softened noise
    const crackle = Math.random() < 0.0025 ? (Math.random() * 2 - 1) * 0.9 : 0
    data[i] = last * 0.7 + crackle
  }
  return noiseBuffer
}

/* ---------------------------------------------------------------- scratch */

let scratch = null // { source, filter, gain }

export function startScratch() {
  if (muted) return
  const ac = getContext()
  if (!ac || scratch) return

  const source = ac.createBufferSource()
  source.buffer = getNoise(ac)
  source.loop = true
  source.playbackRate.value = 0.9 + Math.random() * 0.2

  const highpass = ac.createBiquadFilter()
  highpass.type = 'highpass'
  highpass.frequency.value = 900

  const filter = ac.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = 2600
  filter.Q.value = 0.9

  const gain = ac.createGain()
  gain.gain.value = 0

  source.connect(highpass).connect(filter).connect(gain).connect(master)
  source.start()
  scratch = { source, filter, gain }
  // a small attack so the very first touch is audible
  gain.gain.setTargetAtTime(0.08, ac.currentTime, 0.02)
}

/** speed: pixels per millisecond of the pointer. */
export function updateScratch(speed) {
  if (!scratch || !ctx) return
  const now = ctx.currentTime
  const level = muted ? 0 : Math.min(0.32, 0.05 + speed * 0.12)
  scratch.gain.gain.setTargetAtTime(level, now, 0.03)
  scratch.filter.frequency.setTargetAtTime(2000 + Math.min(speed, 3) * 900, now, 0.05)
}

export function stopScratch() {
  if (!scratch || !ctx) return
  const { source, gain } = scratch
  scratch = null
  const now = ctx.currentTime
  gain.gain.cancelScheduledValues(now)
  gain.gain.setTargetAtTime(0, now, 0.04)
  source.stop(now + 0.3)
}

/* ------------------------------------------------------------ unlock bell */

function bell(ac, out, freq, start, volume) {
  // Inharmonic partials give a bell-like timbre; higher ones fade faster.
  const partials = [
    { ratio: 1, amp: 1, decay: 2.4 },
    { ratio: 2.01, amp: 0.45, decay: 1.6 },
    { ratio: 2.76, amp: 0.3, decay: 1.1 },
    { ratio: 5.4, amp: 0.12, decay: 0.6 },
    { ratio: 8.93, amp: 0.05, decay: 0.35 },
  ]
  partials.forEach(({ ratio, amp, decay }) => {
    const osc = ac.createOscillator()
    osc.type = 'sine'
    osc.frequency.value = freq * ratio
    const g = ac.createGain()
    g.gain.setValueAtTime(0, start)
    g.gain.linearRampToValueAtTime(volume * amp, start + 0.006)
    g.gain.exponentialRampToValueAtTime(0.0001, start + decay)
    osc.connect(g).connect(out)
    osc.start(start)
    osc.stop(start + decay + 0.05)
  })
}

/** "You unlocked something": a rising four-note chime with a soft echo and shimmer. */
export function playUnlockChime() {
  if (muted) return
  const ac = getContext()
  if (!ac) return
  const now = ac.currentTime + 0.02

  const bus = ac.createGain()
  bus.gain.value = 0.22

  // light echo for space
  const delay = ac.createDelay(1)
  delay.delayTime.value = 0.19
  const feedback = ac.createGain()
  feedback.gain.value = 0.32
  const tone = ac.createBiquadFilter()
  tone.type = 'lowpass'
  tone.frequency.value = 3800
  bus.connect(master)
  bus.connect(delay)
  delay.connect(tone).connect(feedback).connect(delay)
  tone.connect(master)

  // E major arpeggio, up an octave at the end
  ;[1318.5, 1661.2, 1975.5, 2637.0].forEach((f, i) => bell(ac, bus, f, now + i * 0.11, i === 3 ? 0.9 : 0.7))

  // faint high shimmer underneath
  const shimmer = ac.createOscillator()
  shimmer.type = 'triangle'
  shimmer.frequency.value = 5274
  const sg = ac.createGain()
  sg.gain.setValueAtTime(0, now + 0.3)
  sg.gain.linearRampToValueAtTime(0.05, now + 0.45)
  sg.gain.exponentialRampToValueAtTime(0.0001, now + 1.8)
  const lfo = ac.createOscillator()
  lfo.frequency.value = 9
  const lfoGain = ac.createGain()
  lfoGain.gain.value = 0.02
  lfo.connect(lfoGain).connect(sg.gain)
  shimmer.connect(sg).connect(bus)
  shimmer.start(now + 0.3)
  lfo.start(now + 0.3)
  shimmer.stop(now + 1.9)
  lfo.stop(now + 1.9)

  setTimeout(() => {
    bus.disconnect()
    delay.disconnect()
    feedback.disconnect()
    tone.disconnect()
  }, 4000)
}
