import { motion } from "framer-motion";
import ProjectExpandCards from "../ui/expand-cards";
import StarBorder from "../ui/star-border";

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-6 scroll-mt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 40, damping: 20, mass: 1 }}
          className="text-center mb-14"
        >
          <p className="text-sm font-bold tracking-widest uppercase text-slate-300 mb-3 drop-shadow-sm">Portfolio</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-md">
            Featured Work
          </h2>
          <p className="mt-4 text-lg text-slate-300 font-medium max-w-xl mx-auto drop-shadow-sm">
            Hover over a project to explore. From multimodal deep learning research to production data pipelines.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 40, damping: 20, mass: 1, delay: 0.2 }}
        >
          <ProjectExpandCards />
        </motion.div>

        {/* Bottom details grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
          }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
            <StarBorder
              as={motion.div}
              color="rgba(56, 189, 248, 0.8)"
              thickness={2}
              whileHover={{ y: -5 }}
              className="rounded-3xl h-full"
            >
              <div className="w-full h-full border border-white/20 bg-slate-900/40 backdrop-blur-2xl p-8 text-center shadow-xl shadow-sky-900/10 group relative overflow-hidden rounded-[inherit]">
                <div className="absolute inset-0 bg-gradient-to-tr from-sky-400/0 via-sky-400/0 to-sky-400/0 group-hover:from-white/10 group-hover:to-white/20 transition-colors duration-500" />
                <div className="relative z-10">
                  <p className="text-4xl font-black text-white mb-2 drop-shadow-md">5+</p>
                  <p className="text-sm text-slate-300 font-bold uppercase tracking-wide drop-shadow-sm">End-to-end systems shipped</p>
                </div>
              </div>
            </StarBorder>
          </motion.div>

          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
            <StarBorder
              as={motion.div}
              color="rgba(129, 140, 248, 0.8)"
              thickness={2}
              whileHover={{ y: -5 }}
              className="rounded-3xl h-full"
            >
              <div className="w-full h-full border border-white/20 bg-slate-900/40 backdrop-blur-2xl p-8 text-center shadow-xl shadow-sky-900/10 group relative overflow-hidden rounded-[inherit]">
                <div className="absolute inset-0 bg-gradient-to-tr from-indigo-400/0 via-indigo-400/0 to-indigo-400/0 group-hover:from-white/10 group-hover:to-white/20 transition-colors duration-500" />
                <div className="relative z-10">
                  <p className="text-4xl font-black text-white mb-2 drop-shadow-md">0.866</p>
                  <p className="text-sm text-slate-300 font-bold uppercase tracking-wide drop-shadow-sm">Best AUROC across ADR targets</p>
                </div>
              </div>
            </StarBorder>
          </motion.div>

          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
            <StarBorder
              as={motion.div}
              color="rgba(52, 211, 153, 0.8)"
              thickness={2}
              whileHover={{ y: -5 }}
              className="rounded-3xl h-full"
            >
              <div className="w-full h-full border border-white/20 bg-slate-900/40 backdrop-blur-2xl p-8 text-center shadow-xl shadow-sky-900/10 group relative overflow-hidden rounded-[inherit]">
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-400/0 via-emerald-400/0 to-emerald-400/0 group-hover:from-white/10 group-hover:to-white/20 transition-colors duration-500" />
                <div className="relative z-10">
                  <p className="text-4xl font-black text-white mb-2 drop-shadow-md">92%</p>
                  <p className="text-sm text-slate-300 font-bold uppercase tracking-wide drop-shadow-sm">NLP/NER clinical text accuracy</p>
                </div>
              </div>
            </StarBorder>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
