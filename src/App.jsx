import { lazy, Suspense, useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnnouncementBar } from './components/common/AnnouncementBar'
import { CustomCursor } from './components/common/CustomCursor'
import { Navbar } from './components/common/Navbar'
import { Footer } from './components/common/Footer'
import { Preloader } from './components/common/Preloader'
import { ResumeIntegrationModal } from './components/common/ResumeActionModal'
import { UxDinoGameModal } from './components/common/UxDinoGameModal'
import { ClickSpark, ScrollProgress, PageTransition } from './components/motion'
import { Home } from './pages/Home'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { useResumeDownload } from './hooks/useResumeDownload'
import { useTheme } from './hooks/useTheme'
import { ScrollTrigger } from './animations/gsapConfig'

const About = lazy(() =>
  import('./pages/About').then((m) => ({ default: m.About }))
)
const Projects = lazy(() =>
  import('./pages/Projects').then((m) => ({ default: m.Projects }))
)
const Resume = lazy(() =>
  import('./pages/Resume').then((m) => ({ default: m.Resume }))
)
const CareerConnectAi = lazy(() =>
  import('./pages/case-studies/CareerConnectAi').then((m) => ({
    default: m.CareerConnectAi,
  }))
)
const SanTechnovationRedesign = lazy(() =>
  import('./pages/case-studies/SanTechnovationRedesign').then((m) => ({
    default: m.SanTechnovationRedesign,
  }))
)
const VplsWebsiteDesign = lazy(() =>
  import('./pages/case-studies/VplsWebsiteDesign').then((m) => ({
    default: m.VplsWebsiteDesign,
  }))
)
const MobileMotorControllerApp = lazy(() =>
  import('./pages/case-studies/MobileMotorControllerApp').then((m) => ({
    default: m.MobileMotorControllerApp,
  }))
)
const SanLmsLandingPage = lazy(() =>
  import('./pages/case-studies/SanLmsLandingPage').then((m) => ({
    default: m.SanLmsLandingPage,
  }))
)
const CareerConnectIdentity = lazy(() =>
  import('./pages/case-studies/CareerConnectIdentity').then((m) => ({
    default: m.CareerConnectIdentity,
  }))
)
const SunGroupHeroRedesign = lazy(() =>
  import('./pages/case-studies/SunGroupHeroRedesign').then((m) => ({
    default: m.SunGroupHeroRedesign,
  }))
)
const AmazonOutForDeliveryRedesign = lazy(() =>
  import('./pages/case-studies/AmazonOutForDeliveryRedesign').then((m) => ({
    default: m.AmazonOutForDeliveryRedesign,
  }))
)
const WorldCon27 = lazy(() =>
  import('./pages/case-studies/WorldCon27').then((m) => ({
    default: m.WorldCon27,
  }))
)
const Contact = lazy(() =>
  import('./pages/Contact').then((m) => ({ default: m.Contact }))
)
const NotFound = lazy(() =>
  import('./pages/NotFound').then((m) => ({ default: m.NotFound }))
)

function AppShell() {
  const location = useLocation()
  const [gameOpen, setGameOpen] = useState(false)
  const { modalOpen, closeModal, handleDownloadResume } = useResumeDownload()
  const { theme, toggleTheme } = useTheme()

  useSmoothScroll()

  useEffect(() => {
    if (!location.hash) {
      if (window.__portfolioLenis) {
        window.__portfolioLenis.scrollTo(0, { immediate: true })
      } else {
        window.scrollTo(0, 0)
      }
    }
    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 100)
    return () => clearTimeout(timer)
  }, [location.pathname, location.hash])

  const getAnnouncementVariant = () => {
    if (location.pathname.startsWith('/about')) return 'about'
    if (location.pathname.startsWith('/projects')) return 'projects'
    if (location.pathname.startsWith('/resume')) return 'resume'
    if (location.pathname.startsWith('/contact')) return 'contact'
    return 'home'
  }

  const isProjectsDetail = location.pathname.startsWith('/projects/')

  return (
    <div className="min-h-screen flex flex-col bg-[#0E100F] text-[#FFFCE1]">
      <ScrollProgress />
      <Preloader />
      <CustomCursor />
      <ClickSpark />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-[#0AE448] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#0E100F]"
      >
        Skip to content
      </a>

      <AnnouncementBar
        variant={getAnnouncementVariant()}
        gameOpen={gameOpen}
        onToggleGame={() => setGameOpen((prev) => !prev)}
      />
      <Navbar forceProjectsActive={isProjectsDetail} theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content" className="flex-1 flex flex-col">
        <PageTransition>
          <Suspense
            fallback={
              <div className="portfolio-container py-24 text-center text-sm text-[#BBBAA6]">
                Loading...
              </div>
            }
          >
            <Routes>
              <Route
                path="/"
                element={<Home onDownloadResume={handleDownloadResume} />}
              />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route
                path="/projects/careerconnect-ai"
                element={<CareerConnectAi />}
              />
              <Route
                path="/projects/san-technovation-website-redesign"
                element={<SanTechnovationRedesign />}
              />
              <Route
                path="/projects/san-technovation"
                element={<SanTechnovationRedesign />}
              />
              <Route
                path="/projects/vpls-website-design"
                element={<VplsWebsiteDesign />}
              />
              <Route
                path="/projects/mobile-motor-controller-app"
                element={<MobileMotorControllerApp />}
              />
              <Route
                path="/projects/san-lms-landing-page"
                element={<SanLmsLandingPage />}
              />
              <Route
                path="/projects/careerconnect-ai-logo-identity"
                element={<CareerConnectIdentity />}
              />
              <Route
                path="/projects/sun-group-hero-section-redesign"
                element={<SunGroupHeroRedesign />}
              />
              <Route
                path="/projects/amazon-out-for-delivery-ux-redesign"
                element={<AmazonOutForDeliveryRedesign />}
              />
              <Route path="/projects/worldcon27" element={<WorldCon27 />} />
              <Route
                path="/resume"
                element={<Resume onDownloadResume={handleDownloadResume} />}
              />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </PageTransition>
      </main>

      <Footer />

      <ResumeIntegrationModal open={modalOpen} onClose={closeModal} />
      <UxDinoGameModal open={gameOpen} onClose={() => setGameOpen(false)} />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}
