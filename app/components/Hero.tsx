"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, FileDown, Mail } from "lucide-react";
import DecryptedText from "./ui/DecryptedText";
import HeroBackground from "./ui/HeroBackground";

// Lottie (client-only)
const Animation = dynamic(() => import("./ui/Animation"), {

});

export default function Hero() {
    return (
        <section
            id="home"
            className="relative flex min-h-screen items-center overflow-hidden py-20 sm:py-32 lg:pb-32 xl:pb-36"
        >
            <HeroBackground />
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">

                {/* MAIN LAYOUT */}
                <div className="flex flex-col-reverse lg:flex-row items-center gap-8 lg:gap-12">

                    {/* LEFT SIDE — TEXT */}
                    <div className="w-full lg:w-1/2 text-center lg:text-left">

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
                                <span className="block">Hi, I'm</span>
                                <DecryptedText
                                    text="Rizwan Zahid"
                                    speed={100}
                                    maxIterations={20}
                                    className="text-gradient mt-2 block"
                                    revealDirection="center"
                                />
                            </h1>

                            <p className="mt-4 text-xl font-semibold text-muted-foreground">
                                Full-Stack Engineer | MERN & .NET 8 Specialist
                            </p>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="mt-6 text-lg leading-8 text-muted-foreground"
                        >
                            I build scalable, high-performance web applications using{" "}
                            <strong className="text-foreground">
                                Next.js, MERN stack, .NET 8
                            </strong>{" "}
                            and{" "}
                            <strong className="text-foreground">
                                AI/NLP technologies
                            </strong>
                            .
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="mt-4 text-sm text-muted-foreground"
                        >
                            📍 Lahore, Pakistan
                        </motion.div>

                        {/* BUTTONS */}
                        <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start">
                            <Link
                                href="#projects"
                                className="group relative inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 hover:bg-primary/90 hover:shadow-primary/40 transition-all hover:-translate-y-1"
                            >
                                View Projects
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Link>

                            <a
                                href="/resume/Rizwan_Zahid.pdf"
                                download="Rizwan_Zahid_Resume.pdf"
                                className="group inline-flex items-center gap-2 rounded-full bg-white/5 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/10 hover:bg-white/10 hover:ring-white/20 transition-all hover:-translate-y-1"
                            >
                                Download Resume
                                <FileDown className="h-4 w-4 text-primary group-hover:text-secondary transition-colors" />
                            </a>

                            <Link
                                href="#contact"
                                className="group inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-muted-foreground hover:bg-white/5 hover:text-white transition-all hover:-translate-y-1"
                            >
                                Contact Me
                                <Mail className="h-4 w-4 transition-transform group-hover:scale-110" />
                            </Link>
                        </div>
                    </div>

                    {/* RIGHT SIDE — ANIMATION */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex justify-center lg:justify-end w-full lg:w-1/2"
                    >
                        {/* Increased size using w-[80%] max-w-[600px] */}
                        <div className="w-[90%] max-w-[600px] relative">
                            {/* Glow effect behind animation */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-primary/20 blur-[100px] -z-10 rounded-full" />
                            <Animation className="w-full h-auto" />
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* BACKGROUND DECOR */}
            <div
                className="absolute top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
                aria-hidden="true"
            >
                <div
                    className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
                    style={{
                        clipPath:
                            "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
                    }}
                />
            </div>
        </section >
    );
}
