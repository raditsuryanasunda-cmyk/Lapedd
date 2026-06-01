import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MOCK_VENUES, MOCK_USER } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { MapPin, Star, Clock, CheckCircle2, MessageSquare, Send, CreditCard, QrCode, Ticket, Banknote, ChevronRight, Heart, Share2, Wifi, ShowerHead, Car, Coffee, Dumbbell, Lock, Droplets } from "lucide-react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { motion } from "framer-motion";

const facilityIcons: Record<string, any> = {
  "Wifi": Wifi, "ShowerHead": ShowerHead, "Locker": Lock, "Canteen": Coffee,
  "Parking": Car, "Toilet": Droplets, "Gym": Dumbbell, "Pro Shop": CreditCard,
  "Water Refill": Droplets, "Lighting": Star, "Bench": Coffee,
  "Vending Machine": Coffee, "Cafe": Coffee, "Musholla": Star, "Parking Luas": Car,
  "Green Area": Star, "Canteen": Coffee
};

export default function VenueDetails() {
  const [, params] = useRoute("/venue/:id");
  const [, setLocation] = useLocation();
  const venueId = params?.id;
  const venue = MOCK_VENUES.find(v => v.id === venueId);

  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>("08:00");
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<string | null>(null);
  const [paymentSubMethod, setPaymentSubMethod] = useState<string | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);

  const [comments, setComments] = useState([
    { id: 1, user: "Davi Kurniawan", text: "Lapangan mantap, rumputnya masih empuk banget!", rating: 5, date: "3 hari lalu", avatar: "D" },
    { id: 2, user: "Ghina Nabila", text: "Parkirnya luas, kantinnya enak-enak snacknya.", rating: 4, date: "1 minggu lalu", avatar: "G" },
    { id: 3, user: "Rizky Pratama", text: "Pencahayaan sangat bagus untuk main malam. Recommended!", rating: 5, date: "2 minggu lalu", avatar: "R" },
  ]);
  const [newComment, setNewComment] = useState("");

  if (!venue) return null;

  const handleBooking = () => {
    setIsBookingOpen(false);
    setIsSuccessOpen(true);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-navy flex flex-col font-sans">
      <Navbar />

      <div className="container mx-auto px-4 pt-28 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Badge className="bg-purple text-white font-bold text-xs">{venue.type}</Badge>
                <div className="flex items-center text-yellow font-bold">
                  <Star className="w-4 h-4 fill-current mr-1" /> {venue.rating}
                </div>
                <span className="text-xs text-muted-foreground">({venue.reviewCount} ulasan)</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-heading font-bold text-navy dark:text-white tracking-tight mb-3">{venue.name}</h1>
              <p className="flex items-center text-muted-foreground font-medium">
                <MapPin className="w-4 h-4 mr-2 text-purple" /> {venue.address}
              </p>
            </div>

            {/* Main Image */}
            <div className="rounded-3xl overflow-hidden h-[400px] shadow-xl relative group">
              <img src={venue.image} alt={venue.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute bottom-4 right-4 flex gap-2">
                <button onClick={() => setIsFavorite(!isFavorite)} className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${isFavorite ? 'bg-red-500 text-white' : 'bg-white/90 text-slate-600 hover:bg-white'}`}>
                  <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                </button>
                <button className="w-10 h-10 rounded-xl bg-white/90 text-slate-600 flex items-center justify-center hover:bg-white transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Info Card */}
            <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-8 border border-slate-200 dark:border-slate-700">
              <h2 className="text-xl font-bold text-navy dark:text-white mb-4 tracking-tight">Informasi Lapangan</h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">{venue.description}</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {venue.facilities.map(f => {
                  const IconComponent = facilityIcons[f] || CheckCircle2;
                  return (
                    <div key={f} className="flex items-center gap-2 text-sm font-medium bg-white dark:bg-navy p-3 rounded-xl border border-slate-200 dark:border-slate-700">
                      <IconComponent className="w-4 h-4 text-purple" /> {f}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white dark:bg-navy rounded-2xl p-8 border border-slate-200 dark:border-slate-700">
              <h2 className="text-xl font-bold text-navy dark:text-white mb-6 flex items-center gap-2 tracking-tight">
                <MessageSquare className="w-5 h-5 text-purple" /> Ulasan Pengguna
              </h2>
              <div className="space-y-6 mb-8">
                {comments.map(c => (
                  <div key={c.id} className="p-5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-purple/10 flex items-center justify-center text-purple font-bold text-sm">{c.avatar}</div>
                        <p className="font-bold text-sm text-navy dark:text-white">{c.user}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{c.date}</span>
                    </div>
                    <div className="flex mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < c.rating ? "text-yellow fill-yellow" : "text-slate-300"}`} />
                      ))}
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 text-sm">{c.text}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <Input placeholder="Tulis komentar..." className="rounded-xl h-12 border-slate-200 dark:border-slate-700" value={newComment} onChange={(e) => setNewComment(e.target.value)} />
                <Button className="h-12 w-12 rounded-xl bg-purple text-white hover:bg-purple/90" onClick={() => {
                  if (newComment.trim()) {
                    setComments([{ id: Date.now(), user: MOCK_USER.name, text: newComment, rating: 5, date: "Baru saja", avatar: MOCK_USER.name[0] }, ...comments]);
                    setNewComment("");
                  }
                }}><Send className="w-5 h-5" /></Button>
              </div>
            </div>
          </div>

          {/* Right Sidebar - Sticky */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              <Card className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy card-shadow overflow-hidden">
                <div className="bg-purple p-6 text-white">
                  <p className="text-xs text-white/70 mb-1">Harga per Jam</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold tracking-tight">Rp {venue.pricePerHour.toLocaleString()}</span>
                  </div>
                </div>
                <div className="p-6 space-y-3">
                  <Button className="w-full h-14 rounded-xl bg-orange text-white font-bold text-lg shadow-lg shadow-orange/25 hover:bg-orange/90" onClick={() => setIsBookingOpen(true)}>
                    Booking Sekarang
                  </Button>
                  <Button variant="outline" className="w-full h-14 rounded-xl border-slate-200 dark:border-slate-700 font-bold text-navy dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800" onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${venue.coordinates.lat},${venue.coordinates.lng}`, '_blank')}>
                    <MapPin className="w-4 h-4 mr-2" /> Lihat Lokasi
                  </Button>
                </div>
              </Card>

              {/* Quick Info */}
              <Card className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy card-shadow">
                <CardContent className="p-5">
                  <h3 className="font-bold text-navy dark:text-white mb-3 text-sm">Detail</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Lokasi</span>
                      <span className="font-medium text-navy dark:text-white">{venue.location}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Rating</span>
                      <span className="font-medium text-yellow flex items-center gap-1"><Star className="w-3 h-3 fill-yellow" /> {venue.rating}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Ulasan</span>
                      <span className="font-medium text-navy dark:text-white">{venue.reviewCount}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Fasilitas</span>
                      <span className="font-medium text-navy dark:text-white">{venue.facilities.length}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Dialog */}
      <Dialog open={isBookingOpen} onOpenChange={setIsBookingOpen}>
        <DialogContent className="sm:max-w-3xl rounded-3xl p-0 overflow-hidden max-h-[90vh]">
          <div className="bg-purple p-6 text-white">
            <h2 className="text-xl font-bold tracking-tight">Detail Pembayaran</h2>
            <p className="text-sm text-white/70">{venue.name}</p>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <label className="text-xs font-bold uppercase text-muted-foreground block mb-3">Pilih Tanggal & Jam</label>
                <Calendar mode="single" selected={date} onSelect={setDate} className="border rounded-2xl p-2 bg-slate-50 dark:bg-slate-800 mb-4" />
                <div className="grid grid-cols-3 gap-2">
                  {["08:00", "09:00", "10:00", "15:00", "19:00", "20:00"].map(t => (
                    <Button key={t} variant={selectedTime === t ? "default" : "outline"} className={`rounded-xl font-bold text-sm ${selectedTime === t ? "bg-purple text-white" : "border-slate-200 dark:border-slate-700"}`} onClick={() => setSelectedTime(t)}>{t}</Button>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <label className="text-xs font-bold uppercase text-muted-foreground block">Metode Pembayaran</label>
              <div className="space-y-4">
                <div className="border rounded-2xl p-4 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700">
                  <p className="text-[10px] font-bold uppercase text-purple mb-3">Virtual Account (Bank)</p>
                  <div className="grid grid-cols-2 gap-2">
                    {["BCA", "Mandiri", "BNI", "BRI", "Permata"].map(bank => (
                      <Button key={bank} variant={paymentSubMethod === bank ? "default" : "outline"} className={`rounded-lg h-10 text-xs font-bold ${paymentSubMethod === bank ? "bg-purple text-white" : "border-slate-200 dark:border-slate-700"}`} onClick={() => {setPaymentMethod("va"); setPaymentSubMethod(bank)}}>{bank}</Button>
                    ))}
                  </div>
                </div>
                <div className="border rounded-2xl p-4 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700">
                  <p className="text-[10px] font-bold uppercase text-purple mb-3">E-Wallet</p>
                  <div className="grid grid-cols-3 gap-2">
                    {["GoPay", "OVO", "DANA"].map(wallet => (
                      <Button key={wallet} variant={paymentSubMethod === wallet ? "default" : "outline"} className={`rounded-lg h-10 text-xs font-bold ${paymentSubMethod === wallet ? "bg-purple text-white" : "border-slate-200 dark:border-slate-700"}`} onClick={() => {setPaymentMethod("ewallet"); setPaymentSubMethod(wallet)}}>{wallet}</Button>
                    ))}
                  </div>
                </div>
                <Button variant={paymentMethod === "qris" ? "default" : "outline"} className={`w-full rounded-2xl h-14 font-bold flex gap-3 ${paymentMethod === "qris" ? "bg-purple text-white" : "border-slate-200 dark:border-slate-700"}`} onClick={() => {setPaymentMethod("qris"); setPaymentSubMethod("QRIS")}}>
                  <QrCode className="w-5 h-5" /> Bayar pakai QRIS
                </Button>
              </div>
            </div>
          </div>
          <div className="flex-row gap-4 border-t p-6 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-muted-foreground uppercase">Total Bayar</span>
              <p className="text-2xl font-bold tracking-tight text-purple">Rp {venue.pricePerHour.toLocaleString()}</p>
            </div>
            <Button className="h-14 px-10 rounded-xl font-bold text-lg bg-purple text-white hover:bg-purple/90" disabled={!paymentMethod} onClick={handleBooking}>Konfirmasi</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Success Dialog */}
      <Dialog open={isSuccessOpen} onOpenChange={setIsSuccessOpen}>
        <DialogContent className="sm:max-w-md rounded-3xl p-0 overflow-hidden">
          <div className="bg-purple p-10 text-white text-center">
            <CheckCircle2 className="w-16 h-16 text-white mx-auto mb-4" />
            <h2 className="text-3xl font-bold tracking-tight">Pembayaran Berhasil!</h2>
          </div>
          <div className="p-8">
            <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 border-2 border-dashed border-slate-200 dark:border-slate-700 text-center">
              <p className="text-xs font-bold text-muted-foreground uppercase mb-1">KODE BOOKING</p>
              <p className="text-2xl font-bold text-purple mb-4">LAPED-{Math.random().toString(36).substr(2, 6).toUpperCase()}</p>
              <QrCode className="w-32 h-32 mx-auto mb-4 text-purple" />
              <div className="text-sm font-bold text-navy dark:text-white">
                <p>{venue.name}</p>
                <p className="text-muted-foreground">{date ? format(date, "d MMMM yyyy") : ""} | {selectedTime} WIB</p>
              </div>
            </div>
            <Button className="w-full h-14 rounded-xl mt-8 font-bold bg-purple text-white hover:bg-purple/90" onClick={() => setLocation("/")}>Kembali Beranda</Button>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}
