import React from 'react';
import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { Mail, Linkedin, Github, Phone, ChevronDown } from 'lucide-react';
import profileImg from '../assets/profile.jpg';
import resume from '../assets/shyam_illa.pdf';

const Hero = () => {
    const socialLinks = [
        { icon: <Mail size={20} />, href: 'mailto:shyamilla08@gmail.com', label: 'Email' },
        { icon: <Linkedin size={20} />, href: 'https://linkedin.com/in/shyam-illa', label: 'LinkedIn' },
        { icon: <Github size={20} />, href: 'https://github.com/shyamilla', label: 'GitHub' },
        { icon: <Phone size={20} />, href: 'tel:7032577171', label: 'Phone' },
    ];

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-20">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600 rounded-full blur-[120px]" />
            </div>

            <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* Profile Container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="order-2 lg:order-1 flex justify-center items-center relative"
                >
                    <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-[450px] lg:h-[450px]">
                        {/* Profile Ring 1 */}
                        <div className="absolute inset-[-10%] border-2 border-indigo-500/20 rounded-full animate-rotate-ring" />
                        {/* Profile Ring 2 */}
                        <div className="absolute inset-[-20%] border-2 border-purple-500/20 rounded-full animate-rotate-ring-reverse" />

                        {/* Static Glow */}
                        <div className="absolute inset-0 bg-indigo-500/10 rounded-full blur-[100px] animate-pulse-glow" />

                        {/* Profile Image / Placeholder */}
                        <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-7xl md:text-9xl font-black text-white shadow-premium relative z-10 overflow-hidden animate-float">
                            <img
                                src={profileImg}
                                alt="Shyam Sundar"
                                className="w-full h-full object-cover"
                                style={{ objectPosition: 'center 15%' }}
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                }}
                            />
                            <span className="absolute inset-0 flex items-center justify-center -z-10 bg-gradient-to-br from-primary via-secondary to-accent opacity-50">SS</span>
                            {/* Overlay Glow */}
                            <div className="absolute inset-0 bg-white/5 opacity-0 hover:opacity-100 transition-opacity duration-500" />
                        </div>
                    </div>
                </motion.div>

                {/* Hero Text */}
                <div className="order-1 lg:order-2 space-y-10">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-primary-light font-extrabold tracking-[0.3em] uppercase text-xs mb-4 block opacity-80">Full Stack Developer</span>
                        <h1 className="text-6xl md:text-8xl font-[1000] mt-4 leading-[1.1] tracking-tight">
                            <span className="bg-gradient-to-br from-white via-indigo-200 to-indigo-500 bg-clip-text text-transparent">
                                SHYAM SUNDAR SAI ILLA
                            </span>
                        </h1>

                        <div className="text-2xl md:text-4xl text-slate-300 font-bold mt-6 h-12">
                            <Typewriter
                                words={['Full Stack Developer', 'Java Specialist', 'MERN Expert', 'Problem Solver']}
                                loop={0}
                                cursor
                                cursorStyle='|'
                                typeSpeed={70}
                                deleteSpeed={50}
                                delaySpeed={1000}
                            />
                        </div>

                        <p className="text-lg md:text-xl text-slate-400 max-w-xl leading-relaxed mt-8 font-medium">
                            Specializing in <span className="text-indigo-400 font-bold border-b-2 border-indigo-500/20">Java</span>,
                            <span className="text-indigo-400 font-bold border-b-2 border-indigo-500/20 ml-1">Spring Boot</span>,
                            and the <span className="text-indigo-400 font-bold border-b-2 border-indigo-500/20 ml-1">MERN Stack</span>.
                            Engineering scalable digital experiences with precision and passion.
                        </p>
                    </motion.div>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="flex flex-wrap gap-6"
                    >
                        <button
                            className="btn-primary"
                            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            View Projects
                        </button>
                        <a
                            href={resume}
                            download="Shyam_Illa_Resume.pdf"
                            className="btn-secondary"
                        >
                            Download CV
                        </a>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="flex gap-5 pt-4"
                    >
                        {socialLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="w-14 h-14 rounded-2xl border border-white/5 bg-white/5 flex items-center justify-center text-slate-400 hover:bg-indigo-500/20 hover:text-white hover:border-indigo-500/50 hover:-translate-y-2 transition-all duration-300 backdrop-blur-sm"
                                aria-label={link.label}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {link.icon}
                            </a>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
