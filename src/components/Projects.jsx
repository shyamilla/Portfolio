import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            id: '01',
            title: 'WebSocket-Driven Messaging Platform',
            date: '10/2025',
            description: 'Developed a full-stack real-time chat application using Spring Boot and Angular, featuring both personal and group messaging with instant updates powered by WebSockets. Implemented secure authentication and authorization using Spring Security and JWT.',
            tech: ['Spring Boot', 'Angular', 'WebSocket', 'MongoDB', 'JWT', 'Spring Security'],
            hasLive: false,
            github: 'https://github.com/shyamilla/CHAT', // Update with actual link
            live: '#' // No live link for this one
        },
        {
            id: '02',
            title: 'Interactive Tic Tac Toe Game',
            date: '05/2025',
            description: 'A fully interactive Tic Tac Toe game developed using React.js for the frontend, providing both single-player mode with an AI opponent and a two-player mode. Backend built with Node.js and Express.js handling APIs and JWT authentication.',
            tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
            hasLive: true,
            github: 'https://gitlab.com/dashboard/projects', // Update with actual link
            live: 'https://tictactoe-frontend-kox8.onrender.com' // Update with actual link
        }
    ];

    return (
        <section id="projects" className="py-24 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="section-label">My Work</span>
                    <h2 className="section-title">Featured Projects</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 mx-auto rounded-full" />
                </div>

                <div className="grid grid-cols-1 gap-16">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                            viewport={{ once: true }}
                            className="glass-card group relative p-10 md:p-14 overflow-hidden border border-white/5"
                        >
                            {/* Animated Background Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

                            {/* Floating Number Upgrade */}
                            <div className="absolute right-[-2%] top-[-5%] text-[15rem] font-[1000] text-white/5 select-none pointer-events-none group-hover:text-primary/10 transition-all duration-700 tracking-tighter">
                                {project.id}
                            </div>

                            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-4 gap-12 items-start">
                                <div className="lg:col-span-3 space-y-8">
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-4">
                                            <span className="w-12 h-[2px] bg-primary-light rounded-full" />
                                            <span className="text-primary-light text-xs font-black uppercase tracking-widest">{project.date}</span>
                                        </div>
                                        <h3 className="text-4xl md:text-5xl font-[1000] text-white tracking-tight group-hover:text-primary-light transition-colors duration-500">{project.title}</h3>
                                    </div>

                                    <p className="text-lg md:text-xl text-slate-400 leading-relaxed font-medium">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-3">
                                        {project.tech.map((t) => (
                                            <span key={t} className="px-5 py-2 bg-slate-950/50 border border-white/5 text-slate-300 text-sm font-bold rounded-xl hover:border-primary/50 hover:text-primary-light transition-all duration-300 backdrop-blur-md">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex lg:flex-col lg:justify-start gap-4">
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-5 rounded-3xl bg-slate-950/50 border border-white/10 text-slate-400 hover:text-primary-light hover:border-primary/50 hover:bg-primary/5 transition-all duration-500 backdrop-blur-md"
                                        title="View Source"
                                    >
                                        <Github size={28} />
                                    </a>
                                    {project.hasLive && (
                                        <a
                                            href={project.live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-5 rounded-3xl bg-primary text-white hover:bg-primary-dark shadow-premium hover:shadow-premium-hover transition-all duration-500"
                                            title="Live Demo"
                                        >
                                            <ExternalLink size={28} />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
