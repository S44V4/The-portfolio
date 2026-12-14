"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const slides = [
  "/slides/1.png",
  "/slides/slide-2.png",
  "/slides/slide-3.png",
];

export default function SlideAboutSection() {
  const containerRef = useRef<HTMLElement>(null);
  
  // Track scroll progress through this massive section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Calculate the horizontal translation based on scroll progress.
  const x = useTransform(
    scrollYProgress, 
    [0, 1], 
    ["0%", `-${(slides.length - 1) * (100 / slides.length)}%`]
  );

  return (
    <section 
      id="about"
      ref={containerRef} 
      className="relative w-full" 
      // 100vh per slide gives a 1:1 scroll ratio for horizontal panning
      style={{ height: `${slides.length * 100}vh` }}
    >
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center bg-transparent pointer-events-none">
        
        {/* The horizontally panning track */}
        <motion.div 
          className="animated-element flex h-full"
          style={{ 
            width: `${slides.length * 100}vw`,
            x
          }}
        >
          {/* Render each slide side-by-side with whileInView animations */}
          {slides.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0.3, scale: 0.9, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              viewport={{ amount: 0.4 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="w-screen h-screen flex flex-shrink-0 items-center justify-center p-6 md:p-12 lg:p-20 pointer-events-auto"
            >
              <img
                src={src}
                alt={`About Slide ${index + 1}`}
                className="max-w-full max-h-full w-auto h-auto rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] ring-1 ring-black/10 object-contain bg-white"
              />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
