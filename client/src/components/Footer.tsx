import { Link } from "wouter";
import { MapPin, Phone, Mail, Instagram, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple via-orange to-yellow"></div>
      <div className="absolute top-20 right-20 w-96 h-96 bg-purple/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-64 h-64 bg-orange/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple to-orange flex items-center justify-center">
                <img src="/assets/logo-laped.png" alt="LaPed" className="w-7 h-7 object-contain" />
              </div>
              <div>
                <span className="font-heading font-extrabold text-xl text-white">LaPed</span>
                <span className="text-[8px] font-bold uppercase tracking-[0.3em] text-orange block">Zone ID</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Platform sewa lapangan olahraga terbesar di Cikarang & Bekasi. Temukan, booking, dan mainkan lapangan favorit Anda.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-xl bg-white/10 hover:bg-purple flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/10 hover:bg-orange flex items-center justify-center transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-6">Menu</h4>
            <ul className="space-y-3">
              {[
                { name: "Beranda", href: "/" },
                { name: "Cari Lapangan", href: "/explore" },
                { name: "Komunitas", href: "/community" },
                { name: "Mitra", href: "/partner" },
              ].map(link => (
                <li key={link.name}>
                  <Link href={link.href} className="text-slate-400 hover:text-orange transition-colors text-sm font-medium">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-6">Layanan</h4>
            <ul className="space-y-3">
              {["Sewa Lapangan", "Booking Online", "Komunitas Olahraga", "Event & Turnamen", "Membership"].map(item => (
                <li key={item}>
                  <span className="text-slate-400 hover:text-orange transition-colors text-sm font-medium cursor-pointer">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-6">Kontak</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-400 text-sm">
                <MapPin className="w-5 h-5 text-purple shrink-0 mt-0.5" />
                <span>Jl. Gatot Subroto No. 45, Cikarang Utara, Bekasi</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm">
                <Phone className="w-5 h-5 text-purple shrink-0" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm">
                <Mail className="w-5 h-5 text-purple shrink-0" />
                <span>hello@laped.co.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">2026 LaPed Zone ID. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-slate-500">
            <span className="hover:text-orange cursor-pointer transition-colors">Kebijakan Privasi</span>
            <span className="hover:text-orange cursor-pointer transition-colors">Syarat & Ketentuan</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
