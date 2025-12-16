"use client";

import { motion } from "framer-motion";
import { Layout, Server, Database, Radio, Cloud, Wrench } from "lucide-react";

const skills = {
    Frontend: { icon: Layout, items: ["React.js", "Next.js", "Redux", "Tailwind CSS", "HTML, CSS, JavaScript", "Bootstrap"] },
    Backend: { icon: Server, items: ["Node.js", "Express.js", ".NET 8 (C#)", "FastAPI (Python)", "REST APIs", "JWT Authentication"] },
    Databases: { icon: Database, items: ["PostgreSQL", "MongoDB", "Mongoose"] },
    "Real‑Time Systems": { icon: Radio, items: ["SignalR", "WebSockets"] },
    "DevOps & Cloud": { icon: Cloud, items: ["Docker", "CI/CD", "Vercel"] },
    Tools: { icon: Wrench, items: ["Git & GitHub", "Postman", "LottieFiles"] },
};

export default function Skills() {
    return (
        <section id="skills" className="py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Skills</h2>
                    <p className="mt-2 text-lg leading-8 text-muted-foreground">My technical toolkit.</p>
                </div>

                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        {Object.entries(skills).map(([category, { icon: Icon, items }], index) => (
                            <motion.div
                                key={category}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="flex flex-col glass rounded-2xl p-6 hover:bg-white/5 transition-colors group"
                            >
                                <div className="flex items-center gap-3 text-xl font-bold leading-7 text-foreground">
                                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                                        <Icon className="h-6 w-6 text-primary" />
                                    </div>
                                    {category}
                                </div>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {items.map((skill) => (
                                        <span key={skill} className="inline-flex items-center rounded-md bg-accent/50 px-2 py-1 text-xs font-medium text-accent-foreground ring-1 ring-inset ring-white/10 hover:bg-accent hover:scale-105 transition-all cursor-default">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
