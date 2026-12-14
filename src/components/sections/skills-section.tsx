import { motion } from "framer-motion";
import { Brain, Database, Code2, Wrench, FlaskConical } from "lucide-react";

const allSkills = [
  { name: "Python", icon: <Code2 className="w-4 h-4" /> },
  { name: "C++", icon: <Code2 className="w-4 h-4" /> },
  { name: "JavaScript", icon: <Code2 className="w-4 h-4" /> },
  { name: "SQL", icon: <Code2 className="w-4 h-4" /> },
  { name: "PyTorch", icon: <Brain className="w-4 h-4" /> },
  { name: "TensorFlow", icon: <Brain className="w-4 h-4" /> },
  { name: "Scikit-learn", icon: <Brain className="w-4 h-4" /> },
  { name: "Transformers", icon: <Brain className="w-4 h-4" /> },
  { name: "CNNs", icon: <Brain className="w-4 h-4" /> },
  { name: "Apache Spark", icon: <Database className="w-4 h-4" /> },
  { name: "PostgreSQL", icon: <Database className="w-4 h-4" /> },
  { name: "Docker", icon: <Wrench className="w-4 h-4" /> },
  { name: "Kubernetes", icon: <Wrench className="w-4 h-4" /> },
  { name: "Azure", icon: <Wrench className="w-4 h-4" /> },
  { name: "Pytest", icon: <FlaskConical className="w-4 h-4" /> },
];

// Duplicate for smooth infinite scroll
const marquee1 = [...allSkills, ...allSkills, ...allSkills];
const marquee2 = [...allSkills].reverse();
const doubleMarquee2 = [...marquee2, ...marquee2, ...marquee2];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 40, damping: 20, mass: 1 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-bold tracking-widest uppercase text-slate-300 mb-3 drop-shadow-sm">Technical Arsenal</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-md">
            The full stack.
          </h2>
          <p className="mt-4 text-lg text-slate-300 font-medium max-w-xl mx-auto drop-shadow-sm">
            From low-level algorithms to distributed systems and production ML.
          </p>
        </motion.div>
      </div>

      <div className="relative flex flex-col gap-6 w-full -rotate-2 scale-105">
        {/* Marquee 1 (Right to Left) */}
        <div className="flex w-[200vw]">
          <motion.div
            className="flex gap-6 whitespace-nowrap"
            animate={{ x: ["0%", "-33.333%"] }}
            transition={{ ease: "linear", duration: 30, repeat: Infinity }}
          >
            {marquee1.map((skill, i) => (
              <div
                key={`m1-${i}`}
                className="flex items-center gap-2 px-6 py-4 rounded-full bg-slate-900/40 backdrop-blur-2xl border border-white/20 shadow-sm text-white font-bold text-lg whitespace-nowrap hover:bg-slate-900/60 hover:border-white/40 hover:scale-105 hover:shadow-sky-500/20 transition-all cursor-default"
              >
                <span className="text-slate-300">{skill.icon}</span>
                {skill.name}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Marquee 2 (Left to Right) */}
        <div className="flex w-[200vw] justify-end -ml-[100vw]">
          <motion.div
            className="flex gap-6 whitespace-nowrap"
            animate={{ x: ["-33.333%", "0%"] }}
            transition={{ ease: "linear", duration: 35, repeat: Infinity }}
          >
            {doubleMarquee2.map((skill, i) => (
              <div
                key={`m2-${i}`}
                className="flex items-center gap-2 px-6 py-4 rounded-full bg-slate-900/40 backdrop-blur-2xl border border-white/20 shadow-sm text-white font-bold text-lg whitespace-nowrap hover:bg-slate-900/60 hover:border-white/40 hover:scale-105 hover:shadow-sky-500/20 transition-all cursor-default"
              >
                <span className="text-slate-300">{skill.icon}</span>
                {skill.name}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
