"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Get In Touch</h2>
                        <p className="mt-2 text-lg leading-8 text-muted-foreground">
                            Interested in working together? Feel free to reach out.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="mt-10 flex flex-col items-center gap-6"
                    >
                        <a href="mailto:rizwanzahid091@gmail.com" className="flex items-center gap-2 text-2xl font-bold text-primary hover:underline group">
                            <Mail className="h-6 w-6 group-hover:scale-110 transition-transform" />
                            rizwanzahid091@gmail.com
                        </a>

                        <div className="flex gap-x-6">
                            <a href="https://linkedin.com/in/rizwanzahid123" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-lg font-semibold text-foreground hover:text-primary transition-colors">
                                <Linkedin className="h-5 w-5" />
                                LinkedIn
                            </a>
                            <a href="https://github.com/Developer-Rizwan-Zahid" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-lg font-semibold text-foreground hover:text-primary transition-colors">
                                <Github className="h-5 w-5" />
                                GitHub
                            </a>
                        </div>
                        <p className="text-muted-foreground">Based in Lahore, Pakistan</p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
