import React from 'react';
import { Rocket, Mail, MapPin, Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-dark-bg border-t border-gray-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary-600 p-2 rounded-lg">
                <Rocket className="h-6 w-6 text-white" />
              </div>
              <span className="text-white font-bold text-xl tracking-wider">Arawetel</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-6">
              Platform solusi digital "One-Stop Solution" untuk bisnis, pendidikan, dan akademik.
              Mitra terpercaya transformasi digital Anda.
            </p>
            <div className="flex space-x-4">
              {[Instagram, Linkedin, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary-600 hover:text-white transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Kontak Kami</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary-500 mt-1" />
                <span className="text-gray-400 text-sm">Jakarta, Indonesia</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary-500" />
                <a href="mailto:hello@Arawetel.com" className="text-gray-400 text-sm hover:text-primary-400">hello@Arawetel.com</a>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Tautan Cepat</h4>
             <ul className="space-y-2 text-sm text-gray-400">
               <li><a href="#about" className="hover:text-primary-400 transition-colors">Tentang Kami</a></li>
               <li><a href="#services" className="hover:text-primary-400 transition-colors">Layanan</a></li>
               <li><a href="#roadmap" className="hover:text-primary-400 transition-colors">Roadmap</a></li>
               <li><a href="#" className="hover:text-primary-400 transition-colors">Karir</a></li>
             </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 Arawetel Platform. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Draft V1 - Planning Document
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
