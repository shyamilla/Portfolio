import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle } from 'lucide-react';

const Certifications = () => {
    const certifications = [
        {
            name: 'SAP — Basic ABAP Programming',
            date: 'February 2026',
            icon: '🎓'
        },
        {
            name: 'TalentSprints — Full Stack Java Developer',
            date: 'October 2025',
            icon: '💼'
        }
    ];

    return (
        <section id="certifications" className="py-24 px-6 relative">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="section-label">Achievements</span>
                    <h2 className="section-title">Certifications</h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 mx-auto rounded-full" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={cert.name}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="glass-card flex items-center gap-6 group hover:translate-x-2 transition-all"
                        >
                            <div className="w-16 h-16 rounded-full bg-indigo-500/20 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                                {cert.icon}
                            </div>
                            <div className="flex-1">
                                <h3 className="text-xl font-bold text-white mb-1">{cert.name}</h3>
                                <p className="text-indigo-400 font-medium">{cert.date}</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500">
                                <CheckCircle size={24} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
