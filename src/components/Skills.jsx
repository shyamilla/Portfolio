import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
    const skillCategories = [
        {
            title: 'Frontend',
            icon: '⚛️',
            skills: ['React.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3']
        },
        {
            title: 'Backend',
            icon: '🚀',
            skills: ['Spring Boot', 'Node.js', 'Express.js', 'Hibernate']
        },
        {
            title: 'Database',
            icon: '🗄️',
            skills: ['MongoDB', 'MySQL', 'PostgreSQL']
        },
        {
            title: 'Languages',
            icon: '💻',
            skills: ['Java', 'JavaScript', 'TypeScript']
        },
        {
            title: 'Tools',
            icon: '🛠️',
            skills: ['Git', 'VS Code', 'Postman', 'Eclipse']
        }
    ];

    const softSkills = ['Problem-Solving', 'Self-Motivated', 'Adaptable', 'Versatile'];

    return (
        <section id="skills" className="py-24 px-6 relative bg-slate-900/50">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="section-label">What I Know</span>
                    <h2 className="section-title">Technical Skills</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 mx-auto rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-24">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="glass-card group hover:shadow-premium transition-all duration-500"
                        >
                            <div className="flex items-center gap-4 mb-8">
                                <span className="text-5xl group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500">{category.icon}</span>
                                <h3 className="text-2xl font-[1000] text-white tracking-tight">
                                    {category.title}
                                </h3>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                {category.skills.map((skill) => (
                                    <span key={skill} className="px-4 py-2 bg-slate-950/40 border border-white/5 text-slate-400 text-sm font-bold rounded-xl hover:border-primary/50 hover:text-primary-light hover:bg-primary/5 transition-all duration-300">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Soft Skills Upgrade */}
                <div className="text-center mb-16">
                    <span className="section-label">DNA</span>
                    <h2 className="section-title">Soft Skills</h2>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
                    {softSkills.map((skill, index) => (
                        <motion.div
                            key={skill}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="aspect-square rounded-[3rem] border border-white/10 bg-slate-900/50 flex items-center justify-center text-center p-8 hover:bg-primary/10 hover:border-primary/40 hover:-translate-y-3 hover:shadow-premium transition-all duration-500 cursor-default group"
                        >
                            <span className="text-xl font-[1000] text-slate-300 group-hover:text-primary-light transition-colors tracking-tight">{skill}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
