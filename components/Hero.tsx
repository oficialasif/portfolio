"use client";

import { motion } from "framer-motion";
import { Linkedin, Github, Facebook, Code, Braces, Smartphone, Palette, FileCode } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentTitle, setCurrentTitle] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const titles = ["Web Developer", "UI/UX Designer"];

  const floatingIcons = [
    { icon: Code, delay: 0, position: { top: "10%", left: "15%" }, label: "HTML" },
    { icon: Palette, delay: 0.2, position: { top: "20%", right: "10%" }, label: "CSS" },
    { icon: FileCode, delay: 0.4, position: { top: "40%", left: "5%" }, label: "JS" },
    { icon: Braces, delay: 0.6, position: { bottom: "30%", left: "12%" }, label: "React" },
    { icon: Smartphone, delay: 0.8, position: { bottom: "20%", right: "15%" }, label: "Flutter" },
  ];

  // Typewriter effect
  useEffect(() => {
    const currentText = titles[currentTitle];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentText.length) {
          setDisplayText(currentText.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentText.slice(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
          setCurrentTitle((prev) => (prev + 1) % titles.length);
        }
      }
    }, isDeleting ? 50 : 150);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentTitle, titles]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 md:pt-32 pb-20 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 md:space-y-8 text-center lg:text-left"
          >
            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-accent-purple font-body text-lg md:text-xl font-medium"
            >
              Hey, I am Asif
            </motion.p>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="font-heading text-6xl md:text-7xl lg:text-8xl font-bold text-white uppercase tracking-wider leading-tight"
            >
              {displayText}
              <span className="animate-pulse">|</span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-gray-300 font-body text-base md:text-lg lg:text-xl max-w-xl mx-auto lg:mx-0"
            >
              Building modern, responsive web applications and creating beautiful user experiences.
              Let's bring your ideas to life with clean code and stunning design.
            </motion.p>

            {/* Social Media Icons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex gap-4 justify-center lg:justify-start"
            >
              {/* LinkedIn */}
              <motion.a
                href="https://www.linkedin.com/in/oficialasif"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="w-14 h-14 rounded-full bg-gradient-cosmic flex items-center justify-center shadow-lg hover:shadow-accent-purple/50 transition-all duration-300"
              >
                <Linkedin size={24} className="text-white" />
              </motion.a>

              {/* GitHub */}
              <motion.a
                href="https://github.com/oficialasif"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="w-14 h-14 rounded-full bg-gradient-cosmic flex items-center justify-center shadow-lg hover:shadow-accent-purple/50 transition-all duration-300"
              >
                <Github size={24} className="text-white" />
              </motion.a>

              {/* Facebook */}
              <motion.a
                href="https://www.facebook.com/OficialAsif2"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="w-14 h-14 rounded-full bg-gradient-cosmic flex items-center justify-center shadow-lg hover:shadow-accent-purple/50 transition-all duration-300"
              >
                <Facebook size={24} className="text-white" />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Side - Character & Floating Icons */}
          <motion.div
            ref={containerRef}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative h-[400px] md:h-[500px] lg:h-[600px] flex items-center justify-center"
          >
            {/* Cameraman Character Image */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="relative z-10 w-full h-full flex items-center justify-center"
            >
              <div className="relative w-full h-full max-w-md md:max-w-lg lg:max-w-xl">
                {/* Glow effect behind image */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/20 to-accent-blue/10 rounded-full blur-3xl -z-10"></div>
                {/* Character Image */}
                <div className="relative w-full h-full">
                  <Image
                    src="/dtecpika.png"
                    alt="Developer character"
                    width={600}
                    height={600}
                    className="object-contain w-full h-full"
                    priority
                  />
                </div>
              </div>
            </motion.div>

            {/* Floating Icons */}
            {floatingIcons.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: [0, -20, 0],
                    x: [0, 10, 0],
                  }}
                  transition={{
                    duration: 2,
                    delay: item.delay,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut",
                  }}
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  className={`absolute z-20 w-12 h-12 md:w-14 md:h-14 bg-dark-lighter/80 backdrop-blur-sm rounded-xl border-2 border-accent-purple/30 flex items-center justify-center cursor-pointer hover:border-accent-purple hover:bg-accent-purple/10 transition-all duration-300`}
                  style={item.position}
                >
                  <IconComponent
                    size={24}
                    className="text-accent-purple"
                    strokeWidth={2}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Abstract Shapes Background */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-accent-purple/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-blue/10 rounded-full blur-3xl -z-10"></div>
    </section>
  );
};

export default Hero;

