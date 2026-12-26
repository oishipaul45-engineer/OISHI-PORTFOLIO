import { useLayoutEffect } from 'react'
import Hero from './sections/Hero.jsx'
import Work from './sections/Work.jsx'
import Personal from './sections/Personal.jsx'

export default function App() {
  // Honour a direct link to a stop after React has rendered the sections.
  useLayoutEffect(() => {
    const target = document.getElementById(location.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <main>
      <Hero />
      <Work />
      <Personal />
    </main>
  )
}
