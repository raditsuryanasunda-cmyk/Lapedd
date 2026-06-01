import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Zap, BarChart3, ShieldCheck, ArrowRight, Smartphone, QrCode, TrendingUp, Users, DollarSign, Star, Check, Quote, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const partners = [
  { name: "Jababeka", category: "Kawasan Industri", logo: "J" },
  { name: "Lippo Cikarang", category: "Properti", logo: "L" },
  { name: "Deltamas", category: "Kota Mandiri", logo: "D" },
  { name: "Gor Patriot", category: "Fasilitas Publik", logo: "G" },
  { name: "Vida Bekasi", category: "Properti", logo: "V" },
  { name: "Cikarang Sport", category: "Venue", logo: "C" },
];

const testimonials = [
  { name: "Andi Wijaya", role: "Owner, Gor Patriot", text: "Sejak bergabung dengan LaPed, okupansi lapangan kami naik 40%. Sistem booking otomatis sangat membantu operasional.", rating: 5 },
  { name: "Dewi Kusuma", role: "Manager, Jababeka Hall", text: "Dashboard analytics membantu kami memahami pola booking. Sekarang kami bisa optimalkan harga di jam sibuk.", rating: 5 },
  { name: "Rudi Hartono", role: "Owner, Cikarang Sport", text: "Pembayaran digital via QRIS sangat memudahkan. Dana masuk otomatis ke rekening. Sangat recommended!", rating: 4 },
];

const stats = [
  { label: "Venue Partner", value: "48", icon: Zap, color: "bg-purple/10 text-purple" },
  { label: "Booking/Bulan", value: "1,240", icon: BarChart3, color: "bg-orange/10 text-orange" },
  { label: "Pengguna Aktif", value: "3,420", icon: Users, color: "bg-blue/10 text-blue" },
  { label: "Pendapatan", value: "Rp 2.1M", icon: DollarSign, color: "bg-green-500/10 text-green-600" },
];

export default function Partner() {
  return (
    <div className="min-h-screen bg-white dark:bg-navy flex flex-col font-sans">
      <Navbar />

      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-purple via-purple to-orange pt-32 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/assets/logo-laped.png')] opacity-5 bg-center bg-cover"></div>
        <div className="absolute top-10 right-10 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-orange/20 rounded-full blur-3xl"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="bg-white/20 text-white border-white/30 mb-6 font-bold text-xs">LaPed Business Solution</Badge>
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6 tracking-tight">Jadilah Mitra LaPed</h1>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">Digitalisasikan venue olahragamu. Tingkatkan okupansi, kelola booking otomatis, dan maksimalkan pendapatan dengan platform terbesar di Cikarang & Bekasi.</p>
            <div className="flex gap-4 justify-center">
              <Button className="bg-white text-purple hover:bg-white/90 font-bold px-8 h-14 rounded-xl shadow-lg text-lg">Daftar Sekarang</Button>
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 font-bold px-8 h-14 rounded-xl text-lg">Pelajari Fitur</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="container mx-auto px-4 -mt-16 relative z-10">
        <div className="bg-white dark:bg-navy rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="text-center">
              <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center mx-auto mb-3`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <p className="text-3xl font-bold text-navy dark:text-white mb-1">{stat.value}</p>
              <p className="text-xs font-medium text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 flex-grow py-20">
        {/* Features Section */}
        <div className="text-center mb-16">
          <Badge className="bg-purple/10 text-purple border-purple/20 mb-4 font-bold">Fitur Unggulan</Badge>
          <h2 className="text-3xl font-heading font-bold text-navy dark:text-white mb-4 tracking-tight">Mengapa Bergabung dengan LaPed?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Platform manajemen venue terlengkap dengan teknologi modern untuk mengoptimalkan bisnis olahragamu.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {[
            { icon: Zap, title: "Manajemen Otomatis", desc: "Sistem booking 24 jam tanpa admin manual. Terhindar dari double booking. Notifikasi real-time ke pemilik.", color: "bg-purple/10 text-purple" },
            { icon: BarChart3, title: "Analytics & Laporan", desc: "Dashboard interaktif dengan laporan harian, mingguan, dan bulanan. Analisis jam sibuk dan tren pendapatan.", color: "bg-orange/10 text-orange" },
            { icon: QrCode, title: "Pembayaran Digital", desc: "Dukungan QRIS, E-Wallet (GoPay, DANA, OVO), dan Virtual Account. Dana masuk otomatis ke rekening.", color: "bg-blue/10 text-blue" },
            { icon: ShieldCheck, title: "Keamanan Terjamin", desc: "Sistem rekonsiliasi otomatis, verifikasi booking, dan perlindungan data. Aman dan transparan.", color: "bg-green-500/10 text-green-600" },
            { icon: Smartphone, title: "Kontrol dari HP", desc: "Kelola jadwal, harga, dan promo kapanpun dari aplikasi. Tidak perlu di venue 24/7.", color: "bg-yellow/10 text-yellow" },
            { icon: TrendingUp, title: "Promosi Otomatis", desc: "Venue dipromosikan ke 50.000+ user aktif di platform. Meningkatkan visibilitas dan okupansi.", color: "bg-purple/10 text-purple" },
          ].map((feature, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy h-full card-shadow hover:card-shadow-hover transition-all group">
                <CardContent className="p-8">
                  <div className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-navy dark:text-white mb-3">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Partner Logos */}
        <div className="text-center mb-12">
          <h2 className="text-2xl font-heading font-bold text-navy dark:text-white mb-8">Partner Kami</h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
            {partners.map((partner, i) => (
              <div key={i} className="flex flex-col items-center gap-2 p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy hover:border-purple/50 hover:shadow-lg transition-all cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-purple/10 flex items-center justify-center text-purple font-bold text-xl">{partner.logo}</div>
                <div className="text-center">
                  <p className="text-xs font-bold text-navy dark:text-white">{partner.name}</p>
                  <p className="text-[10px] text-muted-foreground">{partner.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <Badge className="bg-orange/10 text-orange border-orange/20 mb-4 font-bold">Testimonial</Badge>
            <h2 className="text-3xl font-heading font-bold text-navy dark:text-white tracking-tight">Apa Kata Mitra Kami?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Card key={i} className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy card-shadow">
                <CardContent className="p-6">
                  <Quote className="w-8 h-8 text-purple/20 mb-4" />
                  <p className="text-sm text-slate-700 dark:text-slate-300 mb-6 leading-relaxed">{t.text}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-sm text-navy dark:text-white">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                    <div className="flex">
                      {[...Array(t.rating)].map((_, j) => (
                        <Star key={j} className="w-4 h-4 text-yellow fill-yellow" />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Registration CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge className="bg-purple/10 text-purple border-purple/20 mb-4 font-bold">Daftar Mitra</Badge>
            <h2 className="text-3xl font-heading font-bold text-navy dark:text-white mb-4 tracking-tight">Mulai Perjalanan Bisnismu</h2>
            <p className="text-muted-foreground mb-6">Isi form di bawah dan tim kami akan menghubungi dalam 1x24 jam untuk proses verifikasi venue.</p>
            <div className="space-y-4">
              {[
                "Setup cepat dalam 3 hari",
                "Dukungan teknis 24/7",
                "Pelatihan admin venue gratis",
                "Komisi transparan 5% per booking"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-purple/10 flex items-center justify-center">
                    <Check className="w-3 h-3 text-purple" />
                  </div>
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <Card className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy card-shadow">
            <CardContent className="p-8">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground">Nama Pemilik</label>
                    <Input placeholder="Nama lengkap" className="h-12 rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground">No. WhatsApp</label>
                    <Input placeholder="0812xxxx" className="h-12 rounded-xl" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground">Nama Venue</label>
                  <Input placeholder="LaPed Arena Center" className="h-12 rounded-xl" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground">Alamat Venue</label>
                  <Input placeholder="Jl. Gatot Subroto No. 45, Cikarang" className="h-12 rounded-xl" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground">Jenis Olahraga</label>
                  <div className="flex gap-2 flex-wrap">
                    {["Futsal", "Badminton", "Basket", "Tennis", "Voli"].map((s) => (
                      <Badge key={s} variant="outline" className="rounded-full px-4 py-2 cursor-pointer hover:bg-purple hover:text-white hover:border-purple transition-colors">{s}</Badge>
                    ))}
                  </div>
                </div>
                <Button className="w-full h-14 rounded-xl bg-purple text-white font-bold text-lg shadow-lg shadow-purple/25 hover:bg-purple/90">
                  Ajukan Pendaftaran <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
