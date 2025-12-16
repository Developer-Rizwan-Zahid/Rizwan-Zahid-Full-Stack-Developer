"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experience = [
    {
        company: "Terasol (Remote)",
        role: "Full‑Stack Developer",
        date: "Oct 2025 – Present",
        description: "Developed an AI‑powered Smart Meeting & Productivity Platform to improve team collaboration and automate workflows.",
        points: [
            "Built responsive and optimized UI using Next.js and Tailwind CSS.",
            "Designed secure and scalable backend APIs using .NET 8, Node.js, and PostgreSQL.",
            "Implemented authentication, authorization, and real‑time features.",
            "Developed AI/NLP services using Python and FastAPI for meeting summarization, task extraction, and insights.",
            "Implemented real‑time dashboards and notifications using SignalR and WebSockets."
        ],
        impact: "Impact: Delivered a fully integrated productivity system that automates meeting follow‑ups and enhances decision‑making with AI‑driven insights."
    },
    {
        company: "Ashwiz Technology",
        role: "Web Development Intern",
        date: "July 2025",
        description: "Built responsive web applications using MERN stack and .NET 8.",
        points: [
            "Developed RESTful APIs and integrated frontend with backend services.",
            "Implemented JWT‑based authentication and real‑time features.",
            "Participated in code reviews and architecture optimization."
        ]
    }
];

export default function Experience() {
    return (
        <section id="experience" className="py-24 sm:py-32 bg-muted/30">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Professional Experience</h2>
                    <p className="mt-2 text-lg leading-8 text-muted-foreground">My career journey.</p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl lg:max-w-4xl">
                    <div className="space-y-16">
                        {experience.map((job, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                                className="relative pl-12 border-l-2 border-primary/30"
                            >
                                <span className="absolute top-0 left-[-17px] h-9 w-9 rounded-full bg-background border-2 border-primary flex items-center justify-center">
                                    <Briefcase className="h-4 w-4 text-primary" />
                                </span>
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                                    <h3 className="text-xl font-bold text-foreground">{job.role}</h3>
                                    <span className="text-sm text-muted-foreground font-medium bg-primary/10 px-3 py-1 rounded-full">{job.date}</span>
                                </div>
                                <h4 className="text-lg font-semibold text-primary mt-1">{job.company}</h4>
                                <p className="mt-4 text-base leading-7 text-muted-foreground">{job.description}</p>
                                <ul className="mt-4 list-disc pl-5 text-muted-foreground space-y-2">
                                    {job.points.map((point, i) => (
                                        <li key={i}>{point}</li>
                                    ))}
                                </ul>
                                {job.impact && (
                                    <p className="mt-4 text-sm font-semibold text-foreground bg-accent/50 p-3 rounded-lg border border-white/5">
                                        {job.impact}
                                    </p>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
