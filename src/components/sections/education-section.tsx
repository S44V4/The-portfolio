import { motion } from "framer-motion";
import { GraduationCap, MapPin, CalendarDays, Award, Languages } from "lucide-react";
import StarBorder from "../ui/star-border";

const coursework = [
  "Data Structures & Algorithms",
  "Deep Learning",
  "Distributed Systems",
  "Computer Networks",
  "Database Systems",
  "Reinforcement Learning",
  "Computer Vision",
];

const certifications = [
  "Reinforcement Learning from Human Feedback (RLHF)",
  "Transformer Models with PyTorch",
  "Machine Learning and Deep Learning",
  "Python for Automation and Scripting (Pytest)",
];

const spokenLanguages = [
  { name: "English", level: "Fluent" },
  { name: "Malayalam", level: "Native" },
  { name: "Hindi", level: "Proficient" },
  { name: "Arabic", level: "Reading & Writing" },
];

const cardClass =
  "w-full h-full border border-white/20 bg-slate-900/40 backdrop-blur-2xl p-8 md:p-10 shadow-xl shadow-sky-900/10 relative overflow-hidden rounded-[inherit]";

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 40, damping: 20, mass: 1 } },
};

export default function EducationSection() {
  return (
    <section id="education" className="py-24 px-6 scroll-mt-20 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 40, damping: 20, mass: 1 }}
          className="text-center mb-14"
        >
          <p className="text-sm font-bold tracking-widest uppercase text-slate-300 mb-3 drop-shadow-sm">Education</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-md">
            Always learning.
          </h2>
          <p className="mt-4 text-lg text-slate-300 font-medium max-w-xl mx-auto drop-shadow-sm">
            A degree in AI & Data Science, backed by focused certifications.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
          className="grid grid-cols-1 lg:grid-cols-5 gap-6"
        >
          {/* Degree */}
          <motion.div variants={item} className="lg:col-span-3">
            <StarBorder as="div" color="rgba(56, 189, 248, 0.8)" thickness={2} className="rounded-3xl h-full">
              <div className={cardClass}>
                <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-sky-300/20 blur-[80px] pointer-events-none" />
                <div className="relative z-10 space-y-6">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center">
                    <GraduationCap className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight drop-shadow-md">
                      B.Tech in Artificial Intelligence and Data Science
                    </h3>
                    <p className="mt-2 text-lg text-sky-200 font-bold">Amrita Vishwa Vidyapeetham</p>
                  </div>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300 font-bold">
                    <span className="flex items-center gap-2">
                      <CalendarDays className="w-4 h-4" /> 2023 – 2027
                    </span>
                    <span className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" /> Kollam, Kerala, India
                    </span>
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-widest uppercase text-slate-400 mb-3">Relevant coursework</p>
                    <div className="flex flex-wrap gap-2">
                      {coursework.map((c) => (
                        <span
                          key={c}
                          className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm text-white font-bold"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </StarBorder>
          </motion.div>

          {/* Certifications + languages */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <motion.div variants={item} className="flex-1">
              <StarBorder as="div" color="rgba(129, 140, 248, 0.8)" thickness={2} className="rounded-3xl h-full">
                <div className={cardClass}>
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-5">
                      <Award className="w-5 h-5 text-indigo-200" />
                      <h3 className="text-sm font-bold tracking-widest uppercase text-slate-300">Certifications</h3>
                    </div>
                    <ul className="space-y-3">
                      {certifications.map((c) => (
                        <li key={c} className="flex gap-3 text-white font-semibold leading-snug">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-300 flex-shrink-0" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </StarBorder>
            </motion.div>

            <motion.div variants={item}>
              <StarBorder as="div" color="rgba(52, 211, 153, 0.8)" thickness={2} className="rounded-3xl h-full">
                <div className={cardClass}>
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-5">
                      <Languages className="w-5 h-5 text-emerald-200" />
                      <h3 className="text-sm font-bold tracking-widest uppercase text-slate-300">Languages</h3>
                    </div>
                    <dl className="grid grid-cols-2 gap-4">
                      {spokenLanguages.map((l) => (
                        <div key={l.name}>
                          <dt className="text-white font-bold">{l.name}</dt>
                          <dd className="text-sm text-slate-300 font-medium">{l.level}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </StarBorder>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
