"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "Dop — ADR Prediction",
    subtitle: "AI Startup · Y Combinator Applied",
    tags: ["XGBoost", "NLP/NER", "FDA FAERS"],
    stat: "AUROC 0.866",
    accent: "#0EA5E9",
    image:
      "https://images.unsplash.com/photo-1628771065518-0d82f1938462?q=80&w=1600&auto=format&fit=crop",
    video: "/DOP.mp4",
  },
  {
    id: 2,
    title: "Seizure Onset Zone Localization",
    subtitle: "Deep Learning Research · Publication",
    tags: ["PyTorch", "CNN-Transformer", "GAT"],
    stat: "AUC 1.000 (GAT)",
    accent: "#8B5CF6",
    image:
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Breast Cancer Classification",
    subtitle: "Hybrid Radiomics + Deep Features",
    tags: ["DenseNet121", "PCA", "Transformers"],
    stat: "BreakHis 400×",
    accent: "#F43F5E",
    image:
      "https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Big Data Retail Analytics",
    subtitle: "End-to-end Spark Pipeline",
    tags: ["Apache Spark", "PostgreSQL", "ALS"],
    stat: "Large-scale EDA",
    accent: "#10B981",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Inverse Kinematics Solver",
    subtitle: "3R Planar Robot Arm · Simulation",
    tags: ["MATLAB", "CoppeliaSim", "Pytest"],
    stat: "Closed-form IK",
    accent: "#F59E0B",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1600&auto=format&fit=crop",
  },
];

const ProjectExpandCards = () => {
  const [expandedIndex, setExpandedIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  // Scroll to close effect
  useEffect(() => {
    if (!selectedProject) return;
    
    let startScrollY = window.scrollY;

    const handleScroll = () => {
      if (Math.abs(window.scrollY - startScrollY) > 50) {
        setSelectedProject(null);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", handleScroll, { passive: true });
    window.addEventListener("touchmove", handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", handleScroll);
      window.removeEventListener("touchmove", handleScroll);
    };
  }, [selectedProject]);

  return (
    <div className="w-full relative min-h-[480px]">
      {/* GRID VIEW */}
      <div 
        className={`w-full transition-all duration-500 ease-in-out ${
          selectedProject ? "opacity-0 pointer-events-none absolute top-0" : "opacity-100 relative"
        }`}
      >
        {/* Desktop: horizontal expand */}
        <div className="hidden lg:flex items-stretch gap-2 w-full h-[480px]">
          {projects.map((project, idx) => {
            const isExpanded = idx === expandedIndex;
            return (
              <motion.div
                layoutId={`project-${project.id}`}
                key={project.id}
                className="relative cursor-pointer overflow-hidden rounded-3xl transition-all duration-500 ease-in-out flex-shrink-0 group"
                style={{
                  width: isExpanded ? "42%" : "calc((58% - 32px) / 4)",
                  minWidth: isExpanded ? "360px" : "72px",
                }}
                onMouseEnter={() => setExpandedIndex(idx)}
                onClick={() => setSelectedProject(project)}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div
                  className="absolute bottom-0 left-0 right-0 h-1 transition-all duration-500"
                  style={{ backgroundColor: project.accent }}
                />
                {!isExpanded && (
                  <div className="absolute inset-0 flex items-end justify-center pb-8 pointer-events-none">
                    <p
                      className="text-white/80 text-xs font-bold tracking-widest uppercase"
                      style={{ writingMode: "vertical-rl", textOrientation: "mixed", transform: "rotate(180deg)" }}
                    >
                      {project.title}
                    </p>
                  </div>
                )}
                {isExpanded && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute bottom-0 left-0 right-0 p-7"
                  >
                    <div
                      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold mb-3 text-white"
                      style={{ backgroundColor: project.accent + "CC" }}
                    >
                      {project.stat}
                    </div>
                    <h3 className="text-white font-black text-xl leading-tight mb-1">{project.title}</h3>
                    <p className="text-white/60 text-sm mb-4">{project.subtitle}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white/10 text-white/80 border border-white/20 backdrop-blur-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Mobile: stacked cards */}
        <div className="flex flex-col gap-4 lg:hidden">
          {projects.map((project, idx) => {
            const isExpanded = idx === expandedIndex;
            return (
              <motion.div
                layoutId={`project-mobile-${project.id}`}
                key={project.id}
                className="relative cursor-pointer overflow-hidden rounded-2xl transition-all duration-500 ease-in-out"
                style={{ height: isExpanded ? "280px" : "72px" }}
                onClick={() => {
                  setExpandedIndex(idx);
                  if (isExpanded) setSelectedProject(project);
                }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div
                  className="absolute bottom-0 left-0 right-0 h-1"
                  style={{ backgroundColor: project.accent }}
                />
                {!isExpanded && (
                  <div className="absolute inset-0 flex items-center px-5 pointer-events-none">
                    <p className="text-white font-bold text-sm">{project.title}</p>
                  </div>
                )}
                {isExpanded && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute bottom-0 left-0 right-0 p-5 pointer-events-none"
                  >
                    <div
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold mb-2 text-white"
                      style={{ backgroundColor: project.accent + "CC" }}
                    >
                      {project.stat}
                    </div>
                    <h3 className="text-white font-black text-lg leading-tight mb-1">{project.title}</h3>
                    <p className="text-white/60 text-xs mb-3">{project.subtitle}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/10 text-white/80 border border-white/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* EXPANDED INLINE VIEW */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            layoutId={typeof window !== 'undefined' && window.innerWidth >= 1024 ? `project-${selectedProject.id}` : `project-mobile-${selectedProject.id}`}
            className="relative w-full h-auto min-h-[95vh] bg-slate-900/10 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row pointer-events-auto"
          >
            {/* Close Button */}
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 lg:top-6 lg:right-6 z-50 w-10 h-10 rounded-full bg-black/50 border border-white/20 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
            >
              ✕
            </button>

            {/* Project Media - Full Width */}
            <div className="w-full h-full min-h-[80vh] relative flex items-center justify-center">
              {/* @ts-ignore */}
              {selectedProject.video ? (
                <div className="w-full h-full p-8 md:p-16 lg:p-24 flex items-center justify-center relative z-10">
                  {/* @ts-ignore */}
                  <video 
                    src={selectedProject.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="max-w-full max-h-[75vh] w-auto h-auto rounded-3xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10 object-contain bg-slate-950"
                  />
                </div>
              ) : (
                <div className="w-full h-full p-8 md:p-16 lg:p-24 flex items-center justify-center relative z-10">
                  <img 
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="max-w-full max-h-[75vh] w-auto h-auto rounded-3xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10 object-contain bg-slate-950"
                  />
                </div>
              )}
              
              {/* Subtle gradient at the bottom so it's not totally raw */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none z-0" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectExpandCards;
