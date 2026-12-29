import { lazy, Suspense } from 'react'
import { MotionConfig } from 'framer-motion'
import { site } from './data/siteContent'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import PlatformFeatures from './sections/PlatformFeatures'
import UniquenessPillars from './sections/UniquenessPillars'
import Pipeline from './sections/Pipeline'
import LabPreview from './sections/LabPreview'
import PolyglotArchitecture from './sections/PolyglotArchitecture'
import Comparison from './sections/Comparison'
import Roadmap from './sections/Roadmap'
import AboutTeam from './sections/AboutTeam'
import EarlyAccess from './sections/EarlyAccess'
import Footer from './sections/Footer'
import { SceneBoundary } from './components/TopologyDeck'
const SocTopology3D = lazy(() => import('./components/SocTopology3D'))

function Scene(props) {
  return (
    <SceneBoundary {...props}>
      <Suspense fallback={<div className="radar-placeholder" />}>
        <SocTopology3D {...props} />
      </Suspense>
    </SceneBoundary>
  )
}
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#platform" className="skip">
        {site.skip}
      </a>
      <Navbar />
      <main>
        <Hero Scene={Scene} />
        <PlatformFeatures />
        <UniquenessPillars />
        <Pipeline />
        <LabPreview />
        <PolyglotArchitecture />
        <Comparison />
        <Roadmap />
        <AboutTeam />
        <EarlyAccess />
      </main>
      <Footer />
    </MotionConfig>
  )
}
