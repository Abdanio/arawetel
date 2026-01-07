import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { Check, Info, Calculator, Zap, Shield, Server, Box, Users, BarChart3, Globe, Database, BookOpen } from 'lucide-react';

const Pricing = () => {
  const [activeTab, setActiveTab] = useState('inventory'); // 'inventory', 'hris', 'accounting', 'web', 'academic'

  // --- Pricing Logic for Inventory ---
  const [inventoryConfig, setInventoryConfig] = useState({ branches: 1, skuTier: 'standard' });
  const skuPrices = { standard: 500000, pro: 1000000, enterprise: 2500000 };
  const getInventoryPrice = () => {
    let base = skuPrices[inventoryConfig.skuTier];
    let branchCost = (inventoryConfig.branches - 1) * 250000;
    return base + branchCost;
  };

  // --- Pricing Logic for HRIS ---
  const [hrisEmployees, setHrisEmployees] = useState(20);
  const getHrisPrice = () => {
    return 300000 + (hrisEmployees * 15000); // Base + per employee
  };

  // --- Pricing Logic for Accounting ---
  const [accountingScale, setAccountingScale] = useState('small'); // 'small', 'medium', 'large'
  const accountingPrices = { small: 400000, medium: 800000, large: 2000000 };
  const getAccountingPrice = () => accountingPrices[accountingScale];

  // --- Pricing Logic for Web ---
  const [webPackage, setWebPackage] = useState('landing');
  const webPrices = { landing: 1500000, company: 3500000, custom: 8000000 }; // One-time? Or monthly maintenance? Assuming Monthly for simplicity context or split. Let's make it One-time Development + Monthly Maint. User asked for Calculator. Let's assume these are Project Base Prices (One Time).
  // Actually usually pricing pages shows Monthly SaaS or Project Estimates. Let's assume Project Estimates for Web.
  const getWebPrice = () => webPrices[webPackage];

  // --- Pricing Logic for Academic ---
  const [academicService, setAcademicService] = useState('analysis');
  const academicPrices = { analysis: 750000, journal: 1500000, publication: 3500000 };
  const getAcademicPrice = () => academicPrices[academicService];

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
  };

  const categories = [
    { id: 'inventory', name: 'Inventory', icon: Box },
    { id: 'hris', name: 'HRIS', icon: Users },
    { id: 'accounting', name: 'Accounting', icon: BarChart3 },
    { id: 'web', name: 'Web Dev', icon: Globe },
    { id: 'academic', name: 'Akademik', icon: BookOpen },
  ];

  const getCurrentPrice = () => {
    switch (activeTab) {
      case 'inventory': return getInventoryPrice();
      case 'hris': return getHrisPrice();
      case 'accounting': return getAccountingPrice();
      case 'web': return getWebPrice();
      case 'academic': return getAcademicPrice();
      default: return 0;
    }
  };

  const getPriceLabel = () => {
    if (activeTab === 'web' || activeTab === 'academic') return 'Estimasi Harga Proyek';
    return 'Total Per Bulan';
  };

  return (
    <div className="bg-dark-bg min-h-screen text-white font-sans selection:bg-primary-500 selection:text-white">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
              Pilih Solusi, <span className="text-primary-500">Sesuaikan Budget</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Setiap produk memiliki skema harga unik sesuai nilainya. Simulasikan kebutuhan Anda di sini.
            </p>
          </div>

          {/* Product Category Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all border ${
                  activeTab === cat.id 
                    ? 'bg-primary-600 border-primary-500 text-white shadow-lg shadow-primary-500/25' 
                    : 'bg-dark-surface border-gray-700 text-gray-400 hover:border-gray-500 hover:text-white'
                }`}
              >
                <cat.icon className="w-5 h-5" />
                {cat.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Interactive Configurator Area */}
            <div className="lg:col-span-2">
              <div className="bg-dark-surface p-8 rounded-2xl border border-gray-800 min-h-[400px]">
                
                {activeTab === 'inventory' && (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                    <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                      <Box className="text-orange-400" /> Konfigurasi Inventory
                    </h3>
                    
                    <div className="space-y-8">
                      <div>
                        <label className="block text-gray-400 mb-3 font-medium">Skala Gudang / Toko</label>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {[
                            { id: 'standard', label: 'Starter', sku: 'Up to 500 SKU' },
                            { id: 'pro', label: 'Professional', sku: 'Up to 5.000 SKU' },
                            { id: 'enterprise', label: 'Enterprise', sku: 'Unlimited SKU' }
                          ].map((tier) => (
                            <div 
                              key={tier.id}
                              onClick={() => setInventoryConfig({ ...inventoryConfig, skuTier: tier.id })}
                              className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${inventoryConfig.skuTier === tier.id ? 'border-primary-500 bg-primary-900/10' : 'border-gray-700 hover:border-gray-600'}`}
                            >
                              <div className="font-bold text-lg mb-1">{tier.label}</div>
                              <div className="text-sm text-gray-400">{tier.sku}</div>
                              <div className="mt-2 font-mono text-primary-400">{formatCurrency(skuPrices[tier.id])}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                         <div className="flex justify-between mb-2">
                            <label className="text-gray-400 font-medium">Jumlah Cabang Tambahan</label>
                            <span className="font-bold">{inventoryConfig.branches - 1} Cabang</span>
                         </div>
                         <input 
                          type="range" min="1" max="20" step="1"
                          value={inventoryConfig.branches}
                          onChange={(e) => setInventoryConfig({ ...inventoryConfig, branches: parseInt(e.target.value) })}
                          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary-500"
                         />
                         <p className="text-xs text-gray-500 mt-2">Biaya tambahan {formatCurrency(250000)} per cabang (termasuk 1 cabang utama gratis).</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'hris' && (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                     <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                      <Users className="text-blue-400" /> Konfigurasi HRIS
                    </h3>
                    
                    <div className="bg-blue-900/10 border border-blue-500/20 p-6 rounded-xl mb-8">
                       <p className="text-blue-200">
                         <strong>Fitur Included:</strong> Absensi GPS (Anti-Fake), Payroll Otomatis, Manajemen Cuti, App Karyawan (Android/iOS).
                       </p>
                    </div>

                    <div className="mb-8">
                       <div className="flex justify-between mb-4">
                          <label className="text-gray-400 font-medium">Total Karyawan</label>
                          <span className="text-3xl font-bold text-white">{hrisEmployees} <span className="text-base font-normal text-gray-500">Orang</span></span>
                       </div>
                       <input 
                        type="range" min="5" max="500" step="5"
                        value={hrisEmployees}
                        onChange={(e) => setHrisEmployees(parseInt(e.target.value))}
                        className="w-full h-3 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500 hover:accent-blue-400"
                       />
                        <div className="flex justify-between text-xs text-gray-500 mt-3">
                          <span>5 Karyawan</span>
                          <span>500+ Karyawan (Enterprise)</span>
                       </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'accounting' && (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                     <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                      <BarChart3 className="text-green-400" /> Konfigurasi Accounting
                    </h3>
                     <div className="space-y-4">
                        {[
                          { id: 'small', label: 'UMKM / Rintisan', desc: 'Omzet < 100 Juta/bulan', price: accountingPrices.small },
                          { id: 'medium', label: 'Growing Business', desc: 'Omzet < 1 Miliar/bulan', price: accountingPrices.medium },
                          { id: 'large', label: 'Corporate', desc: 'Omzet > 1 Miliar/bulan', price: accountingPrices.large },
                        ].map((tier) => (
                           <div 
                              key={tier.id}
                              onClick={() => setAccountingScale(tier.id)}
                              className={`flex items-center justify-between p-6 rounded-xl border-2 cursor-pointer transition-all ${accountingScale === tier.id ? 'border-green-500 bg-green-900/10' : 'border-gray-700 hover:border-gray-600'}`}
                            >
                              <div>
                                <h4 className="font-bold text-lg text-white">{tier.label}</h4>
                                <p className="text-gray-400 text-sm">{tier.desc}</p>
                              </div>
                              <div className="text-xl font-mono text-green-400 font-bold">{formatCurrency(tier.price)}</div>
                            </div>
                        ))}
                     </div>
                  </motion.div>
                )}

                {activeTab === 'web' && (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                     <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                      <Globe className="text-purple-400" /> Paket Website Development
                    </h3>
                     <div className="grid grid-cols-1 gap-4">
                        {[
                          { id: 'landing', label: 'Landing Page', desc: 'Single page, High conversion design. Cocok untuk promosi produk.', price: webPrices.landing },
                          { id: 'company', label: 'Company Profile', desc: '5 Halaman (Home, About, Service, Contact). Desain premium & CMS.', price: webPrices.company },
                          { id: 'custom', label: 'Custom Web App', desc: 'Sistem kompleks, Database custom, Dashboard admin. Sesuai request.', price: webPrices.custom },
                        ].map((pkg) => (
                           <div 
                              key={pkg.id}
                              onClick={() => setWebPackage(pkg.id)}
                              className={`p-6 rounded-xl border-2 cursor-pointer transition-all hover:scale-[1.02] ${webPackage === pkg.id ? 'border-purple-500 bg-purple-900/10' : 'border-gray-700 hover:border-gray-600'}`}
                            >
                              <div className="flex justify-between items-start">
                                <div>
                                  <h4 className="font-bold text-lg text-white mb-1">{pkg.label}</h4>
                                  <p className="text-gray-400 text-sm">{pkg.desc}</p>
                                </div>
                                <div className="text-purple-400 font-bold text-lg">{formatCurrency(pkg.price)}</div>
                              </div>
                            </div>
                        ))}
                     </div>
                     <p className="mt-6 text-sm text-gray-500 italic">*Harga di atas adalah estimasi biaya pengembangan (One-time investment). Maintenance opsional.</p>
                  </motion.div>
                )}

                {activeTab === 'academic' && (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                     <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                      <BookOpen className="text-pink-400" /> Layanan Akademik & Riset
                    </h3>
                     <div className="space-y-4">
                        {[
                          { id: 'analysis', label: 'Olah Data Statistik', desc: 'SPSS, SEM-PLS, Eviews. Include interpretasi data lengkap.', price: academicPrices.analysis },
                          { id: 'journal', label: 'Pendampingan Jurnal', desc: 'Review, formatting, & proofreading manuskrip.', price: academicPrices.journal },
                          { id: 'publication', label: 'Publikasi SINTA', desc: 'Garansi published di jurnal terakreditasi Sinta 3-5.', price: academicPrices.publication },
                        ].map((srv) => (
                           <div 
                              key={srv.id}
                              onClick={() => setAcademicService(srv.id)}
                              className={`flex items-center justify-between p-6 rounded-xl border-2 cursor-pointer transition-all ${academicService === srv.id ? 'border-pink-500 bg-pink-900/10' : 'border-gray-700 hover:border-gray-600'}`}
                            >
                              <div>
                                <h4 className="font-bold text-lg text-white">{srv.label}</h4>
                                <p className="text-gray-400 text-sm">{srv.desc}</p>
                              </div>
                              <div className="text-xl font-mono text-pink-400 font-bold">{formatCurrency(srv.price)}</div>
                            </div>
                        ))}
                     </div>
                  </motion.div>
                )}

              </div>
            </div>

            {/* Sticky Summary & CTA */}
            <div className="lg:col-span-1">
              <div className="sticky top-32 bg-dark-bg p-8 rounded-2xl border border-gray-800 shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-primary-900/10 to-transparent pointer-events-none" />
                
                <h3 className="text-lg font-bold text-gray-400 mb-2 uppercase tracking-wider text-center">
                  {getPriceLabel()}
                </h3>
                
                <div className="text-4xl md:text-5xl font-extrabold text-white text-center mb-8 tracking-tight">
                  {formatCurrency(getCurrentPrice())}
                </div>

                <div className="space-y-4 mb-8">
                  <div className="bg-dark-surface p-4 rounded-lg border border-gray-700 text-sm text-gray-300">
                    <div className="flex items-start gap-3">
                      <Info className="w-5 h-5 text-primary-400 shrink-0 mt-0.5" />
                      <p>Harga dapat disesuaikan dengan negosiasi khusus untuk kebutuhan Enterprise atau Custom.</p>
                    </div>
                  </div>
                </div>

                <a 
                   href={`https://wa.me/6281234567890?text=Halo%20Arawetel,%20saya%20ingin%20konsultasi%20paket%20${activeTab.toUpperCase()}%20dengan%20estimasi%20${formatCurrency(getCurrentPrice())}`}
                   target="_blank"
                   rel="noopener noreferrer"
                   className="block w-full bg-primary-600 hover:bg-primary-700 text-center text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-primary-500/25 mb-4"
                >
                  Ambil Paket Ini
                </a>
                
                <a 
                  href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer"
                  className="block w-full bg-transparent border border-gray-600 hover:border-gray-400 text-center text-gray-300 font-bold py-4 rounded-xl transition-all"
                >
                  Tanya Dulu
                </a>
              </div>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Pricing;
