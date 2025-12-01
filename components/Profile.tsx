"use client";

import { motion } from "framer-motion";
import {
    Github,
    Linkedin,
    Twitter,
    Mail,
    MapPin,
    Users,
    UserPlus,
    FolderGit2,
    Code2,
    Palette,
    Globe,
    Smartphone,
    Trophy,
    Film,
    Bike,
    Music,
    Camera,
    Briefcase,
    GraduationCap,
} from "lucide-react";
import Image from "next/image";
import LogoLoop from './LogoLoop';
import {
    SiReact,
    SiNextdotjs,
    SiTypescript,
    SiTailwindcss,
    SiNodedotjs,
    SiMongodb,
    SiExpress,
    SiFlutter,
    SiFirebase,
    SiDocker,
    SiPython,
    SiJavascript
} from 'react-icons/si';

const Profile = () => {
    const stats = [
        { label: "Followers", value: "544+", icon: Users },
        { label: "Following", value: "127", icon: UserPlus },
        { label: "Projects", value: "24", icon: FolderGit2 },
    ];

    const interests = [
        { name: "Web Dev", icon: Code2 },
        { name: "UI/UX", icon: Palette },
        { name: "Football", icon: Trophy },
        { name: "Movie", icon: Film },
        { name: "Flutter", icon: Smartphone },
        { name: "Bike Tour", icon: Bike },
        { name: "Music", icon: Music },
        { name: "Photography", icon: Camera },
    ];

    const coreSkills = [
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "MongoDB",
        "Express",
    ];

    const additionalSkills = [
        "Tailwind CSS",
        "JavaScript",
        "Python",
        "Git",
        "Flutter",
        "Firebase",
        "GraphQL",
        "Docker",
        "MS Office Suite",
        "Video Editing",
        "Photo Editing",
        "Videography",
    ];

    const extraCurricularActivities = [
        {
            title: "President at Diu Esports Community",
            icon: Briefcase,
        },
        {
            title: "Member of Cyber Security Club DIU",
            icon: Briefcase,
        },
        {
            title: "Founder, Director, CEO at Diu Esports Community",
            icon: Briefcase,
        },
        {
            title: "Former Natore Zilla Student Association of DIU at General Secretary",
            icon: GraduationCap,
        },
        {
            title: "Former Organizing Secretary at DIU CPC (Daffodil International University Computer and Programming Club)",
            icon: GraduationCap,
        },
    ];

    return (
        <section
            id="profile"
            className="relative py-20 md:py-7 px-4 sm:px-6 lg:px-8"
        >
            <div className="container mx-auto max-w-6xl">
                {/* Profile Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="bg-dark-lighter/50 backdrop-blur-sm border border-accent-purple/20 rounded-2xl p-6 md:p-8 mb-6"
                >
                    <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                        {/* Avatar */}
                        <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden border-4 border-accent-purple/30 flex-shrink-0">
                            <Image
                                src="/images/my-photo.jpg"
                                alt="Dev Asif"
                                fill
                                className="object-cover"
                            />
                        </div>

                        {/* Profile Info */}
                        <div className="flex-1">
                            <h1 className="font-heading text-3xl md:text-4xl font-bold text-white mb-2">
                                Asif Mahmud
                            </h1>
                            <p className="text-accent-purple font-body text-lg mb-3">
                                Full Stack Developer
                            </p>
                            <div className="flex flex-wrap gap-4 text-gray-400 text-sm mb-4">
                                <div className="flex items-center gap-2">
                                    <MapPin size={16} className="text-accent-purple" />
                                    <span>Dhaka, Bangladesh</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Mail size={16} className="text-accent-purple" />
                                    <span>asifmahmud053@gmail.com</span>
                                </div>
                            </div>

                            {/* Social Links */}
                            <div className="flex gap-3">
                                <motion.a
                                    href="https://github.com/oficialasif"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-10 h-10 rounded-full bg-dark-bg/50 border border-accent-purple/20 hover:border-accent-purple flex items-center justify-center transition-colors duration-300"
                                >
                                    <Github size={18} className="text-white" />
                                </motion.a>
                                <motion.a
                                    href="https://www.linkedin.com/in/oficialasif"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-10 h-10 rounded-full bg-dark-bg/50 border border-accent-purple/20 hover:border-accent-purple flex items-center justify-center transition-colors duration-300"
                                >
                                    <Linkedin size={18} className="text-white" />
                                </motion.a>
                                <motion.a
                                    href="https://twitter.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-10 h-10 rounded-full bg-dark-bg/50 border border-accent-purple/20 hover:border-accent-purple flex items-center justify-center transition-colors duration-300"
                                >
                                    <Twitter size={18} className="text-white" />
                                </motion.a>
                                <motion.a
                                    href="https://globe.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-10 h-10 rounded-full bg-dark-bg/50 border border-accent-purple/20 hover:border-accent-purple flex items-center justify-center transition-colors duration-300"
                                >
                                    <Globe size={18} className="text-white" />
                                </motion.a>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-3 w-full md:w-auto">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex-1 md:flex-none px-6 py-2.5 rounded-xl bg-gradient-cosmic text-white font-body font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-accent-purple/50"
                            >
                                Follow
                            </motion.button>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex-1 md:flex-none px-6 py-2.5 rounded-xl border border-accent-purple/40 text-white font-body font-semibold text-sm hover:bg-accent-purple/10 transition-all duration-300"
                            >
                                Message
                            </motion.button>
                        </div>
                    </div>
                </motion.div>

                {/* Tech Stack Logo Loop */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="bg-dark-lighter/50 backdrop-blur-sm border border-accent-purple/20 rounded-2xl p-6 overflow-hidden mb-6"
                >
                    <h3 className="font-heading text-xl font-bold text-white mb-6 uppercase">
                        Tech Stack
                    </h3>
                    <div style={{ position: 'relative', overflow: 'hidden' }}>
                        <LogoLoop
                            logos={[
                                { node: <SiReact />, title: "React", href: "https://react.dev" },
                                { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
                                { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" },
                                { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
                                { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org" },
                                { node: <SiMongodb />, title: "MongoDB", href: "https://www.mongodb.com" },
                                { node: <SiExpress />, title: "Express", href: "https://expressjs.com" },
                                { node: <SiFlutter />, title: "Flutter", href: "https://flutter.dev" },
                                { node: <SiFirebase />, title: "Firebase", href: "https://firebase.google.com" },
                                { node: <SiDocker />, title: "Docker", href: "https://www.docker.com" },
                                { node: <SiPython />, title: "Python", href: "https://www.python.org" },
                                { node: <SiJavascript />, title: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
                            ]}
                            speed={100}
                            direction="left"
                            logoHeight={48}
                            gap={60}
                            hoverSpeed={0}
                            scaleOnHover
                            fadeOut
                            fadeOutColor="transparent" // Using transparent to blend with the container background
                            ariaLabel="Technology stack"
                        />
                    </div>
                </motion.div>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                    {/* Left Column */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* About Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="bg-dark-lighter/50 backdrop-blur-sm border border-accent-purple/20 rounded-2xl p-6"
                        >
                            <h3 className="font-heading text-2xl font-bold text-white mb-4 uppercase">
                                About
                            </h3>
                            <div className="space-y-3">
                                <div className="flex items-start gap-3">
                                    <Briefcase size={18} className="text-accent-purple mt-1 flex-shrink-0" />
                                    <p className="text-gray-400 font-body text-sm md:text-base">
                                        President at Diu Esports Community
                                    </p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Briefcase size={18} className="text-accent-purple mt-1 flex-shrink-0" />
                                    <p className="text-gray-400 font-body text-sm md:text-base">
                                        Works at Member of Cyber Security Club DIU
                                    </p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Briefcase size={18} className="text-accent-purple mt-1 flex-shrink-0" />
                                    <p className="text-gray-400 font-body text-sm md:text-base">
                                        Founder, Director, CEO at Diu Esports Community
                                    </p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Briefcase size={18} className="text-accent-purple mt-1 flex-shrink-0" />
                                    <p className="text-gray-400 font-body text-sm md:text-base">
                                        Former Natore Zilla Student Association of DIU at General Secretary
                                    </p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Briefcase size={18} className="text-accent-purple mt-1 flex-shrink-0" />
                                    <p className="text-gray-400 font-body text-sm md:text-base">
                                        Former Organizing Secretary at DIU CPC(Daffodil International University Computer and Programming Club )
                                    </p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <GraduationCap size={18} className="text-accent-purple mt-1 flex-shrink-0" />
                                    <p className="text-gray-400 font-body text-sm md:text-base">
                                        Went to Rajshahi Cantonment Board School & College
                                    </p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <GraduationCap size={18} className="text-accent-purple mt-1 flex-shrink-0" />
                                    <p className="text-gray-400 font-body text-sm md:text-base">
                                        Studied Bachelor Science ( B.sc ) in Computer Science & Engineering (CSE) at Daffodil International University
                                    </p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <GraduationCap size={18} className="text-accent-purple mt-1 flex-shrink-0" />
                                    <p className="text-gray-400 font-body text-sm md:text-base">
                                        Studies MSc (Master's) in Software Engineering at Daffodil International University Major in Cyber Security
                                    </p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <MapPin size={18} className="text-accent-purple mt-1 flex-shrink-0" />
                                    <p className="text-gray-400 font-body text-sm md:text-base">
                                        From Dhaka, Bangladesh
                                    </p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Globe size={18} className="text-accent-purple mt-1 flex-shrink-0" />
                                    <p className="text-gray-400 font-body text-sm md:text-base">
                                        oficialasif.netlify.app
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-6">
                        {/* Extra Curricular Activities Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="bg-dark-lighter/50 backdrop-blur-sm border border-accent-purple/20 rounded-2xl p-6"
                        >
                            <h3 className="font-heading text-xl font-bold text-white mb-4 uppercase">
                                Extra Curricular Activities
                            </h3>
                            <div className="space-y-3">
                                {extraCurricularActivities.map((activity, index) => {
                                    const IconComponent = activity.icon;
                                    return (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.4, delay: index * 0.1 }}
                                            className="flex items-start gap-3 p-3 rounded-xl bg-dark-bg/50 border border-accent-purple/10 hover:border-accent-purple/30 transition-all duration-300"
                                        >
                                            <div className="w-8 h-8 rounded-lg bg-gradient-cosmic flex items-center justify-center flex-shrink-0 mt-0.5">
                                                <IconComponent size={16} className="text-white" />
                                            </div>
                                            <p className="text-gray-400 font-body text-xs md:text-sm leading-relaxed">
                                                {activity.title}
                                            </p>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Core Skills + Additional Skills - 2 Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {/* Core Skills Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="bg-dark-lighter/50 backdrop-blur-sm border border-accent-purple/20 rounded-2xl p-6"
                    >
                        <h3 className="font-heading text-2xl font-bold text-white mb-4 uppercase">
                            Core Skills
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {coreSkills.map((skill, index) => (
                                <motion.span
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.3, delay: index * 0.05 }}
                                    whileHover={{ scale: 1.05 }}
                                    className="px-4 py-2 text-sm font-medium text-accent-purple bg-accent-purple/10 rounded-full border border-accent-purple/20 hover:border-accent-purple/40 transition-all duration-300"
                                >
                                    {skill}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>

                    {/* Additional Skills Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="bg-dark-lighter/50 backdrop-blur-sm border border-accent-purple/20 rounded-2xl p-6"
                    >
                        <h3 className="font-heading text-2xl font-bold text-white mb-4 uppercase">
                            Additional Skills
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {additionalSkills.map((skill, index) => (
                                <motion.span
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.3, delay: index * 0.05 }}
                                    whileHover={{ scale: 1.05 }}
                                    className="px-4 py-2 text-sm font-medium text-white bg-dark-bg/50 rounded-full border border-accent-purple/20 hover:border-accent-purple/40 transition-all duration-300"
                                >
                                    {skill}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Gallery Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.05 }}
                    className="bg-dark-lighter/50 backdrop-blur-sm border border-accent-purple/20 rounded-2xl p-6"
                >
                    <h3 className="font-heading text-2xl font-bold text-white mb-4 uppercase">
                        Gallery
                    </h3>
                    <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
                        {[
                            { id: 1, url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=500&fit=crop", height: "h-48" },
                            { id: 2, url: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop", height: "h-36" },
                            { id: 3, url: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=450&fit=crop", height: "h-44" },
                            { id: 4, url: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=550&fit=crop", height: "h-52" },
                            { id: 5, url: "https://images.unsplash.com/photo-1537432376769-00f5c2f4c8d2?w=400&h=400&fit=crop", height: "h-40" },
                            { id: 6, url: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=350&fit=crop", height: "h-38" },
                            { id: 7, url: "https://images.unsplash.com/photo-1545670723-196ed0954986?w=400&h=500&fit=crop", height: "h-48" },
                            { id: 8, url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=450&fit=crop", height: "h-44" },
                        ].map((image, index) => (
                            <motion.div
                                key={image.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                whileHover={{ scale: 1.05, zIndex: 10 }}
                                className={`relative ${image.height} w-full break-inside-avoid mb-4 rounded-xl overflow-hidden border border-accent-purple/20 hover:border-accent-purple/60 transition-all duration-300 cursor-pointer group`}
                            >
                                <Image
                                    src={image.url}
                                    alt={`Gallery image ${image.id}`}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 via-dark-bg/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <Camera size={20} className="text-accent-purple" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Profile;
