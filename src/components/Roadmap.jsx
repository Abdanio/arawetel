import React from 'react';
import { motion } from 'framer-motion';

const Roadmap = () => {
  const phases = [
    {
      phase: "Tahap 1",
      title: "Inisiasi Platform Digital",
      desc: "Peluncuran identitas digital Arawetel sebagai pusat inovasi teknologi dan riset.",
      priority: "Completed",
      color: "border-primary-500 text-primary-400"
    },
    {
      phase: "Tahap 2",
      title: "Ekspansi Talenta",
      desc: "Perekrutan tenaga ahli dan kolaborasi strategis untuk memperkuat tim inti.",
      priority: "In Progress",
      color: "border-blue-400 text-blue-400"
    },
    {
      phase: "Tahap 3",
      title: "Pengembangan Core System",
      desc: "Perilisan modul bisnis utama: Inventory Management & Smart Accounting.",
      priority: "Upcoming",
      color: "border-blue-400 text-blue-400"
    },
    {
      phase: "Tahap 4",
      title: "Standarisasi Layanan",
      desc: "Optimasi kualitas produk dan perluasan varian solusi digital kreatif.",
      priority: "Future",
      color: "border-purple-400 text-purple-400"
    },
    {
      phase: "Tahap 5",
      title: "Ekosistem & Akselerasi",
      desc: "Integrasi menyeluruh ekosistem digital dan ekspansi pasar nasional.",
      priority: "Vision",
      color: "border-purple-400 text-purple-400"
    }
  ];

  return (
    <section id="roadmap" className="py-24 bg-dark-surface">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary-500 font-semibold tracking-wide uppercase mb-3">Roadmap</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white">
            Jejak Inovasi & Masa Depan
          </h3>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gray-800"></div>

          <div className="space-y-12">
            {phases.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className={`flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} items-center`}
              >
                <div className="flex-1 w-full md:w-1/2 p-4">
                  <div className={`bg-dark-bg p-6 rounded-xl border border-gray-800 hover:border-gray-600 transition-colors relative`}>
                     {/* Connector Dot */}
                    <div className={`hidden md:block absolute top-1/2 -mt-2 w-4 h-4 rounded-full bg-dark-surface border-4 border-gray-700 z-10 
                      ${index % 2 === 0 ? '-left-14' : '-right-14'} transform translate-x-1/2 translate-y-1/2`}></div>
                    
                    <div className="flex justify-between items-start mb-2">
                      <span className={`text-sm font-bold px-2 py-1 rounded bg-opacity-10 border ${item.color.replace('text', 'bg')} ${item.color}`}>
                        {item.phase}
                      </span>
                      <span className="text-xs text-gray-500 uppercase tracking-wider">{item.priority}</span>
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </div>
                </div>
                
                {/* Mobile Dot */}
                <div className="md:hidden absolute left-4 w-4 h-4 bg-primary-500 rounded-full border-4 border-dark-surface transform -translate-x-1/2"></div>
               
                 {/* Spacer for desktop alignment */}
                <div className="hidden md:block flex-1"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
