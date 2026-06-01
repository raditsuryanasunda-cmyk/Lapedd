import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import VenueCard from "@/components/VenueCard";
import { MOCK_VENUES, CATEGORIES } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, SlidersHorizontal, MapPin, Star } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export default function Explore() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([50000, 300000]);

  const filteredVenues = MOCK_VENUES.filter(venue => {
    const matchesSearch = venue.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          venue.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(venue.type);
    const matchesPrice = venue.pricePerHour >= priceRange[0] && venue.pricePerHour <= priceRange[1];
    return matchesSearch && matchesCategory && matchesPrice;
  });

  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy flex flex-col font-sans">
      <Navbar />

      {/* Hero Header */}
      <div className="bg-gradient-to-br from-purple to-purple/90 pt-32 pb-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <Badge className="bg-white/20 text-white border-white/30 mb-4 font-bold text-xs">Cari Lapangan</Badge>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4 tracking-tight">Temukan Lapangan Terbaik</h1>
            <p className="text-white/80 text-lg mb-8">Jelajahi semua venue olahraga di Cikarang & Bekasi. Pilih berdasarkan kategori, lokasi, atau harga.</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-12 relative z-10 flex-grow pb-20">
        {/* Search Bar */}
        <div className="bg-white dark:bg-navy rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-4 mb-8">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-purple w-5 h-5" />
              <Input
                placeholder="Cari nama lapangan atau lokasi..."
                className="pl-12 h-12 rounded-xl text-base border-slate-200 dark:border-slate-700"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="h-12 px-6 gap-2 rounded-xl font-bold border-slate-200 dark:border-slate-700">
                  <SlidersHorizontal className="w-4 h-4" /> Filter
                </Button>
              </SheetTrigger>
              <SheetContent className="rounded-l-3xl">
                <SheetHeader><SheetTitle className="font-bold text-lg">Filter Pencarian</SheetTitle></SheetHeader>
                <div className="py-6 space-y-8">
                  <div>
                    <h4 className="font-bold mb-4">Kategori Olahraga</h4>
                    <div className="space-y-3">
                      {CATEGORIES.map(cat => (
                        <div key={cat.name} className="flex items-center space-x-2">
                          <Checkbox id={`cat-${cat.name}`} checked={selectedCategories.includes(cat.name)} onCheckedChange={() => toggleCategory(cat.name)} />
                          <label htmlFor={`cat-${cat.name}`} className="text-sm font-medium">{cat.name}</label>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-4">
                      <h4 className="font-bold">Rentang Harga</h4>
                      <span className="text-sm text-muted-foreground">{priceRange[0]/1000}k - {priceRange[1]/1000}k</span>
                    </div>
                    <Slider defaultValue={[50000, 300000]} max={500000} step={10000} value={priceRange} onValueChange={setPriceRange} />
                  </div>
                </div>
                <div className="flex gap-3 mt-8">
                  <Button variant="outline" className="flex-1 rounded-xl" onClick={() => { setSelectedCategories([]); setPriceRange([50000, 300000]); }}>Reset</Button>
                  <Button className="flex-1 rounded-xl bg-purple text-white">Terapkan</Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Category Chips */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
          <button onClick={() => setSelectedCategories([])} className={`shrink-0 px-4 py-2 rounded-full text-sm font-bold transition-all ${selectedCategories.length === 0 ? "bg-purple text-white" : "bg-white dark:bg-navy border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-purple hover:text-purple"}`}>
            Semua
          </button>
          {CATEGORIES.map(cat => (
            <button key={cat.name} onClick={() => toggleCategory(cat.name)} className={`shrink-0 px-4 py-2 rounded-full text-sm font-bold transition-all flex items-center gap-2 ${selectedCategories.includes(cat.name) ? "bg-purple text-white" : "bg-white dark:bg-navy border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-purple hover:text-purple"}`}>
              <cat.icon className="w-4 h-4" /> {cat.name}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold font-heading text-navy dark:text-white">
            Menampilkan {filteredVenues.length} Venue
          </h2>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Urutkan:</span>
            <select className="bg-transparent border-none font-medium text-foreground focus:ring-0 cursor-pointer">
              <option>Rekomendasi</option>
              <option>Harga Terendah</option>
              <option>Rating Tertinggi</option>
            </select>
          </div>
        </div>

        {filteredVenues.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredVenues.map((venue, i) => (
              <motion.div key={venue.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <VenueCard venue={venue} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white dark:bg-navy rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700">
            <Filter className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-700 dark:text-slate-300 mb-2">Tidak ada venue ditemukan</h3>
            <p className="text-slate-500">Coba ubah kata kunci atau filter pencarianmu.</p>
            <Button variant="link" className="mt-2 text-purple" onClick={() => { setSearchQuery(""); setSelectedCategories([]); }}>Reset Pencarian</Button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
