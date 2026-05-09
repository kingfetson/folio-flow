import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Twitter } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-bold tracking-wider uppercase mb-6"
          >
            Available for new opportunities
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            Building Digital <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              Experiences.
            </span>
          </h1>
          <p className="text-lg text-gray-400 mb-8 max-w-lg leading-relaxed">
            I'm Alex, a Senior Software Engineer specializing in crafting high-performance, 
            visually stunning web applications with modern technologies.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-10">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-bold flex items-center gap-2 shadow-lg shadow-purple-500/25"
            >
              Get in Touch <ArrowRight className="w-5 h-5" />
            </motion.a>
            <motion.a
              href="#documents"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 transition-all"
            >
              View CV
            </motion.a>
          </div>

          <div className="flex gap-6 text-gray-400">
            <a href="#" className="hover:text-purple-400 transition-colors"><Github className="w-6 h-6" /></a>
            <a href="#" className="hover:text-cyan-400 transition-colors"><Linkedin className="w-6 h-6" /></a>
            <a href="#" className="hover:text-pink-400 transition-colors"><Twitter className="w-6 h-6" /></a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          {/* Glass Card for Image */}
          <div className="relative z-10 p-4 rounded-[2.5rem] bg-white/5 backdrop-blur-3xl border border-white/10 shadow-2xl">
            <div className="aspect-[4/5] overflow-hidden rounded-[2rem]">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/6f4fbde6-84ef-421c-bc58-3a2512df90aa/profile-headshot-907345fd-1778323381311.webp" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-6 p-4 rounded-2xl bg-black/80 backdrop-blur-xl border border-white/10 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                  8+
                </div>
                <div>
                  <div className="text-white font-bold text-sm">Years Exp.</div>
                  <div className="text-gray-400 text-xs">Senior Level</div>
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-10 -left-10 w-32 h-32 bg-purple-500/30 blur-3xl rounded-full animate-pulse" />
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-cyan-500/30 blur-3xl rounded-full animate-pulse delay-700" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;