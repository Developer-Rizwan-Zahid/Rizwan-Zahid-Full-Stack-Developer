"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Languages as LanguagesIcon } from "lucide-react";

export default function Education() {
    return (
        <section id="education" className="py-24 sm:py-32 bg-muted/30">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-2">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="flex items-center gap-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-8">
                            <GraduationCap className="h-8 w-8 text-primary" />
                            Education
                        </h2>
                        <div className="glass rounded-2xl p-8">
                            <h3 className="text-xl font-bold text-foreground">Bachelor of Science in Software Engineering</h3>
                            <p className="mt-2 text-primary font-medium">Lahore Garrison University</p>
                            <p className="mt-1 text-muted-foreground">2024</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <h2 className="flex items-center gap-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-8">
                            <Award className="h-8 w-8 text-secondary" />
                            Certifications
                        </h2>
                        <div className="glass rounded-2xl p-8">
                            <h3 className="text-xl font-bold text-foreground">MERN Stack Development</h3>
                            <p className="mt-2 text-primary font-medium">IDEO College</p>
                              <p className="mt-1 text-muted-foreground">2025</p>
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="mt-16"
                >
                    <h2 className="flex items-center justify-center gap-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-8 text-center">
                        <LanguagesIcon className="h-8 w-8 text-accent" />
                        Languages
                    </h2>
                    <div className="flex justify-center gap-8">
                        <div className="text-center">
                            <p className="text-lg font-bold text-foreground">English</p>
                            <p className="text-muted-foreground">Intermediate</p>
                        </div>
                        <div className="text-center">
                            <p className="text-lg font-bold text-foreground">Urdu</p>
                            <p className="text-muted-foreground">Fluent</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
