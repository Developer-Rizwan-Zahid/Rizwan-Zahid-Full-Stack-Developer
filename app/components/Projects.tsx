"use client";

import { motion } from "framer-motion";
import { FolderGit2 } from "lucide-react";

const projects = [
    {
        title: "SaaS Subscription & Role‑Based Access System",
        description: "Multi‑tenant SaaS platform with subscription plans and RBAC.",
        tech: ".NET 8, Next.js, PostgreSQL, Docker"
    },
    {
        title: "Smart Meeting Productivity Assistant",
        description: "AI‑powered meeting scheduling and productivity system.",
        tech: "Next.js, .NET 8, FastAPI, PostgreSQL, SignalR"
    },
    {
        title: "Netflix Clone",
        description: "Netflix‑style video streaming UI.",
        tech: "React, .NET"
    },
    {
        title: "Ride Booking App",
        description: "Ride‑hailing application with real‑world business logic.",
        tech: "React, .NET"
    },
    {
        title: "Rizwan Zahid Portfolio",
        description: "Personal developer portfolio website.",
        tech: "Next.js, Tailwind CSS"
    },
];

const otherProjects = [
    "Task Manager / To‑Do App (React)",
    "LMS Project (React, Node.js)",
    "PAK TOUR (Travel Website)",
    "Business Website",
    "Music Streaming Website"
]

export default function Projects() {
    return (
        <section id="projects" className="py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Projects</h2>
                    <p className="mt-2 text-lg leading-8 text-muted-foreground">What I've built.</p>
                </div>

                <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-8 lg:mx-0 lg:max-w-none lg:grid-cols-2">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="flex flex-col justify-between glass rounded-2xl p-8 hover:border-primary/50 transition-colors group"
                        >
                            <div>
                                <h3 className="flex items-center gap-3 text-xl font-bold leading-7 text-foreground">
                                    <FolderGit2 className="h-6 w-6 text-primary group-hover:text-secondary transition-colors" />
                                    {project.title}
                                </h3>
                                <p className="mt-4 text-base leading-7 text-muted-foreground">{project.description}</p>
                            </div>
                            <div className="mt-6 border-t border-white/5 pt-6">
                                <span className="text-sm font-medium text-primary">{project.tech}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mx-auto mt-16 max-w-2xl lg:mx-0">
                    <h3 className="text-2xl font-bold text-foreground">Other Projects</h3>
                    <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {otherProjects.map((p, i) => (
                            <li key={i} className="flex items-center gap-2 text-muted-foreground">
                                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                                {p}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
