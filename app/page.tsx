import LoadingScreen from '@/components/LoadingScreen'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Integrations from '@/components/Integrations'
import Services from '@/components/Services'
import HowItWorks from '@/components/HowItWorks'
import Capabilities from '@/components/Capabilities' // New component
import FAQ from '@/components/FAQ'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import CookieBanner from '@/components/CookieBanner'

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <Header />
      
      <main>
        <Hero />
        <Integrations />
        <Services />
        <HowItWorks />
        <Capabilities />
        <FAQ />
        <Contact />
      </main>
      
      <Footer />
      <CookieBanner />
    </>
  )
}