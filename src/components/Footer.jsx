import React from 'react';

const Footer = () => {
    return (
        <footer id="contact" className="py-12 px-6 border-t border-white/10 bg-slate-950/50 backdrop-blur-xl">
            <div className="max-w-7xl mx-auto text-center space-y-8">
                <div className="text-4xl font-black bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent inline-block">
                    SS
                </div>

                <p className="text-slate-400 max-w-md mx-auto italic">
                    "Building the future, one line of code at a time."
                </p>

                <div className="flex flex-wrap justify-center gap-8 text-sm font-medium">
                    <a href="mailto:shyamilla08@gmail.com" className="text-slate-300 hover:text-indigo-400 transition-colors">
                        shyamilla08@gmail.com
                    </a>
                    <span className="text-slate-700 hidden md:inline">|</span>
                    <a href="tel:7032577171" className="text-slate-300 hover:text-indigo-400 transition-colors">
                        +91 7032577171
                    </a>
                    <span className="text-slate-700 hidden md:inline">|</span>
                    <span className="text-slate-300">Hyderabad, India</span>
                </div>

                <div className="pt-8 text-slate-500 text-xs font-bold uppercase tracking-[0.2em]">
                    {/* © 2026 Shyam Sundar Sai Illa. All rights reserved. */}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
