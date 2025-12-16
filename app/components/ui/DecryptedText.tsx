'use client';

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

interface DecryptedTextProps {
    text: string;
    speed?: number;
    maxIterations?: number;
    className?: string;
    revealDirection?: 'start' | 'end' | 'center';
    useOriginalCharsOnly?: boolean;
}

export default function DecryptedText({
    text,
    speed = 50,
    maxIterations = 10,
    className = '',
    revealDirection = 'start',
    useOriginalCharsOnly = false,
}: DecryptedTextProps) {
    const [displayText, setDisplayText] = useState(text);
    const [isScrambling, setIsScrambling] = useState(false);
    const iterations = useRef(0);

    // Characters to use for scrambling
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';

    useEffect(() => {
        let interval: NodeJS.Timeout;

        if (isScrambling) {
            interval = setInterval(() => {
                setDisplayText((prevText) => {
                    return text
                        .split('')
                        .map((char, index) => {
                            if (char === ' ') return ' ';

                            if (iterations.current > index + maxIterations) {
                                return text[index];
                            }

                            return characters[Math.floor(Math.random() * characters.length)];
                        })
                        .join('');
                });

                if (iterations.current >= text.length + maxIterations) {
                    setIsScrambling(false);
                }

                iterations.current += 1 / 3; // Slow down the reveal slightly
            }, speed);
        } else {
            // Reset and start scrambling on mount or text change
            setDisplayText(text); // Ensure it ends with correct text
        }

        return () => clearInterval(interval);
    }, [isScrambling, text, speed, maxIterations, characters]);

    // Trigger animation on mount
    useEffect(() => {
        setIsScrambling(true);
        iterations.current = 0;
    }, [text]);


    return (
        <motion.span
            className={className}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            {displayText}
        </motion.span>
    );
}
