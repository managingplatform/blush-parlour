import Footer from '../components/layout/Footer'
import Navbar from '../components/layout/Navbar'
import HeroSection from '../components/sections/HeroSection'
import IntroductionSection from '../components/sections/IntroductionSection'
import BridalPackagesSection from '../components/sections/BridalPackagesSection'
import OffersSection from '../components/sections/OffersSection'
import ServicesSection from '../components/sections/ServicesSection'
import PortfolioSection from '../components/sections/PortfolioSection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import TrustHighlightsSection from '../components/sections/TrustHighlightsSection'
import AppointmentEnquirySection from '../components/sections/AppointmentEnquirySection'

function HomePage() {
  return (
    <>
      <a
        className="sr-only z-50 rounded-control bg-action px-4 py-3 text-action-text focus:fixed focus:left-4 focus:top-4 focus:not-sr-only"
        href="#main-content"
      >
        Skip to main content
      </a>
      <Navbar />
      <main className="scroll-mt-24" id="main-content" tabIndex={-1}>
        <HeroSection />
        <IntroductionSection />
        <ServicesSection />
        <BridalPackagesSection />
        <OffersSection />
        <PortfolioSection />
        <TestimonialsSection />
        <TrustHighlightsSection />
        <AppointmentEnquirySection />
      </main>
      <Footer />
    </>
  )
}

export default HomePage
