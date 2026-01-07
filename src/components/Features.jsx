import React from 'react';
import { motion } from 'framer-motion';
import { Box, Users, Calculator, GraduationCap, Heart, BarChart2, Code2, BookOpen } from 'lucide-react';

const Features = () => {
  const corporateServices = [
    {
      icon: Box,
      title: "Sistem Inventori",
      desc: "Pelacakan stok real-time, barcode scanning, dan laporan ketersediaan otomatis."
    },
    {
      icon: Users,
      title: "Manajemen HRIS",
      desc: "Absensi GPS, payroll otomatis, dan evaluasi kinerja karyawan terintegrasi."
    },
    {
      icon: Calculator,
      title: "Sistem Akuntansi",
      desc: "Pencatatan jurnal, neraca, laporan laba rugi, dan arus kas otomatis."
    },
    {
      icon: GraduationCap,
      title: "Siakad & E-Learning",
      desc: "Manajemen kelas, jadwal pelajaran, nilai siswa, dan pembayaran SPP online."
    }
  ];

  const creativeServices = [
    {
      icon: Heart,
      title: "Undangan Digital",
      desc: "Template responsif untuk wedding dengan fitur RSVP dan peta lokasi."
    },
    {
      icon: BarChart2,
      title: "Analisis Data",
      desc: "Pengolahan data statistik profesional (SPSS/PLS) untuk kebutuhan riset."
    },
    {
      icon: Code2,
      title: "Development",
      desc: "Pembuatan website, aplikasi mobile, dan solusi software custom."
    },
    {
      icon: BookOpen,
      title: "Publikasi Ilmiah",
      desc: "Pendampingan penyusunan jurnal, submit, hingga publikasi SINTA/Scopus."
    }
  ];

  const Card = ({ service, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="bg-dark-surface p-6 rounded-2xl border border-gray-800 hover:border-primary-500/50 hover:bg-dark-surface/80 transition-all duration-300 group"
    >
      <div className="w-14 h-14 bg-gray-900 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-gray-800 group-hover:border-primary-500/30">
        <service.icon className="w-8 h-8 text-primary-400 group-hover:text-primary-300" />
      </div>
      <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
      <p className="text-gray-400 leading-relaxed">
        {service.desc}
      </p>
    </motion.div>
  );

  return (
    <section id="services" className="py-24 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary-500 font-semibold tracking-wide uppercase mb-3">Layanan Kami</h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Solusi Komprehensif untuk Semua Kebutuhan
          </h3>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Dari manajemen bisnis hingga kebutuhan riset akademik, kami menyediakan tools terbaik untuk kesuksesan Anda.
          </p>
        </div>

        <div className="mb-20">
          <h4 className="flex items-center gap-4 text-2xl font-bold text-white mb-8 border-b border-gray-800 pb-4">
            <span className="w-2 h-8 bg-primary-500 rounded-full"></span>
            Solusi Korporat & Yayasan
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {corporateServices.map((service, idx) => (
              <Card key={idx} service={service} index={idx} />
            ))}
          </div>
        </div>

        <div>
          <h4 className="flex items-center gap-4 text-2xl font-bold text-white mb-8 border-b border-gray-800 pb-4">
             <span className="w-2 h-8 bg-purple-500 rounded-full"></span>
            Layanan Kreatif & Akademik
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {creativeServices.map((service, idx) => (
              <Card key={idx} service={service} index={idx + 4} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
