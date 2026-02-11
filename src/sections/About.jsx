import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const RESUME_URL = "https://drive.google.com/file/d/1MXZALzHPcmFV0EJ8B75BEf29SFg4h9WR/view?usp=sharing";
const LINKEDIN_URL = "https://www.linkedin.com/in/bisrat-gulelat-220b0a3ab/";
const GITHUB_URL = "https://github.com/bisratG101";

export default function About() {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const socialLinks = [
    { href: GITHUB_URL, Icon: FaGithub, label: "GitHub" },
    { href: LINKEDIN_URL, Icon: FaLinkedin, label: "LinkedIn" },
    { href: "mailto:bisratgulelat@gmail.com", Icon: FaEnvelope, label: "Email" },
  ];

  return (
    <section id="about" className="py-24 px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex justify-center md:justify-start"
          >
            <img
              src="/profile.png"
              alt="Bisrat Gulelat"
              className="w-72 h-72 md:w-80 md:h-80 object-cover rounded-2xl shadow-xl shadow-black/30 hover:scale-105 transition-transform duration-300"
            />
          </motion.div>

          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              About Me
            </h2>
            <p className="text-slate-400 leading-relaxed mb-8 text-lg">
              Software Engineering student at Addis Ababa University with hands-on experience in full-stack development. I build scalable backend services using Node.js, Express, PostgreSQL, and MongoDB, and modern, responsive frontends using React and TypeScript. Passionate about turning complex problems into clean, production-ready solutions with real-world impact.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <button
                onClick={scrollToContact}
                className="px-6 py-3 bg-[#6366f1] text-white rounded-lg font-medium hover:shadow-lg hover:shadow-indigo-500/30 hover:scale-105 transition-all duration-300"
              >
                Get in touch
              </button>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-slate-600 text-slate-300 rounded-lg font-medium hover:border-[#6366f1] hover:text-[#6366f1] transition-all duration-300"
              >
                Resume
              </a>
            </div>

            <div className="flex gap-4">
              {socialLinks.map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-white/5 hover:bg-[#6366f1]/20 text-slate-400 hover:text-[#6366f1] transition-all duration-300"
                  aria-label={label}
                >
                  <Icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
