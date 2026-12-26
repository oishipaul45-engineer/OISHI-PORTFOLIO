import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { projects, githubProfile } from '../data/projects.js'
import Tram from '../components/Tram.jsx'
import '../styles/work.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)
const number = index => String(index + 1).padStart(2, '0')

function Route({ active }) {
  const index = useRef(null)
  const next = projects[active + 1]
  return (
    <nav className="route" aria-label="Project navigation">
      <a className="monogram" href="#home" aria-label="Oishi Paul home"><span className="bengali-mark">&#2448;</span></a>
      <button className="index-trigger" onClick={() => index.current.showModal()} aria-haspopup="dialog">
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" stroke="currentColor" strokeWidth="1.8">
          <path d="M1 3h2m3 0h11M1 9h2m3 0h11M1 15h2m3 0h11"/>
        </svg>
        Projects
      </button>
      <div className="rail" style={{ '--progress': active / (projects.length - 1) }}>
        <Tram />
        {projects.map((p,i) => (
          <a key={p.id} className="station" href={'#' + p.id} aria-label={p.name}
            aria-current={active === i ? 'location' : undefined} data-name={p.name} />
        ))}
      </div>
      <span className="count" aria-label="Project number">{number(active)} / {projects.length}</span>
      <a className="next" href={next ? '#' + next.id : '#about'}
        aria-label={next ? 'Next project, ' + next.name : 'About Oishi'}>{next ? 'Next' : 'About'}</a>

      <dialog ref={index} className="directory" aria-labelledby="directory-title"
        onClick={event => { if (event.target === index.current) index.current.close() }}>
        <div className="index-inside">
          <header><h2 id="directory-title">Projects</h2>
            <button aria-label="Close project list" onClick={() => index.current.close()}>×</button>
          </header>
          {projects.map((p,i) => (
            <a key={p.id} href={'#' + p.id} onClick={() => index.current.close()}
              aria-current={active === i ? 'location' : undefined}>
              <span>{number(i)}</span>
              <strong>{p.name}</strong>
              <span>{p.location}</span>
            </a>
          ))}
        </div>
      </dialog>
    </nav>
  )
}

function Stop({ project: p, position }) {
  const titleId = p.id + '-name'
  return (
    <section className="stop" id={p.id} aria-labelledby={titleId}
      style={{ '--stock': p.paper, '--accent': p.accent, '--print': p.ink || '#211810', '--size': p.size + 'cqi' }}>
      <div className="spread">
        <div className="copy">
          <div className="stop-label">
            <svg width="18" height="21" viewBox="0 0 18 21" aria-hidden="true" fill="currentColor">
              <path fillRule="evenodd" d="M9 20S1 12.4 1 8.6a8 8 0 0 1 16 0C17 12.4 9 20 9 20ZM9 5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/>
            </svg>
            {p.location}
          </div>
          <h2 id={titleId}>{p.name}</h2>
          <h3>{p.purpose}</h3>
          <p className="narrative">{p.text}</p>
          <ul className="topics" aria-label="Tools and topics">
            {p.topics.map(topic => <li key={topic}>{topic}</li>)}
          </ul>
          <div className="links">
            {p.demo && <a className="action" href={p.demo} target="_blank" rel="noreferrer"
              aria-label={'Open ' + p.name + ' live demo'}>Live demo</a>}
            <a className={p.demo ? 'action outline' : 'action'}
              href={githubProfile + '/' + p.repo} target="_blank" rel="noreferrer"
              aria-label={'View ' + p.name + ' on GitHub'}>View on GitHub</a>
          </div>
        </div>
        <figure className="project-postcard">
          <div className="mount">
            <img src={import.meta.env.BASE_URL + 'images/stops/' + p.id + '.webp'}
              alt={p.art} loading={position < 2 ? 'eager' : 'lazy'} width="620" height="620" />
            <figcaption>
              <span>Kolkata</span>
              <span className="ticket-line" />
              <span>{p.location}</span>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  )
}

export default function Work() {
  const work = useRef(null)
  const [active, setActive] = useState(0)

  useGSAP(() => {
    const stops = [...work.current.querySelectorAll('.stop')]
    const media = gsap.matchMedia()

    stops.forEach((stop, i) => {
      ScrollTrigger.create({
        trigger: stop, start: 'top center', end: 'bottom center',
        onEnter: () => setActive(i), onEnterBack: () => setActive(i),
        onRefresh: self => { if (self.isActive) setActive(i) }
      })
    })

    media.add('(prefers-reduced-motion: no-preference)', () => {
      stops.forEach(stop => {
        const frame = stop.querySelector('.project-postcard')
        gsap.from(frame, {
          y: 38, rotation: -3, ease: 'power1.out',
          scrollTrigger: { trigger: stop, start: 'top bottom', end: 'top 21%', scrub: 0.35 }
        })
        gsap.from(stop.querySelectorAll('.copy > *'), {
          y: 18, stagger: .055, duration: .57, ease: 'power2.out',
          scrollTrigger: { trigger: stop, start: 'top 85%', once: true }
        })
      })
    })
    return () => media.revert()
  }, { scope: work })

  return (
    <div className="work" ref={work} id="work">
      <Route active={active} />
      {projects.map((p, i) => <Stop key={p.id} project={p} position={i} />)}
    </div>
  )
}
