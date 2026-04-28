import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import FeatureCards from './components/FeatureCards'
import StatsSection from './components/StatsSection'
import CategorySection from './components/CategorySection'

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-100 p-6 font-sans">
      {/* min-h-screen bg-neutral-100 p-6 font-sans */}
      <div className="max-w-5xl mx-auto space-y-6">
        {/* max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-6 space-y-6 */}
        <Navbar />
        <HeroSection />
        <AboutSection />
        <FeatureCards />
        <StatsSection />
        <CategorySection />
      </div>
    </div>
  )
}