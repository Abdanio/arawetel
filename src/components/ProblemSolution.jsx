import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XCircle, CheckCircle, FileWarning, Database, Clock, Zap, AlertTriangle, ShieldCheck } from 'lucide-react';

const ProblemSolution = () => {
  const [mode, setMode] = useState('problem'); // 'problem' or 'solution'

  const problems = [
    { icon: FileWarning, text: "Data Tercecer & Hilang", color: "text-red-400" },
    { icon: Clock, text: "Waktu Habis Rekap Manual", color: "text-orange-400" },
    { icon: AlertTriangle, text: "Human Error Tinggi", color: "text-yellow-400" }
  ];

  const solutions = [
    { icon: Database, text: "Database Terpusat Aman", color: "text-cyan-400" },
    { icon: Zap, text: "Laporan Otomatis Real-time", color: "text-green-400" },
    { icon: ShieldCheck, text: "Akurasi Data Terjamin", color: "text-blue-400" }
  ];

  return (
    <section className="py-24 bg-dark-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Transformasi Cara Kerja Anda
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg mb-8">
            Lihat perbedaan nyata antara pengelolaan manual yang melelahkan vs sistem digital Arawetel yang efisien.
          </p>
          
          {/* Toggle Switch */}
          <div className="flex justify-center mb-16">
            <div className="bg-dark-surface p-1 rounded-full border border-gray-700 flex relative">
              <motion.div 
                layoutId="active-pill"
                className={`absolute inset-1 w-[calc(50%-4px)] rounded-full ${mode === 'problem' ? 'bg-red-500/20' : 'bg-primary-500/20 left-[50%]'}`}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
              <button 
                onClick={() => setMode('problem')}
                className={`relative px-8 py-3 rounded-full text-sm font-bold transition-colors z-10 flex items-center gap-2 ${mode === 'problem' ? 'text-red-400' : 'text-gray-500 hover:text-gray-300'}`}
              >
                <XCircle className="w-4 h-4" />
                Masalah Lama
              </button>
              <button 
                onClick={() => setMode('solution')}
                className={`relative px-8 py-3 rounded-full text-sm font-bold transition-colors z-10 flex items-center gap-2 ${mode === 'solution' ? 'text-primary-400' : 'text-gray-500 hover:text-gray-300'}`}
              >
                <CheckCircle className="w-4 h-4" />
                Solusi Arawetel
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Interactive Display */}
        <div className="relative max-w-4xl mx-auto min-h-[400px]">
          <AnimatePresence mode="wait">
            {mode === 'problem' ? (
              <motion.div
                key="problem"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {problems.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className="aspect-square rounded-2xl bg-dark-surface border border-red-900/30 p-8 flex flex-col items-center justify-center text-center group hover:border-red-500/50 transition-colors"
                  >
                    <div className="w-20 h-20 rounded-full bg-red-900/20 flex items-center justify-center mb-6 text-red-400 group-hover:scale-110 transition-transform duration-300">
                      <item.icon className="w-10 h-10" />
                    </div>
                    <h3 className={`text-xl font-bold ${item.color} mb-3`}>{item.text}</h3>
                    <p className="text-gray-500 text-sm">Resiko tinggi kesalahan dan inefisiensi operasional.</p>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="solution"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {solutions.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className="aspect-square rounded-2xl bg-dark-surface border border-primary-900/30 p-8 flex flex-col items-center justify-center text-center group hover:border-primary-500/50 transition-colors relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="w-20 h-20 rounded-full bg-primary-900/20 flex items-center justify-center mb-6 text-primary-400 group-hover:scale-110 transition-transform duration-300">
                      <item.icon className="w-10 h-10" />
                    </div>
                    <h3 className={`text-xl font-bold ${item.color} mb-3`}>{item.text}</h3>
                    <p className="text-gray-400 text-sm">Otomatisasi cerdas untuk pertumbuhan bisnis maksimal.</p>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;
