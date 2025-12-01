"use client";

import { motion } from "framer-motion";

const Logo = () => {
    return (
        <motion.div
            className="relative w-12 h-12 flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
        >
            <svg
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
            >
                <defs>
                    <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#a855f7" />
                        <stop offset="100%" stopColor="#3b82f6" />
                    </linearGradient>
                    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="5" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                </defs>

                {/* Outer Hexagon/Shape */}
                <motion.path
                    d="M50 5 L95 25 L95 75 L50 95 L5 75 L5 25 Z"
                    stroke="url(#logoGradient)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    filter="url(#glow)"
                />

                {/* Inner 'A' Shape */}
                <motion.path
                    d="M50 25 L75 80 L65 80 L58 65 L42 65 L35 80 L25 80 L50 25 Z M50 45 L45 58 L55 58 Z"
                    fill="url(#logoGradient)"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
                />

                {/* Tech Dots */}
                <motion.circle cx="50" cy="15" r="3" fill="#fff"
                    animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }} />
                <motion.circle cx="85" cy="85" r="2" fill="#3b82f6"
                    animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }} />
                <motion.circle cx="15" cy="85" r="2" fill="#a855f7"
                    animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity, delay: 1 }} />

            </svg>
        </motion.div>
    );
};

export default Logo;
