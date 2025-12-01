"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileDown } from "lucide-react";
import GooeyNav from "./GooeyNav";
import Logo from "./Logo";

const Navbar = () => {
  const pathname = usePathname();

  const handleDownloadResume = () => {
    // Download the resume PDF
    const link = document.createElement("a");
    link.href = "/Resume of Asif.pdf";
    link.download = "Resume of Asif.pdf";
    link.click();
  };

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "Profile", href: "/profile" },
  ];

  // Determine active index based on pathname
  const activeIndex = navItems.findIndex(item => item.href === pathname);
  const initialActiveIndex = activeIndex >= 0 ? activeIndex : 0;

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-dark-bg/80 backdrop-blur-md border-b border-accent-purple/20"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <Logo />
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="font-heading text-xl md:text-2xl font-bold text-white hidden sm:block"
              >
                DEV.ASIF
              </motion.span>
            </div>
          </Link>

          {/* Nav Links - Hidden on mobile, visible on desktop */}
          <div className="hidden md:flex items-center justify-center flex-1">
            <GooeyNav
              items={navItems}
              initialActiveIndex={initialActiveIndex}
              colors={[1, 2, 3, 4]}
            />
          </div>

          {/* Download Resume Button */}
          <motion.button
            onClick={handleDownloadResume}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-600 hover:border-accent-purple text-gray-300 hover:text-white transition-all duration-300 bg-dark-lighter/50 hover:bg-dark-lighter"
          >
            <FileDown size={18} />
            <span className="hidden sm:inline text-sm font-medium">
              Download Résumé
            </span>
            <span className="sm:hidden text-sm font-medium">CV</span>
          </motion.button>
        </div>

        {/* Mobile Nav Menu */}
        <div className="md:hidden pb-4 flex items-center justify-center gap-4 flex-wrap">
          <Link href="/">
            <motion.div
              whileTap={{ scale: 0.95 }}
              className={`text-sm px-3 py-1.5 rounded-full transition-all duration-300 ${pathname === "/"
                ? "bg-gradient-cosmic text-white"
                : "text-gray-400 hover:text-white"
                }`}
            >
              Home
            </motion.div>
          </Link>

          <Link href="/projects">
            <motion.div
              whileTap={{ scale: 0.95 }}
              className={`text-sm px-3 py-1.5 rounded-full transition-all duration-300 ${pathname === "/projects"
                ? "bg-gradient-cosmic text-white"
                : "text-gray-400 hover:text-white"
                }`}
            >
              Projects
            </motion.div>
          </Link>

          <Link href="/profile">
            <motion.div
              whileTap={{ scale: 0.95 }}
              className={`text-sm px-3 py-1.5 rounded-full transition-all duration-300 cursor-pointer ${pathname === "/profile"
                ? "bg-gradient-cosmic text-white"
                : "text-gray-400 hover:text-white"
                }`}
            >
              Profile
            </motion.div>
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
