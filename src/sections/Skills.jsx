import { motion } from "framer-motion";
import { skills } from "../data/skills";

export default function Skills() {
  return (
    <section className="py-24 px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto text-center"
      >
        <p className="font-mono text-sm text-[#6366f1] tracking-widest mb-2">
          TECHNICAL SKILLS
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Technologies and tools I work with
        </h2>
        <p className="text-slate-400 mb-16 max-w-xl mx-auto">
          A curated set of technologies I use to build production-ready applications
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="group p-6 rounded-xl bg-[#16161d] border border-slate-800 hover:border-[#6366f1]/50 hover:shadow-lg hover:shadow-indigo-500/10 flex flex-col items-center justify-center gap-3"
            >
              <skill.Icon className="w-12 h-12 text-slate-400 group-hover:text-[#6366f1] transition-colors duration-300" />
              <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
