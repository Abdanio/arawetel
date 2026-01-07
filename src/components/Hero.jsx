import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code, Database, Globe } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-primary-900/50 border border-primary-700 text-primary-300 text-sm font-semibold mb-6">
            Platform Solusi Digital Terintegrasi
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6">
            Solusi Digital <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-purple-400">
              One-Stop Solution
            </span>
          </h1>
          <p className="mt-4 text-xl text-gray-300 max-w-3xl mx-auto mb-10">
            Menjembatani kebutuhan teknologi informasi sektor bisnis, pendidikan, dan akademik.
            Tingkatkan efisiensi operasional dan prestasi akademik Anda bersama Arawetel.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105"
            >
              Jelajahi Layanan
              <ArrowRight className="w-5 h-5" />
            </button>
            <a 
              href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-dark-surface hover:bg-gray-800 text-white border border-gray-700 px-8 py-4 rounded-lg font-bold text-lg transition-all"
            >
              Hubungi Kami
            </a>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, y: 40 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.4, duration: 0.8 }}
           className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            { icon: Code, title: 'Pengembangan Software', desc: 'Web, Mobile, & Desktop Apps' },
            { icon: Database, title: 'Solusi Bisnis', desc: 'Inventory, HRIS, & Accounting' },
            { icon: Globe, title: 'Bantuan Akademik', desc: 'Riset, SPSS, & Publikasi' },
          ].map((item, index) => (
            <div key={index} className="p-6 bg-dark-surface/50 backdrop-blur-sm border border-gray-800 rounded-xl hover:border-primary-500/50 transition-colors group">
              <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-900/50 transition-colors">
                <item.icon className="w-6 h-6 text-primary-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
