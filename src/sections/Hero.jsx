import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import '../styles/hero.css'

gsap.registerPlugin(useGSAP)

const work = '#autopsy'
const contact = '#contact'

// Coordinates start where the Krishnachura flowers hang over the scene.
const petals = [38, 41, 44, 49, 51, 54, 42, 56, 47]

export default function Hero() {
  const scene = useRef(null)

  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.hero-copy > *', {
        opacity: 0, y: 20, stagger: 0.11, duration: 0.64, ease: 'power3.out'
      })
      gsap.from('.swoosh path', {
        strokeDashoffset: 1, duration: 0.75, delay: 0.3, ease: 'power2.out'
      })
      gsap.utils.toArray('.petal').forEach((petal, i) => {
        const drift = (i % 2 ? 1 : -1) * (30 + i * 6)
        gsap.to(petal, {
          keyframes: [
            { opacity: 0.9, x: drift, y: '5vh', rotation: 110, duration: 0.9 },
            { x: drift * 0.32, y: '17vh', rotation: 205, duration: 1 },
            { opacity: 0, x: drift * 1.35, y: '30vh', rotation: 365, duration: 1.45 }
          ],
          delay: i * 0.15, ease: 'none'
        })
      })
    })
    return () => media.revert()
  }, { scope: scene })

  return (
    <section ref={scene} className="hero" id="home" aria-labelledby="name">
      <div className="hero-art" aria-hidden="true">
<div className="kolkata-nature" aria-hidden="true">
  {Array.from({ length: 18 }, (_, i) => (
    <span
      key={i}
      className="falling-leaf"
      style={{
        left: `${30 + (i * 7 % 30)}%`,
        '--duration': `${7 + i % 6}s`,
        '--delay': `${-i * 1.3}s`,
        '--drift': `${(i % 2 ? 1 : -1) * (50 + i * 9)}px`,
        '--size': `${9 + i % 9}px`
      }}
    />
  ))}
  {Array.from({ length: 5 }, (_, i) => (
    <div
      key={i}
      className="flying-bird"
      style={{
        '--flight-time': `${15 + i * 2}s`,
        '--flight-delay': `${-i * 4}s`,
        top: `${12 + i * 5}%`
      }}
    >
      <svg viewBox="0 0 60 30">
        <path className="bird-left-wing"
          d="M30 18 Q13 -1 1 9 Q17 10 30 23 Z" />
        <path className="bird-right-wing"
          d="M30 18 Q47 -1 59 9 Q43 10 30 23 Z" />
        <ellipse cx="30" cy="19" rx="3" ry="5" />
      </svg>
    </div>
  ))}
</div>
        {petals.map(x => <i key={x} className="petal" style={{ left: x + '%' }} />)}
      </div>
      <header className="masthead">
        <a href="#home" className="monogram" aria-label="Oishi Paul home"><span className="bengali-mark">&#2448;</span></a>
        <nav aria-label="Main navigation">
          <a href={work}>Work</a>
          <a href="#about">About</a>
          <a href={contact}>Contact</a>
        </nav>
      </header>
      <div className="hero-copy">
        <h1 id="name">Oishi <em>Paul
          <svg className="swoosh" viewBox="0 0 320 35" aria-hidden="true">
            <path pathLength="1" strokeDasharray="1" d="M5 29Q171 -6 314 17Q252 11 192 26" />
          </svg>
        </em></h1>
        <p>Web Developer &amp; Visual Designer</p>
        <a className="work-link" href={work}>View my work</a>
      </div>
    </section>
  )
}
