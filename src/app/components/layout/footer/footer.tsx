  

import React from 'react';
import { 
 
  Phone,
  Mail,
  MessageSquare
} from 'lucide-react';

/**
 * Ecommerce Footer Component
 * 
 * A high-fidelity Next.js + Tailwind CSS component based on the provided reference.
 * Features a multi-column layout with brand info, navigation, support, and social links.
 */

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#f3faf9] font-['Be_Vietnam_Pro',sans-serif] text-[#4a3a35] pt-16 border-t border-[#f0ebe7]">
      <div className="max-w-7xl mx-auto px-6 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex flex-col gap-2">
              <h2 className="text-4xl font-bold tracking-tight text-[#4a3a35]">IndahMall</h2>
              <p className="text-sm text-[#8d7a74] max-w-xs leading-relaxed">
                Solusi jual beli barang mudah hanya di IndahMall
              </p>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" 
                alt="App Store" 
                className="h-10 w-auto"
              />
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" 
                alt="Google Play" 
                className="h-10 w-auto"
              />
            </div>
            
            {/* <div className="pt-2">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#8d7a74] mb-2">Member dari:</p>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg text-[#c88f7c]">iDEA</span>
              </div>
            </div> */}
          </div>

          {/* IndahMall Navigation */}
          <div>
            <h3 className="text-lg font-bold mb-6">IndahMall</h3>
            <ul className="space-y-4">
              <FooterLink label="Tentang Kami" />
              <FooterLink label="Komunitas IndahMall" />
              <FooterLink label="Artikel & Edukasi" />
              <FooterLink label="Kebijakan Privasi" />
              <FooterLink label="Mulai Berjualan" />
              <FooterLink label="IndahMall Premium" />
              <FooterLink label="Ketentuan Umum" />
              <FooterLink label="Pusat Bantuan" />
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-lg font-bold mb-6">Punya Pertanyaan</h3>
            <p className="text-sm text-[#8d7a74] mb-6 leading-relaxed">
              Hubungi layanan pelanggan kami:
            </p>
            <ul className="space-y-5">
              <ContactItem 
                icon={<Phone size={18} />} 
                text="(+62) 123 4567 4140" 
              />
              <ContactItem 
                icon={<Mail size={18} />} 
                text="care@testIndah.id" 
              />
              <li className="pt-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#8d7a74] mb-2">Direktorat Jenderal</p>
                <p className="text-[11px] text-[#8d7a74] leading-relaxed uppercase tracking-tight">
                  Perlindungan Konsumen dan Tertib Niaga Kementerian Perdagangan RI
                </p>
              </li>
              <ContactItem 
                icon={<Phone size={18} />} 
                text="(+62) 123 1234 1010" 
              />
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-bold mb-6">Ikuti Kami</h3>
            <div className="flex gap-4">
              {/* <SocialIcon icon={<Mail size={24} />} /> */}
              <a href="https://www.facebook.com/yourpage" target="_blank" rel="noopener noreferrer">
                <img 
                  src="https://toco.id/icons/facebook.svg" 
                  alt="Facebook" 
                  className="h-10 w-auto"
                />
              </a>
              <a href="https://www.twitter.com/yourpage" target="_blank" rel="noopener noreferrer">
                <img 
                  src="https://toco.id/icons/twitter.svg" 
                  alt="Twitter" 
                  className="h-10 w-auto"
                />
              </a>
              <a href="https://www.youtube.com/yourpage" target="_blank" rel="noopener noreferrer">
                <img 
                  src="https://toco.id/icons/youtube.svg" 
                  alt="Youtube" 
                  className="h-10 w-auto"
                />
              </a>
              <a href="https://www.instagram.com/yourpage" target="_blank" rel="noopener noreferrer">
                <img 
                  src="https://toco.id/icons/instagram.svg" 
                  alt="Instagram" 
                  className="h-10 w-auto"
                />
              </a>
              <a href="https://www.tiktok.com/@indahmall" target="_blank" rel="noopener noreferrer">
                <img 
                  src="https://toco.id/icons/tiktok.svg" 
                  alt="TikTok" 
                  className="h-10 w-auto"
                />
              </a>
               
              <a href="https://www.facebook.com/yourpage" target="_blank" rel="noopener noreferrer">
                <img 
                  src="https://toco.id/icons/facebook.svg" 
                  alt="Facebook" 
                  className="h-10 w-auto"
                />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#34c388] py-4">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-[11px] font-medium text-[#4a3a35]">
            ©{currentYear} PT IndahMall. Segala Hak Cipta Dilindungi
          </p>
        </div>
      </div>
    </footer>
  );
};

const FooterLink = ({ label}:{ label: string }) => (
  <li>
    <a 
      href="#" 
      className="text-sm text-[#8d7a74] hover:text-[#c88f7c] transition-colors"
    >
      {label}
    </a>
  </li>
);

const ContactItem = ({ icon, text }:{ icon: React.ReactNode; text: string }) => (
  <li className="flex items-center gap-3">
    <div className="text-[#c88f7c]">
      {icon}
    </div>
    <span className="text-sm font-medium text-[#4a3a35]">{text}</span>
  </li>
);

 

export default Footer;