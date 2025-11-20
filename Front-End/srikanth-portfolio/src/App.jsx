import Header from './Component/Header/Header';
import HeroSection from './Component/HeroSection/HeroSection';
import AboutSection from './Component/AboutSection/AboutSection';
import SkillsSection from './Component/SkillsSection/SkillsSection';
import ProjectsSection from './Component/ProjectsSection/ProjectSection';
import ContactSection from './Component/ContactSection/ContactSection';
import Footer from './Component/Footer/Footer';
import AnimatedBackground from './Component/AnimatedBackground/AnimatedBackground';
import './index.css';
function App() {
  

  return (
    <>
      <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <AnimatedBackground />
      <Header />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
      
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fade-in-out {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; }
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        
        .animate-slide-up {
          animation: slide-up 1s ease-out;
        }
        
        .delay-200 {
          animation-delay: 0.2s;
        }
        
        .delay-300 {
          animation-delay: 0.3s;
        }
        
        .animate-fade-in-out {
          animation: fade-in-out 3s ease-in-out infinite;
        }
      `}</style>
    </div>
    </>
  )
}

export default App
