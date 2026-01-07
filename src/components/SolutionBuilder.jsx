import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, ShoppingCart, BarChart3, Globe, MessageCircle, ArrowRight } from 'lucide-react';

const SolutionBuilder = () => {
  const [activeTab, setActiveTab] = useState(0);

  const modules = [
    {
      id: "inventory",
      icon: ShoppingCart,
      title: "Smart Inventory",
      subtitle: "Kontrol Stok Tanpa Celah",
      desc: "Monitor ribuan SKU secara real-time, notifikasi stok menipis otomatis, dan lacak riwayat keluar-masuk barang dengan barcode scanning.",
      stats: ["99% Akurasi Stok", "-30% Dead Stock", "Real-time Tracking"]
    },
    {
      id: "hris",
      icon: Users,
      title: "HRIS & Payroll",
      subtitle: "Manajemen Karyawan Modern",
      desc: "Sistem absensi GPS anti-fake, perhitungan gaji & lembur otomatis, serta manajemen cuti digital yang terintegrasi.",
      stats: ["Auto Payroll", "GPS Attendance", "Kinerja Terukur"]
    },
    {
      id: "finance",
      icon: BarChart3,
      title: "E-Accounting",
      subtitle: "Keuangan Rapi & Transparan",
      desc: "Generate laporan Laba Rugi, Neraca, dan Arus Kas dalam satu klik. Ucapkan selamat tinggal pada pembukuan manual yang rumit.",
      stats: ["Laporan Instan", "Cashflow Monitor", "Audit Ready"]
    },
    {
      id: "web",
      icon: Globe,
      title: "Web Profil & SEO",
      subtitle: "Wajah Digital Profesional",
      desc: "Website responsif dengan desain premium dan optimasi SEO untuk meningkatkan visibilitas brand Anda di mesin pencari.",
      stats: ["SEO Optimized", "Mobile Friendly", "Premium Design"]
    }
  ];

  return (
    <section className="py-24 bg-dark-surface border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary-500 font-semibold tracking-wide uppercase mb-3">Pilih Kebutuhan Anda</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Rakit Ekosistem Digital Bisnis Anda
          </h3>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Setiap bisnis unik. Pilih modul yang paling relevan dengan tantangan Anda saat ini dan pelajari bagaimana kami menyelesaikannya.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Menu Selector - Left Side */}
          <div className="lg:col-span-4 space-y-4">
            {modules.map((module, idx) => (
              <button
                key={module.id}
                onClick={() => setActiveTab(idx)}
                className={`w-full text-left p-4 rounded-xl transition-all duration-300 border flex items-center gap-4 group ${
                  activeTab === idx 
                    ? 'bg-primary-900/20 border-primary-500/50 shadow-[0_0_20px_rgba(14,165,233,0.15)]' 
                    : 'bg-dark-bg border-gray-800 hover:border-gray-600'
                }`}
              >
                <div className={`p-3 rounded-lg transition-colors ${activeTab === idx ? 'bg-primary-600 text-white' : 'bg-gray-800 text-gray-400 group-hover:text-white'}`}>
                  <module.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className={`font-bold ${activeTab === idx ? 'text-white' : 'text-gray-300'}`}>{module.title}</h4>
                  <span className="text-xs text-gray-500">Klik untuk detail</span>
                </div>
              </button>
            ))}
          </div>

          {/* Preview Panel - Right Side */}
          <div className="lg:col-span-8">
            <div className="bg-dark-bg rounded-2xl p-8 border border-gray-800 min-h-[400px] relative overflow-hidden">
               {/* Decorative Gradient */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="relative z-10"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-primary-500/10 p-2 rounded-lg text-primary-400">
                      {React.createElement(modules[activeTab].icon, { size: 24 })}
                    </div>
                    <span className="text-primary-500 font-semibold tracking-wide uppercase text-sm">
                      Recommended Solution
                    </span>
                  </div>

                  <h3 className="text-3xl font-bold text-white mb-2">{modules[activeTab].subtitle}</h3>
                  <div className="h-1 w-20 bg-primary-500 rounded-full mb-6" />
                  
                  <p className="text-gray-300 text-lg leading-relaxed mb-8">
                    {modules[activeTab].desc}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
                    {modules[activeTab].stats.map((stat, i) => (
                      <div key={i} className="bg-dark-surface p-4 rounded-xl border border-gray-800">
                        <span className="text-primary-400 font-bold block mb-1">✔</span>
                        <span className="text-gray-300 font-medium">{stat}</span>
                      </div>
                    ))}
                  </div>

                  <a 
                    href={`https://wa.me/6281234567890?text=Halo%20Arawetel,%20saya%20tertarik%20dengan%20solusi%20${modules[activeTab].title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white text-gray-900 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Konsultasi Gratis Sekarang
                  </a>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionBuilder;
