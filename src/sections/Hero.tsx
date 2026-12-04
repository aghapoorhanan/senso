import { useEffect, useRef, useState } from 'react'
import { ChefHat, CirclePlay, Pause, Play, Sprout, Wheat } from 'lucide-react'
import { m, useReducedMotion } from 'framer-motion'
import { asset } from '../utils/format'

const features = [
  { title: 'Locally sourced', description: 'We select the freshest local ingredients for every dish.', Icon: Wheat },
  { title: 'Culinary artistry', description: 'Our chefs craft every plate with passion and precision.', Icon: ChefHat },
  { title: 'Exceptional ingredients', description: 'Premium ingredients for unforgettable culinary experiences.', Icon: Sprout },
]

export function Hero({ onStory }: { onStory: () => void }) {
  const video = useRef<HTMLVideoElement>(null)
  const reduced = useReducedMotion()
  const [playing, setPlaying] = useState(false)
  const [preference, setPreference] = useState<boolean | null>(null)
  const [inView, setInView] = useState(true)
  const shouldLoad = preference !== null || reduced === false

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .12 })
    const el = video.current
    if (el) observer.observe(el)
    return () => observer.disconnect()
  }, [shouldLoad])

  useEffect(() => {
    const el = video.current
    if (!el) return
    if (inView && (preference ?? reduced === false)) {
      void el.play().catch(() => undefined)
    } else {
      el.pause()
    }
  }, [reduced, preference, inView])

  return <>
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        <video ref={video} muted loop playsInline preload={shouldLoad ? 'metadata' : 'none'} poster={asset('videos/hero-poster.webp')} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
          {shouldLoad && <><source src={asset('videos/hero.webm')} type="video/webm"/><source src={asset('videos/hero.mp4')} type="video/mp4"/></>}
        </video>
      </div>
      <m.div className="hero-copy" initial={reduced ? false : 'out'} animate="in" variants={{ out: {}, in: { transition: { staggerChildren: .09 } } }}>
        {[
          <p className="eyebrow">Modern Italian Cuisine</p>,
          <h1 id="hero-title">Savor Life’s<br/><em>Finest Moments</em></h1>,
          <p className="hero-text">At Senso, we blend traditional Italian flavors with modern culinary artistry. Every dish is crafted with the finest ingredients for an unforgettable dining experience.</p>,
          <div className="hero-actions"><a className="button gold" href="#menu">View Menu</a><button type="button" className="story-button" onClick={onStory}>Watch Our Story <CirclePlay size={24} strokeWidth={1.55}/></button></div>,
        ].map((child, index) => <m.div key={index} variants={{ out: { opacity: 0, y: 10 }, in: { opacity: 1, y: 0, transition: { duration: .45 } } }}>{child}</m.div>)}
      </m.div>
      <button className="icon-button playback" type="button" aria-label={playing ? 'Pause hero video' : 'Play hero video'} onClick={() => setPreference(!playing)}>{playing ? <Pause size={15}/> : <Play size={15}/>}</button>
    </section>
    <div className="features">{features.map(({ title, description, Icon }) => <article key={title}>
      <Icon aria-hidden="true" size={32} strokeWidth={1.15}/><div><h2>{title}</h2><p>{description}</p></div>
    </article>)}</div>
  </>
}
