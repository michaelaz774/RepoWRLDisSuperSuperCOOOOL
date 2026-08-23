// Tiny WebAudio synth for Minecraft-style UI blips. No audio assets needed,
// and nothing plays until the user opts in via the sound toggle.

let ctx: AudioContext | null = null
let enabled = false

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    try {
      ctx = new AudioContext()
    } catch {
      return null
    }
  }
  if (ctx.state === 'suspended') {
    void ctx.resume()
  }
  return ctx
}

export function setSoundEnabled(on: boolean): void {
  enabled = on
  if (on) getContext()
}

export function isSoundEnabled(): boolean {
  return enabled
}

function tone(
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType,
  peak: number,
): void {
  const ac = getContext()
  if (!ac) return
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.type = type
  osc.frequency.value = freq
  const t = ac.currentTime + startOffset
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(peak, t + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + duration)
  osc.connect(gain)
  gain.connect(ac.destination)
  osc.start(t)
  osc.stop(t + duration + 0.05)
}

/** Short UI hover tick. */
export function playClick(): void {
  if (!enabled) return
  tone(880, 0, 0.06, 'square', 0.1)
}

/** Chunky "block placed" thunk for button presses. */
export function playPlace(): void {
  if (!enabled) return
  tone(220, 0, 0.09, 'square', 0.14)
  tone(160, 0.03, 0.1, 'square', 0.12)
}

/** Rising three-note chime for the achievement toast. */
export function playAchievement(): void {
  if (!enabled) return
  tone(660, 0, 0.12, 'triangle', 0.16)
  tone(880, 0.11, 0.12, 'triangle', 0.16)
  tone(1320, 0.22, 0.28, 'triangle', 0.16)
}
