import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import CloudBackground from "./components/ui/cloud-bg";
import Navbar from "./components/ui/navbar";
import HeroSection from "./components/sections/hero-section";
import EditorialScrollSection from "./components/sections/editorial-scroll-section";
import SkillsSection from "./components/sections/skills-section";
import ProjectsSection from "./components/sections/projects-section";
import SlideAboutSection from "./components/sections/slide-about-section";
import EducationSection from "./components/sections/education-section";
import ContactSection from "./components/sections/contact-section";
import SmoothScroll from "./components/ui/smooth-scroll";

function App() {
  const [loading, setLoading] = useState(true);
  const [isNight, setIsNight] = useState(false);

  useEffect(() => {
    // Increase delay slightly to allow the cinematic loading animation to play out
    const timer = setTimeout(() => setLoading(false), 2200); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Cinematic SAAVA Loading Screen */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0f16]"
          >
            <div className="relative flex flex-col items-center gap-10">
              <motion.div className="overflow-hidden">
                <motion.h1 
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1, ease: [0.25, 1, 0.5, 1] }}
                  className="text-5xl md:text-7xl font-black italic tracking-[0.2em] text-white drop-shadow-2xl"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  SAAVA
                </motion.h1>
              </motion.div>
              
              <div className="w-64 h-[2px] bg-white/10 overflow-hidden relative rounded-full">
                <motion.div 
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 1.8, ease: "easeInOut" }}
                  className="absolute inset-0 bg-white" 
                />
              </div>

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 1 }}
                className="text-[10px] font-bold tracking-[0.4em] text-white/40 uppercase"
              >
                Curating Experience
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SmoothScroll>
        <div className="relative min-h-screen w-full font-sans selection:bg-sky-200/60 bg-transparent text-white">
          {/* Animated Realistic Clouds Background */}
          <CloudBackground isNight={isNight} />

          {/* Theme Toggle Button */}
          <button
            onClick={() => setIsNight(!isNight)}
            className="fixed right-6 top-1/2 -translate-y-1/2 z-50 w-14 h-14 rounded-full border-2 border-white/40 bg-white/20 backdrop-blur-xl shadow-[0_0_30px_rgba(255,255,255,0.3)] flex items-center justify-center transition-all hover:bg-white/40 hover:scale-110 active:scale-95 group"
            aria-label="Toggle Theme"
          >
            <div className="relative w-5 h-5">
              <motion.div
                initial={false}
                animate={{ 
                  scale: isNight ? 0 : 1, 
                  opacity: isNight ? 0 : 1,
                  rotate: isNight ? 90 : 0
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <Sun className="w-5 h-5 text-sky-200 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] group-hover:text-yellow-200 transition-colors" />
              </motion.div>
              <motion.div
                initial={false}
                animate={{ 
                  scale: isNight ? 1 : 0, 
                  opacity: isNight ? 1 : 0,
                  rotate: isNight ? 0 : -90
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <Moon className="w-5 h-5 text-indigo-300 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] group-hover:text-indigo-200 transition-colors" />
              </motion.div>
            </div>
          </button>

        {/* Floating glass navbar */}
        <Navbar />

        {/* Page sections */}
        <main>
          <HeroSection />
          
          {/* Slide-based About Section */}
          <SlideAboutSection />

          {/* High-impact cinematic philosophy scroll */}
          <EditorialScrollSection />

          <SkillsSection />
          <ProjectsSection />
          <EducationSection />
          <ContactSection />
        </main>

        <footer className="text-center py-8 text-sm text-slate-400 font-medium">
          © {new Date().getFullYear()} Salwan Subair · Built with React, Tailwind & @paper-design/shaders
        </footer>
        </div>
      </SmoothScroll>
    </>
  );
}

export default App;
