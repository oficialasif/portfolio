"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface ProjectSidebarProps {
    categories: string[];
    activeCategory: string;
    onSelectCategory: (category: string) => void;
}

const ProjectSidebar = ({
    categories,
    activeCategory,
    onSelectCategory,
}: ProjectSidebarProps) => {
    return (
        <aside className="w-full md:w-64 lg:w-72 shrink-0 md:h-[calc(100vh-80px)] md:sticky md:top-24 mb-8 md:mb-0">
            <div className="bg-dark-lighter/30 backdrop-blur-md rounded-2xl border border-accent-purple/10 p-6 h-full overflow-y-auto">
                <h3 className="text-xl font-heading font-bold text-white mb-6 px-2">
                    Categories
                </h3>

                <div className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0 scrollbar-hide">
                    {categories.map((category) => (
                        <motion.button
                            key={category}
                            onClick={() => onSelectCategory(category)}
                            whileHover={{ x: 4 }}
                            whileTap={{ scale: 0.98 }}
                            className={`flex items-center w-full px-4 py-3 rounded-xl text-left transition-all duration-300 whitespace-nowrap ${activeCategory === category
                                ? "bg-accent-purple text-white shadow-lg shadow-accent-purple/20"
                                : "text-gray-400 hover:text-white hover:bg-white/5"
                                }`}
                        >
                            <span className="font-medium">{category}</span>
                            {activeCategory === category && (
                                <motion.div
                                    layoutId="activeIndicator"
                                    className="ml-auto w-1.5 h-1.5 rounded-full bg-white"
                                />
                            )}
                        </motion.button>
                    ))}
                </div>

                <div className="mt-8 pt-8 border-t border-white/5 hidden md:block">
                    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 px-2">
                        Filter by Tech
                    </h4>
                    <div className="flex flex-wrap gap-2">
                        {["React", "Next.js", "TypeScript", "Node.js", "Tailwind"].map((tech) => (
                            <span
                                key={tech}
                                className="px-2 py-1 text-xs rounded-md bg-white/5 text-gray-400 border border-white/5"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default ProjectSidebar;
