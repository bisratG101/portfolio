import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { projects } from "../data/projects";
import ProjectModal from "../components/ProjectModal";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const statusColors = {
    emerald: "bg-emerald-500/20 text-emerald-400",
    blue: "bg-blue-500/20 text-blue-400",
    amber: "bg-amber-500/20 text-amber-400",
  };

  return (
    <section id="projects" className="py-24 px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        <p className="font-mono text-sm text-[#6366f1] tracking-widest mb-2 text-center">
          PROJECTS
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-16 text-center">
          What I've Built
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => {
            const statusClass = statusColors[project.statusColor] || statusColors.emerald;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group p-6 rounded-2xl bg-[#16161d] border border-slate-800 hover:border-[#6366f1]/50 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-[#6366f1] transition-colors">
                    {project.name}
                  </h3>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${statusClass}`}
                  >
                    {project.status}
                  </span>
                </div>

                <p className="text-slate-400 mb-4 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded bg-white/5 text-slate-400 text-xs"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg bg-white/5 hover:bg-[#6366f1]/20 text-slate-400 hover:text-[#6366f1] transition-all"
                    aria-label="GitHub"
                  >
                    <FaGithub className="w-5 h-5" />
                  </a>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="px-4 py-2.5 rounded-lg bg-[#6366f1] text-white text-sm font-medium hover:shadow-lg hover:shadow-indigo-500/30 transition-all"
                  >
                    Details
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
