"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  Code2,
  Home,
  User,
  Cpu,
  Briefcase,
  FolderGit2,
  Mail,
  Github,
  Linkedin,
} from "lucide-react";

const navigation = [
  { name: "Home", href: "#home", icon: Home },
  { name: "About", href: "#about", icon: User },
  { name: "Skills", href: "#skills", icon: Cpu },
  { name: "Experience", href: "#experience", icon: Briefcase },
  { name: "Projects", href: "#projects", icon: FolderGit2 },
  { name: "Contact", href: "#contact", icon: Mail },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // 🔒 Stop background scroll
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "auto";
  }, [mobileMenuOpen]);

  // 🕵️ Active Section Detector
  useEffect(() => {
    const handleScroll = () => {
      const sections = navigation.map((nav) => nav.href.substring(1));

      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/10">
      {/* ================= DESKTOP NAV ================= */}
      <nav className="flex items-center justify-between px-6 py-5 lg:px-12">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold"
        >
          <Code2 className="h-7 w-7 text-primary" />
          <span className="text-gradient">Rizwan Zahid</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex gap-10">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-2 text-sm font-medium transition-all duration-300 ${activeSection === item.href.substring(1)
                  ? "text-primary scale-110"
                  : "text-white/70 hover:text-primary hover:scale-105"
                }`}
            >
              <item.icon className="h-4 w-4" />
              {item.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="lg:hidden text-white"
        >
          <Menu className="h-7 w-7" />
        </button>
      </nav>

      {/* ================= MOBILE FULLSCREEN MENU ================= */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[100] bg-slate-950/98 backdrop-blur-xl flex flex-col animate-fadeIn"
          role="dialog"
          aria-modal="true"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 text-lg font-bold"
            >
              <Code2 className="h-7 w-7 text-primary" />
              <span className="text-gradient">Rizwan Zahid</span>
            </Link>

            <button onClick={() => setMobileMenuOpen(false)}>
              <X className="h-8 w-8 text-white hover:text-primary transition" />
            </button>
          </div>

          {/* Links */}
          <div className="flex-1 flex flex-col justify-center gap-5 px-6">
            {navigation.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-4 rounded-2xl px-5 py-4 text-lg font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/5 hover:border-primary/50 transition-all duration-300 hover:scale-[1.02]"
                style={{
                  animation: `fadeSlideIn 0.3s ease forwards`,
                  animationDelay: `${index * 0.1}s`,
                  opacity: 0,
                }}
              >
                <div className="p-3 rounded-xl bg-primary/20">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                {item.name}
              </Link>
            ))}
          </div>

          {/* Footer */}
          <div className="px-6 py-8 flex flex-col items-center gap-4 border-t border-white/10 bg-black/20">
            <div className="flex gap-6">
              <a href="https://github.com/Developer-Rizwan-Zahid" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition">
                <Github className="h-6 w-6" />
              </a>
              <a href="https://linkedin.com/in/rizwanzahid123" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-blue-400 transition">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="mailto:rizwanzahid091@gmail.com" className="text-white/60 hover:text-red-400 transition">
                <Mail className="h-6 w-6" />
              </a>
            </div>
            <p className="text-sm text-white/40">
              © {new Date().getFullYear()} Rizwan Zahid
            </p>
          </div>
        </div>
      )}

      {/* Custom keyframes for animation */}
      <style jsx>{`
        @keyframes fadeSlideIn {
          0% {
            transform: translateY(20px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease forwards;
        }

        @keyframes fadeIn {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }
      `}</style>
    </header>
  );
}
