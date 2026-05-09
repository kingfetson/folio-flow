import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';

const experiences = [
  {
    role: 'Senior Frontend Architect',
    company: 'TechFlow Solutions',
    period: '2021 - Present',
    desc: 'Leading the UI modernization of core products, implementing micro-frontends and design systems.',
    icon: Briefcase
  },
  {
    role: 'Full Stack Developer',
    company: 'Creative Studio',
    period: '2018 - 2021',
    desc: 'Developed award-winning marketing sites and custom CMS solutions for global clients.',
    icon: Briefcase
  },
  {
    role: 'BSc. Computer Science',
    company: 'Metropolis University',
    period: '2014 - 2018',
    desc: 'Focused on human-computer interaction and distributed systems.',
    icon: GraduationCap
  }
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-white/[0.02]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Professional Path</h2>
          <p className="text-gray-400">A timeline of my growth and contributions.</p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8 relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex flex-col md:flex-row gap-8 items-start ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Dot */}
              <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-purple-500 border-4 border-[#030712] -translate-x-1/2 z-10 mt-6" />

              <div className="flex-1 ml-16 md:ml-0">
                <div className={`p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm ${
                  index % 2 === 0 ? 'md:text-right' : 'md:text-left'
                }`}>
                  <div className={`flex items-center gap-3 mb-4 ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}>
                    <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                      <exp.icon className="w-5 h-5" />
                    </div>
                    <span className="text-purple-400 font-bold text-sm tracking-widest">{exp.period}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{exp.role}</h3>
                  <div className="text-gray-400 font-medium mb-3">{exp.company}</div>
                  <p className="text-gray-500 text-sm leading-relaxed">{exp.desc}</p>
                </div>
              </div>
              <div className="flex-1 hidden md:block" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;