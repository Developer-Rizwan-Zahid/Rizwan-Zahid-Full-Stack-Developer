"use client";

import { motion } from "framer-motion";
import AboutAnimation from "./ui/AboutAnimation";

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* LEFT SIDE — ANIMATION (Previously Text) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2 flex justify-center lg:justify-start"
          >
            <div className="w-[80%] max-w-[500px] relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-secondary/20 blur-[80px] -z-10 rounded-full" />
              <AboutAnimation className="w-full h-auto" />
            </div>
          </motion.div>

          {/* RIGHT SIDE — TEXT (Previously Animation) */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                About Me
              </h2>
              <p className="mt-4 text-lg leading-8 text-muted-foreground">
                I am a passionate <strong className="text-foreground">Full‑Stack Engineer</strong>
                with hands‑on experience in <strong className="text-foreground">MERN stack and .NET 8</strong>,
                focused on building <strong className="text-foreground">scalable, secure, and performance‑driven applications</strong>.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 space-y-4 text-base leading-7 text-muted-foreground"
            >
              <p>
                My work spans frontend development with <strong className="text-foreground">Next.js and Tailwind CSS</strong>,
                backend systems using <strong className="text-foreground">Node.js, .NET 8, and FastAPI</strong>,
                and real‑time solutions powered by <strong className="text-foreground">SignalR and WebSockets</strong>.
              </p>
              <p>
                I also work with <strong className="text-foreground">AI/NLP technologies</strong> to deliver intelligent features
                such as automated meeting summaries, smart notifications, and actionable insights.
                I enjoy designing clean architectures, writing maintainable code, and delivering end‑to‑end solutions that solve real business problems.
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
