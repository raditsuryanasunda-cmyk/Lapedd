import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import VenueCard from "@/components/VenueCard";
import { MOCK_VENUES, CATEGORIES } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Calendar as CalendarIcon, ChevronRight, Star, TrendingUp, Newspaper, ArrowRight, Trophy, Gift, CreditCard, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import heroImg from "@assets/generated_images/hero_background_of_diverse_people_playing_sports_like_futsal_and_badminton_energetically.png";

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();
  const [userPoints, setUserPoints] = useState(1250);

  const newsItems = [
    { id: 1, title: "Timnas Indonesia vs Thailand: Duel Klasik di Stadion Patriot Bekasi Besok!", category: "Sepak Bola", date: "Baru Saja", image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=400" },
    { id: 2, title: "Turnamen Badminton Cikarang Open 2026 Resmi Dibuka, Hadiah Puluhan Juta!", category: "Badminton", date: "2 jam yang lalu", image: "https://images.unsplash.com/photo-1626225967045-9c76db7b3ed4?auto=format&fit=crop&q=80&w=400" },
    { id: 3, title: "Fasilitas Olahraga di Jababeka Semakin Lengkap dengan Area Lari Baru", category: "Fasilitas", date: "Kemarin", image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=400" },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setLocation("/explore");
  };

  const handleRedeem = (points: number, reward: string) => {
    if (userPoints >= points) {
      setUserPoints(prev => prev - points);
      toast({
        title: "Penukaran Berhasil!",
        description: `Kamu telah menukarkan ${points} poin dengan ${reward}.`,
      });
    } else {
      toast({
        title: "Poin Tidak Cukup",
        description: "Yuk mabar lagi buat kumpulin poin!",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-navy flex flex-col font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={heroImg} alt="Sports Action" className="w-full h-full object-cover scale-105" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/60 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10 pt-20">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple/20 border border-purple/30 backdrop-blur-md mb-8">
              <span className="w-2 h-2 rounded-full bg-orange animate-pulse"></span>
              <span className="text-white font-bold text-xs tracking-widest uppercase">Lapangan Pedia - Cikarang & Bekasi</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-heading font-bold text-white leading-tight mb-6 tracking-tight">
              Temukan Lapangan, <br />
              <span className="text-gradient">Wujudkan Kemenangan.</span>
            </h1>
            <p className="text-white/70 text-lg mb-8 max-w-xl">Platform sewa lapangan olahraga terbesar di Cikarang & Bekasi. Booking futsal, badminton, basket, dan lainnya dengan mudah.</p>

            <div className="bg-white p-2 rounded-2xl shadow-2xl max-w-2xl flex flex-col md:flex-row gap-2">
              <div className="flex-1 flex items-center px-6 py-3 md:py-0">
                <Search className="w-5 h-5 text-purple mr-3" />
                <Input
                  type="text"
                  placeholder="Cari lapangan favorit..."
                  className="border-none shadow-none focus-visible:ring-0 px-0 h-10 text-lg font-medium"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button size="lg" className="rounded-xl h-14 px-10 font-bold text-lg bg-orange hover:bg-orange/90 text-white shadow-lg shadow-orange/25" onClick={handleSearch}>
                Cari Lapangan
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4">
          <div className="flex gap-4 overflow-x-auto pb-2">
            {CATEGORIES.map((cat) => (
              <button key={cat.name} className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-purple hover:text-purple transition-colors shadow-sm shrink-0 font-semibold text-sm">
                <cat.icon className="w-4 h-4" /> {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Poin Info Section */}
      <section className="py-16 bg-gradient-to-br from-purple via-purple to-orange text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/assets/logo-laped.png')] opacity-5 bg-center bg-cover"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Trophy className="w-10 h-10 text-yellow" />
                <h2 className="text-4xl font-heading font-bold tracking-tight">Sistem Poin LaPed</h2>
              </div>
              <p className="text-white/80 text-lg mb-8">Setiap mabar dan booking di LaPed, kamu dapetin poin yang bisa dituker sama hadiah menarik atau diskon sewa lapangan!</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-6 rounded-2xl">
                  <h4 className="font-bold mb-2 flex items-center gap-2"><CreditCard className="w-5 h-5 text-yellow" /> Cara Dapetin Poin</h4>
                  <ul className="text-sm text-white/70 space-y-2 font-medium">
                    <li>• Booking Lapangan: +50 Poin</li>
                    <li>• Ikut Mabar Komunitas: +20 Poin</li>
                    <li>• Beri Ulasan: +10 Poin</li>
                  </ul>
                </div>
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-6 rounded-2xl">
                  <h4 className="font-bold mb-2 flex items-center gap-2"><Gift className="w-5 h-5 text-yellow" /> Cara Penukaran</h4>
                  <ul className="text-sm text-white/70 space-y-2 font-medium">
                    <li className="flex justify-between items-center cursor-pointer hover:text-white" onClick={() => handleRedeem(500, "Diskon Rp 25.000")}>
                      <span>• 500 Poin: Diskon Rp 25k</span>
                      <Badge variant="outline" className="text-[8px] text-yellow border-yellow">TUKAR</Badge>
                    </li>
                    <li className="flex justify-between items-center cursor-pointer hover:text-white" onClick={() => handleRedeem(1000, "Diskon Rp 60.000")}>
                      <span>• 1000 Poin: Diskon Rp 60k</span>
                      <Badge variant="outline" className="text-[8px] text-yellow border-yellow">TUKAR</Badge>
                    </li>
                    <li className="flex justify-between items-center cursor-pointer hover:text-white" onClick={() => handleRedeem(2000, "Gratis 1 Jam Main")}>
                      <span>• 2000 Poin: Gratis 1 Jam</span>
                      <Badge variant="outline" className="text-[8px] text-yellow border-yellow">TUKAR</Badge>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="bg-white text-navy dark:bg-navy dark:text-white p-8 rounded-3xl shadow-2xl flex flex-col items-center max-w-sm w-full border border-slate-100 dark:border-slate-700">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">Poin Kamu Saat Ini</p>
                <p className="text-6xl font-heading font-bold tracking-tight mb-4 text-purple">{userPoints.toLocaleString()}</p>
                <Badge className="bg-orange text-white mb-8 font-bold">GOLD MEMBER</Badge>
                <Button className="w-full h-12 rounded-xl font-bold bg-purple text-white hover:bg-purple/90 shadow-lg shadow-purple/25" onClick={() => handleRedeem(500, "Diskon Eksklusif")}>Tukar Hadiah Sekarang</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-heading font-bold tracking-tight mb-2">Berita Olahraga Terbaru</h2>
              <p className="text-muted-foreground font-medium">Update terkini dari dunia olahraga lokal & nasional</p>
            </div>
            <Button variant="outline" className="rounded-full font-bold border-2 border-purple text-purple hover:bg-purple hover:text-white">Semua Berita</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {newsItems.map((news) => (
              <motion.div key={news.id} whileHover={{ y: -10 }} className="group cursor-pointer">
                <div className="rounded-3xl overflow-hidden bg-white dark:bg-navy shadow-lg border border-slate-200 dark:border-slate-700 h-full card-shadow hover:card-shadow-hover transition-all">
                  <div className="h-56 relative overflow-hidden">
                    <img src={news.image} alt={news.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <Badge className="absolute top-4 left-4 bg-orange text-white font-bold">{news.category}</Badge>
                  </div>
                  <div className="p-8">
                    <p className="text-xs font-bold text-purple uppercase tracking-widest mb-3">{news.date}</p>
                    <h3 className="text-xl font-bold leading-tight group-hover:text-orange transition-colors mb-4">{news.title}</h3>
                    <div className="flex items-center text-purple font-bold text-sm">
                      Baca Selengkapnya <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Venues */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold tracking-tight mb-4">Paling Sering Digunakan</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-medium text-lg">Lapangan favorit para atlet Cikarang dengan rating terbaik.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_VENUES.slice(0, 3).map((venue) => (
              <VenueCard key={venue.id} venue={venue} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
