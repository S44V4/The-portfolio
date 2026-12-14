import { ChevronDown, Mail } from "lucide-react";
import TextPressure from "../ui/text-pressure";
import TextType from "../ui/text-type";
import { GithubIcon, LinkedinIcon } from "../ui/icons";
import { motion, useTransform } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden flex flex-col items-center justify-end pb-24 md:pb-32">

      {/* ── Background Typography ───────────────────────────── */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[50vh] flex items-center justify-center pointer-events-none z-0 scale-[0.9] md:scale-100">
        <TextPressure
          text="SAAVA"
          fontFamily="Playfair Display"
          fontUrl="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap"
          flex={true}
          alpha={false}
          stroke={false}
          width={true}
          weight={true}
          italic={true}
          textColor="#ffffff"
          strokeColor="rgba(255,255,255,0.2)"
          minFontSize={60}
        />
      </div>

      {/* ── Foreground content ───────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 40, damping: 20, mass: 1, delay: 0.2 }}
        className="animated-element relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto space-y-7"
      >

        {/* Solid name + title */}
        <div className="space-y-2 z-20 relative flex flex-col items-center w-full">

          <div className="relative z-10 flex flex-col items-center justify-center gap-y-4 text-center w-full max-w-[95vw]">
            <p className="text-xl md:text-2xl font-black text-slate-800 tracking-wide drop-shadow-sm uppercase mb-4" style={{ letterSpacing: "0.25em" }}>
              DATA ANALYST
            </p>
          </div>
        </div>

        {/* Tagline pushed down below SAAVA */}
        <div className="mt-[10vh] text-slate-700 font-bold italic tracking-wide z-20 relative" style={{ fontSize: "clamp(16px, 2vw, 24px)", fontFamily: "'Playfair Display', serif" }}>
          <TextType 
            text="BE MORE, BE ELEGANT, BE YOURSELF"
            typingSpeed={60}
            loop={false}
            showCursor={true}
            cursorCharacter="|"
            cursorBlinkDuration={0.8}
          />
        </div>

        {/* CTAs */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.6 } }
          }}
          className="flex flex-wrap justify-center items-center gap-6 pt-4 z-20 relative"
        >
          <motion.a
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            href="https://linkedin.com/in/salwan-subair"
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 flex items-center justify-center rounded-full border-2 border-white/40 bg-white/10 backdrop-blur-md text-white hover:border-white hover:text-slate-900 hover:bg-white transition-all hover:-translate-y-0.5 shadow-lg"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="w-6 h-6" />
          </motion.a>
          <motion.a
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            href="https://github.com/S44V4"
            target="_blank"
            rel="noopener noreferrer"
            className="w-14 h-14 flex items-center justify-center rounded-full border-2 border-white/40 bg-white/10 backdrop-blur-md text-white hover:border-white hover:text-slate-900 hover:bg-white transition-all hover:-translate-y-0.5 shadow-lg"
            aria-label="GitHub"
          >
            <GithubIcon className="w-6 h-6" />
          </motion.a>
          <motion.a
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            href="mailto:salwansubair7@gmail.com"
            className="w-14 h-14 flex items-center justify-center rounded-full border-2 border-white/40 bg-white/10 backdrop-blur-md text-white hover:border-white hover:text-slate-900 hover:bg-white transition-all hover:-translate-y-0.5 shadow-lg"
            aria-label="Email"
          >
            <Mail className="w-6 h-6" />
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-sky-100 text-xs font-bold hover:text-white transition-colors drop-shadow-sm"
      >
        <span>Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
}
