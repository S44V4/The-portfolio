import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

function EditorialItem({ title, description }: { title: string, description: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  
  // Track this specific item's position in the viewport natively
  const { scrollYProgress } = useScroll({
    target: ref,
    // 0 = top of item hits bottom of viewport
    // 1 = bottom of item hits top of viewport
    offset: ["start end", "end start"]
  });

  // Center of screen is exactly at 0.5
  // Broadened the ranges to create a seamless, overlapping crossfade between sections
  const opacity = useTransform(scrollYProgress, [0.2, 0.45, 0.55, 0.8], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0.9, 1, 1.15]);
  const blur = useTransform(scrollYProgress, [0.2, 0.45, 0.55, 0.8], ["blur(20px)", "blur(0px)", "blur(0px)", "blur(20px)"]);
  const y = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [60, 0, -60]); // Subtle parallax on top of native scroll

  const titleStyle = { 
    fontFamily: '"Impact", "Anton", "Oswald", sans-serif',
    fontSize: "clamp(80px, 18vw, 250px)",
    fontWeight: 900,
    textShadow: "0px 10px 30px rgba(0,0,0,0.1)"
  };

  return (
    <div ref={ref} className="h-screen w-full flex items-center justify-center">
      <motion.div 
        style={{ opacity, scale, filter: blur, y }}
        className="flex flex-col items-center justify-center text-center px-4 w-full"
      >
        <h2 className="uppercase text-white leading-none tracking-tight m-0 p-0" style={titleStyle}>{title}</h2>
        <p className="text-base md:text-2xl text-white/90 font-medium max-w-4xl mx-auto mt-6 md:mt-10 leading-relaxed md:leading-loose px-2 md:px-6">
          {description}
        </p>
      </motion.div>
    </div>
  );
}

export default function EditorialScrollSection() {
  return (
    <section className="relative w-full z-20 flex flex-col">
      <EditorialItem 
        title="RESEARCH" 
        description={
          <>Building multimodal deep learning frameworks for seizure onset zone localization.<br className="hidden md:block"/> CNN-Transformer hybrids, iEEG + fMRI fusion.</>
        } 
      />
      <EditorialItem 
        title="BUILD" 
        description={
          <>Founder of <span className="font-extrabold text-white">Dop</span> — an AI-driven adverse drug reaction prediction platform.<br className="hidden md:block"/> AUROC 0.866 across 31 ADR targets.</>
        } 
      />
      <EditorialItem 
        title="SHIP" 
        description={
          <>From academic papers to YC applications to live products.<br className="hidden md:block"/> Turning models into impact.</>
        } 
      />
    </section>
  );
}
