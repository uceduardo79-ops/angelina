// Para usar sua própria música: coloque o arquivo em /public e troque null por '/musica.mp3'
const FILE = null
let ctx, timer, audio
const chords = [[220,261.6,329.6,440],[174.6,261.6,349.2,440],[196,261.6,329.6,392],[196,246.9,293.7,392]]
export function play() {
  if (FILE) { audio ??= Object.assign(new Audio(FILE), { loop: true, volume: .5 }); return audio.play() }
  ctx ??= new (window.AudioContext || window.webkitAudioContext)()
  ctx.resume()
  let i = 0
  const bar = () => chords[i++ % 4].forEach((f, n) => {
    const t = ctx.currentTime + n * .55, o = ctx.createOscillator(), g = ctx.createGain()
    o.type = 'sine'; o.frequency.value = f
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.09, t + .08)
    g.gain.exponentialRampToValueAtTime(.001, t + 3)
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 3.1)
  })
  clearInterval(timer); bar(); timer = setInterval(bar, 2400)
  return Promise.resolve()
}
export function pause() { audio?.pause(); clearInterval(timer); ctx?.suspend() }
