import { motion } from "framer-motion";
import { Mail, Phone, MapPin, MessageCircle, Linkedin, Github } from "lucide-react";

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: "bisratgulelat@gmail.com",
    href: "mailto:bisratgulelat@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+251 918 873 328",
    href: "tel:+251918873328",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Addis Ababa, Ethiopia",
    href: null,
  },
  {
    icon: MessageCircle,
    label: "Telegram",
    value: "@Bisra5",
    href: "https://t.me/Bisra5",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/bisrat-gulelat",
    href: "https://www.linkedin.com/in/bisrat-gulelat-220b0a3ab/",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/bisratG101",
    href: "https://github.com/bisratG101",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Get In Touch
        </h2>
        <p className="text-slate-400 mb-16">
          I'm open to opportunities and collaborations. Reach out anytime.
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          {contactItems.map((item, i) => {
            const Icon = item.icon;
            const content = (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-4 p-6 rounded-xl bg-[#16161d] border border-slate-800 hover:border-[#6366f1]/50 transition-all group"
              >
                <div className="p-3 rounded-lg bg-[#6366f1]/20 text-[#6366f1] group-hover:bg-[#6366f1]/30 transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">
                    {item.label}
                  </p>
                  <p className="text-white font-medium">{item.value}</p>
                </div>
              </motion.div>
            );

            return item.href ? (
              <a key={item.label} href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}>
                {content}
              </a>
            ) : (
              <div key={item.label}>{content}</div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
