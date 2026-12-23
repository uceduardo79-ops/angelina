import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { play, pause } from './music'
import './index.css'
import hero from './assets/hero.jpg'
import promise from './assets/promise.jpg'
import maos from './assets/maos.jpg'
import deitados from './assets/deitados.jpg'

const letter = [
  'Meu amor,',
  'Às vezes fico pensando em como a vida é surpreendente. Em meio a tantas pessoas, tantos caminhos e tantas possibilidades, tive a sorte de encontrar você.',
  'Você não é apenas minha esposa. É minha companheira, minha parceira de vida e a pessoa com quem quero dividir meus sonhos, minhas conquistas e até os dias mais difíceis.',
  'Quando olho para nossas fotos, não vejo apenas imagens. Vejo momentos, histórias, carinho e a certeza de que estamos construindo algo muito maior do que nós mesmos.',
  'Não quero apenas viver momentos bonitos com você. Quero construir uma vida inteira ao seu lado.',
  'Quero continuar segurando sua mão, assim como na nossa foto, enfrentando cada desafio e comemorando cada conquista.',
  'Se existe uma escolha que faria novamente, sem pensar duas vezes, seria escolher você.',
  'Obrigado por ser minha esposa, minha parceira e meu amor.',
  'Eu te amo, Angelina. Hoje, amanhã e em todos os dias que ainda vamos viver juntos.',
]

const Reveal = ({ children, className = '' }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: .15 }} transition={{ duration: 1.1 }}>{children}</motion.div>
)
const Photo = ({ src, alt, className = '' }) => (
  <Reveal className={`frame ${className}`}><img src={src} alt={alt} loading="lazy" decoding="async" /></Reveal>
)
const Heart = ({ size = 72 }) => (
  <motion.svg width={size} height={size} viewBox="0 0 24 24" fill="#8a1734" stroke="#cfa968" strokeWidth=".6" aria-hidden
    animate={{ scale: [1, 1.14, 1, 1.09, 1] }} transition={{ duration: 1.8, repeat: Infinity }}>
    <path d="M12 21S3 15 3 8.8C3 6 5 4 7.6 4c1.9 0 3.5 1.1 4.4 2.7C12.9 5.1 14.5 4 16.4 4 19 4 21 6 21 8.8 21 15 12 21 12 21Z" />
  </motion.svg>
)
const Floating = () => (
  <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden>
    {[8, 31, 58, 77, 92].map((x, i) => (
      <motion.span key={x} className="absolute text-rose" style={{ left: `${x}%`, bottom: -30 }}
        animate={{ y: ['0vh', '-110vh'], opacity: [0, .55, 0] }}
        transition={{ duration: 14 + i * 2, delay: i * 2.5, repeat: Infinity, ease: 'linear' }}>♥</motion.span>
    ))}
  </div>
)

function App() {
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)
  const [music, setMusic] = useState(false)

  useEffect(() => {
    const min = new Promise(r => setTimeout(r, 1600))
    const imgs = [hero, promise, maos, deitados].map(s => { const i = new Image(); i.src = s; return i.decode().catch(() => {}) })
    Promise.all([min, ...imgs]).then(() => setLoading(false))
  }, [])

  const toggle = () => {
    if (music) { pause(); setMusic(false) }
    else play().then(() => setMusic(true)).catch(() => {})
  }
  const begin = () => { setOpen(true); window.scrollTo(0, 0); toggle() }

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div key="load" exit={{ opacity: 0 }} className="grid min-h-[100svh] place-items-center" role="status" aria-label="Carregando"><Heart /></motion.div>
        ) : !open ? (
          <motion.main key="door" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: .9 }}
            className="glow flex min-h-[100svh] flex-col items-center justify-center gap-6 px-6 text-center">
            <p className="font-display text-3xl italic">Para minha pessoa favorita...</p>
            <h1 className="font-display text-5xl leading-tight text-gold sm:text-7xl">Angelina Kathleen ❤️</h1>
            <motion.button className="btn mt-6" onClick={begin} whileTap={{ scale: .96 }}
              animate={{ boxShadow: ['0 0 0 0 #cfa96888', '0 0 0 18px #cfa96800'] }} transition={{ duration: 1.8, repeat: Infinity }}>
              Tenho uma surpresa para você
            </motion.button>
          </motion.main>
        ) : (
          <motion.main key="site" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6 }}>
            <Floating />
            <header className="glow px-4 pt-6 pb-20 text-center">
              <motion.div initial={{ scale: .94 }} animate={{ scale: 1 }} transition={{ duration: 2 }} className="frame mx-auto max-w-md">
                <img src={hero} alt="Nós dois juntos" />
              </motion.div>
              <p className="mt-8 font-display text-4xl italic text-gold">Angelina &amp; eu</p>
            </header>

            <section className="mx-auto max-w-4xl px-4 py-20">
              <Reveal><h2 className="mx-auto mb-14 max-w-2xl text-center font-display text-4xl leading-snug">Entre tantos caminhos, escolhi caminhar com você.</h2></Reveal>
              <div className="grid items-start gap-8 md:grid-cols-2">
                <Photo src={deitados} alt="Nós dois deitados, bem juntinhos" className="-rotate-1" />
                <Photo src={maos} alt="Nossas mãos juntas com alianças e relógios" className="rotate-1 md:mt-24" />
              </div>
            </section>

            <section className="glow px-6 py-24">
              <Reveal className="mx-auto max-w-xl border-y border-gold/40 py-12">
                {letter.map((p, i) => <p key={i} className={i ? 'mt-5' : 'font-display text-3xl italic text-gold'}>{p}</p>)}
                <p className="mt-10 text-right font-display text-2xl italic text-gold">Com amor,<br />Seu marido. ❤️</p>
              </Reveal>
            </section>

            <section className="mx-auto max-w-2xl px-4 py-20 text-center">
              <h2 className="mb-10 font-display text-5xl text-gold">Our Promise</h2>
              <Photo src={promise} alt="Nossas mãos com as alianças" />
              <Reveal><p className="mx-auto mt-10 max-w-md text-2xl italic">Não são apenas alianças. São símbolos de uma escolha que fazemos todos os dias: continuar juntos.</p></Reveal>
            </section>

            <footer className="glow flex min-h-[100svh] flex-col items-center justify-center gap-10 px-6 py-24 text-center">
              <Heart size={120} />
              <p className="max-w-xl font-display text-3xl leading-snug">Minha história favorita é aquela que ainda estamos escrevendo juntos.</p>
              <p className="font-display text-2xl italic text-gold">Eu escolheria você em todas as vidas.</p>
              <p>With love,<br />Seu marido. ❤️</p>
            </footer>

            <button onClick={toggle} aria-pressed={music} className="btn fixed right-4 z-20 !px-5 !py-2 text-base"
              style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom))' }}>
              {music ? '❚❚ Pausar música' : '♪ Tocar música'}
            </button>
          </motion.main>
        )}
      </AnimatePresence>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')).render(<App />)
