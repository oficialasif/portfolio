"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import ProjectSidebar from "@/components/ProjectSidebar";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
    const [activeCategory, setActiveCategory] = useState("All Projects");

    // Extract unique categories
    const categories = ["All Projects", ...Array.from(new Set(projects.map((p) => p.category || "Other")))];

    const filteredProjects = activeCategory === "All Projects"
        ? projects
        : projects.filter((p) => p.category === activeCategory);

    return (
        <main className="min-h-screen bg-gradient-dark">
            <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 container mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
                        My Projects
                    </h1>
                    <p className="text-gray-400 text-lg max-w-2xl">
                        A collection of my work across different technologies and domains.
                    </p>
                </motion.div>

                <div className="flex flex-col md:flex-row gap-8">
                    <ProjectSidebar
                        categories={categories}
                        activeCategory={activeCategory}
                        onSelectCategory={setActiveCategory}
                    />

                    <div className="flex-1">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {filteredProjects.map((project, index) => (
                                <ProjectCard key={project.id} project={project} index={index} />
                            ))}
                        </div>

                        {filteredProjects.length === 0 && (
                            <div className="text-center py-20 bg-dark-lighter/30 rounded-2xl border border-white/5">
                                <p className="text-gray-400 text-lg">No projects found in this category.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
