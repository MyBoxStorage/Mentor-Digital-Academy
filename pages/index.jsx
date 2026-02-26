import DemoBanner from '../components/layout/DemoBanner'
import ProgressSidebar from '../components/layout/ProgressSidebar'
import FloatingCTA from '../components/layout/FloatingCTA'
import Hero from '../components/sections/Hero'
import Authority from '../components/sections/Authority'
import Instructors from '../components/sections/Instructors'
import Modules from '../components/sections/Modules'
import Testimonials from '../components/sections/Testimonials'
import ForWho from '../components/sections/ForWho'
import Pricing from '../components/sections/Pricing'
import Guarantee from '../components/sections/Guarantee'
import FAQ from '../components/sections/FAQ'
import FinalCTA from '../components/sections/FinalCTA'
import Footer from '../components/sections/Footer'

export default function Home() {
  return (
    <>
      <DemoBanner />
      <ProgressSidebar />
      <FloatingCTA />
      
      <main className="relative">
        <Hero />
        <Authority />
        <Instructors />
        <Modules />
        <Testimonials />
        <ForWho />
        <Pricing />
        <Guarantee />
        <FAQ />
        <FinalCTA />
      </main>
      
      <Footer />
    </>
  )
}
