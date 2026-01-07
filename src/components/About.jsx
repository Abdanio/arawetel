import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const About = () => {
  const points = [
    "Integrasi Web, Mobile & Desktop",
    "Dukungan Riset & Akademik",
    "Infrastruktur Cloud & Keamanan",
    "Solusi Bisnis (UMKM & Yayasan)"
  ];

  return (
    <section id="about" className="py-20 bg-dark-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-primary-400 font-semibold tracking-wide uppercase mb-3">Tentang Arawetell</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Platform Cerdas untuk Masa Depan Digital Anda
            </h3>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              Arawetel hadir sebagai jembatan teknologi yang menghubungkan kebutuhan bisnis profesional dan dunia akademik. 
              Kami memadukan layanan pengembangan perangkat lunak mutakhir dengan bantuan teknis akademik untuk 
              mendorong efisiensi dan prestasi.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {points.map((point, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary-500 flex-shrink-0" />
                  <span className="text-gray-300">{point}</span>
                </div>
              ))}
            </div>
            
            <div className="p-6 bg-dark-bg rounded-xl border-l-4 border-primary-500">
               <p className="text-white italic">
                 "Meningkatkan efisiensi operasional organisasi serta mendukung pencapaian prestasi akademik pengguna."
               </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-primary-600 to-purple-600 rounded-2xl blur-lg opacity-30"></div>
            <div className="relative bg-dark-bg p-8 rounded-2xl border border-gray-700">
              <h4 className="text-xl font-bold text-white mb-6">Target Pengguna Kami</h4>
              <div className="space-y-6">
                {[
                  { title: 'Mahasiswa & Peneliti', desc: 'Bantuan analisis data, coding, dan publikasi jurnal.' },
                  { title: 'UMKM & Startup', desc: 'Sistem manajemen inventori, kasir, dan akuntansi.' },
                  { title: 'Yayasan & Sekolah', desc: 'Sistem informasi akademik dan manajemen karyawan.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-lg hover:bg-white/5 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-primary-900/50 flex items-center justify-center text-primary-400 font-bold border border-primary-900">
                      {i + 1}
                    </div>
                    <div>
                      <h5 className="text-white font-semibold">{item.title}</h5>
                      <p className="text-sm text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
