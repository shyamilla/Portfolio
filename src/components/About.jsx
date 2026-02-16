import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    const stats = [
        // { label: 'Years Experience', value: '2+' },
        { label: 'Projects Completed', value: '10+' },
        { label: 'Technologies', value: '5+' },
    ];

    return (
        <section id="about" className="py-24 px-6 relative">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="section-label">Get To Know</span>
                    <h2 className="section-title">About Me</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 mx-auto rounded-full" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="lg:col-span-3 space-y-6"
                    >
                        <div className="glass-card">
                            <p className="text-lg text-slate-300 leading-relaxed">
                                As a <span className="text-indigo-400 font-bold">Full Stack Developer</span>, I specialize in building robust,
                                end-to-end applications using <span className="text-indigo-400 font-bold">Java, Spring Boot, and the MERN stack</span>.
                                My technical foundation is built on a mastery of <span className="text-indigo-400 font-bold">TypeScript and JavaScript</span>,
                                allowing me to bridge the gap between high-performance backend architecture and intuitive frontend experiences.
                            </p>
                            <p className="text-lg text-slate-300 leading-relaxed mt-4">
                                I am deeply committed to writing <span className="text-indigo-400 font-bold">clean, maintainable code</span> and solving
                                real-world challenges through creative engineering. I am now seeking a high-impact role where I can contribute
                                to scalable projects and drive meaningful technical innovation.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="lg:col-span-2"
                    >
                        <div className="grid grid-cols-1 gap-8">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="glass-card group p-8 flex flex-col items-center border border-white/5"
                                >
                                    <div className="stat-value">
                                        {stat.value}
                                    </div>
                                    <div className="text-slate-400 font-black uppercase tracking-[0.3em] text-[10px]">
                                        {stat.label}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
