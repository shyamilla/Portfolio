import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const Education = () => {
    const education = [
        {
            title: 'B.Tech in CSE with Data Science',
            institution: 'Raghu Institute of Technology',
            year: '2020 – 2024',
            score: 'CGPA: 7.57'
        },
        {
            title: 'Intermediate in MPC',
            institution: 'S.V.K Jr. College',
            year: '2018 – 2020',
            score: 'CGPA: 8.50'
        },
        {
            title: 'SSC',
            institution: 'S.F.S. High School',
            year: '2017 – 2018',
            score: 'CGPA: 9.2'
        }
    ];

    return (
        <section id="education" className="py-24 px-6 relative bg-slate-900/50">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <span className="section-label">My Journey</span>
                    <h2 className="section-title">Education</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 mx-auto rounded-full" />
                </div>

                <div className="relative border-l-2 border-indigo-500/30 pl-8 ml-4 md:ml-0 md:pl-12 space-y-12">
                    {education.map((edu, index) => (
                        <motion.div
                            key={edu.title}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            {/* Dot */}
                            <div className="absolute -left-[45px] md:-left-[61px] top-0 w-8 h-8 md:w-10 md:h-10 bg-slate-950 border-4 border-indigo-500 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(79,70,229,0.5)]">
                                <GraduationCap size={16} className="text-indigo-400" />
                            </div>

                            <div className="glass-card hover:translate-x-4 transition-transform">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                                    <h3 className="text-xl md:text-2xl font-bold text-white">{edu.title}</h3>
                                    <span className="px-4 py-1.5 bg-indigo-500/20 text-indigo-400 text-sm font-bold rounded-full border border-indigo-500/30 whitespace-nowrap self-start md:self-center">
                                        {edu.year}
                                    </span>
                                </div>
                                <p className="text-indigo-400 font-medium mb-1">{edu.institution}</p>
                                <p className="text-slate-400 font-bold">{edu.score}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
