import { FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-slate-800">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Bisrat Gulelat
        </p>
        <a
          href="https://github.com/bisratG101"
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-lg text-slate-500 hover:text-[#6366f1] hover:bg-white/5 transition-all"
          aria-label="GitHub"
        >
          <FaGithub className="w-6 h-6" />
        </a>
      </div>
    </footer>
  );
}
