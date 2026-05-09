import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, ExternalLink, ShieldCheck } from 'lucide-react';
import GlassCard from './GlassCard';

const docs = [
  {
    title: 'Professional CV',
    type: 'Curriculum Vitae',
    lastUpdated: 'Oct 2023',
    size: '1.2 MB',
    preview: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/6f4fbde6-84ef-421c-bc58-3a2512df90aa/resume-preview-doc-6665215e-1778323380527.webp',
    accent: 'purple'
  },
  {
    title: 'Tech Resume',
    type: 'One-Page Resume',
    lastUpdated: 'Nov 2023',
    size: '850 KB',
    preview: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/6f4fbde6-84ef-421c-bc58-3a2512df90aa/resume-preview-doc-6665215e-1778323380527.webp',
    accent: 'cyan'
  }
];

const Documents: React.FC = () => {
  return (
    <section id="documents" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Career Assets</h2>
          <p className="text-gray-400">Review or download my professional documentation.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {docs.map((doc, index) => (
            <motion.div
              key={doc.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GlassCard className="overflow-hidden group">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img 
                    src={doc.preview} 
                    alt={doc.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent" />
                  <div className="absolute top-4 right-4 p-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10">
                    <ShieldCheck className="w-5 h-5 text-green-400" />
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <div className={`inline-block px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider mb-2 ${
                        doc.accent === 'purple' ? 'bg-purple-500/20 text-purple-400' : 'bg-cyan-500/20 text-cyan-400'
                      }`}>
                        {doc.type}
                      </div>
                      <h3 className="text-2xl font-bold text-white">{doc.title}</h3>
                    </div>
                    <FileText className={`w-8 h-8 ${doc.accent === 'purple' ? 'text-purple-400' : 'text-cyan-400'}`} />
                  </div>

                  <div className="flex items-center gap-6 mb-8 text-sm text-gray-500">
                    <div>
                      <span className="block text-gray-600">Updated</span>
                      {doc.lastUpdated}
                    </div>
                    <div>
                      <span className="block text-gray-600">Size</span>
                      {doc.size}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <button className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 transition-all">
                      <ExternalLink className="w-4 h-4" /> Preview
                    </button>
                    <button className={`flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-white shadow-lg transition-all ${
                      doc.accent === 'purple' ? 'bg-purple-600 hover:bg-purple-700 shadow-purple-500/20' : 'bg-cyan-600 hover:bg-cyan-700 shadow-cyan-500/20'
                    }`}>
                      <Download className="w-4 h-4" /> Download
                    </button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Documents;