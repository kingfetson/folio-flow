import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Palette, Globe, Cpu } from 'lucide-react';
import GlassCard from './GlassCard';

const skills = [
  { name: 'Frontend Dev', icon: Globe, desc: 'React, Next.js, Vue, TypeScript', color: 'text-cyan-400' },
  { name: 'UI/UX Design', icon: Palette, desc: 'Figma, Adobe XD, Tailwind CSS', color: 'text-pink-400' },
  { name: 'Backend', icon: Cpu, desc: 'Node.js, Supabase, PostgreSQL', color: 'text-purple-400' },
  { name: 'Architecture', icon: Code2, desc: 'Clean Code, TDD, CI/CD', color: 'text-emerald-400' },
];

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-white mb-8">
              Crafting solutions through <br />
              <span className="text-purple-400 italic">minimalist design.</span>
            </h2>
            <div className="space-y-6 text-gray-400 leading-relaxed">
              <p>
                My journey began with a curiosity for how things work on the web. 
                Over the years, I've evolved into a product-minded engineer who values 
                user experience as much as code quality.
              </p>
              <p>
                I believe that great software is built at the intersection of robust 
                engineering and intuitive design. My goal is to create digital products 
                that are not only functional but delightful to use.
              </p>
              <div className="flex gap-8 pt-4">
                <div>
                  <div className="text-2xl font-bold text-white">50+</div>
                  <div className="text-sm">Projects Completed</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">12+</div>
                  <div className="text-sm">Happy Clients</div>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <GlassCard className="p-6 h-full hover:border-white/30 transition-all cursor-default group">
                  <div className={`p-3 rounded-xl bg-white/5 w-fit mb-4 group-hover:scale-110 transition-transform ${skill.color}`}>
                    <skill.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-white font-bold mb-2">{skill.name}</h3>
                  <p className="text-xs text-gray-500 leading-tight">{skill.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;