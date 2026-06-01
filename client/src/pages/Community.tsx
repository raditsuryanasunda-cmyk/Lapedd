import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Users, MessageSquare, Trophy, Calendar, Search, Plus, MessageCircle, Zap, Heart, TrendingUp, User, ArrowRight, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const communityStats = {
  totalMembers: "4,280",
  totalGroups: 12,
  weeklyEvents: 8,
  activeNow: "156"
};

const groups = [
  { id: 1, name: "Cikarang Futsal Lovers", members: "1,240", activity: "Sangat Aktif", image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=200", category: "Futsal", description: "Komunitas futsal terbesar di Cikarang. Main setiap Jumat & Minggu malam.", membersList: ["Ahmad", "Dani", "Bima", "+1236"] },
  { id: 2, name: "Badminton Bekasi Community", members: "850", activity: "Aktif", image: "https://images.unsplash.com/photo-1626225967045-9c76db7b3ed4?auto=format&fit=crop&q=80&w=200", category: "Badminton", description: "Komunitas badminton untuk semua level. Latihan rutin & turnamen bulanan.", membersList: ["Siska", "Rina", "Ani", "+847"] },
  { id: 3, name: "Bekasi Basket Squad", members: "610", activity: "Populer", image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=200", category: "Basketball", description: "Street basketball community. Open run setiap Sabtu pagi di Gor Patriot.", membersList: ["Budi", "Joko", "Rudi", "+607"] },
  { id: 4, name: "Cikarang Tennis Club", members: "150", activity: "Baru", image: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&q=80&w=200", category: "Tennis", description: "Tennis enthusiast dari Cikarang & sekitarnya. Coaching tersedia.", membersList: ["Maya", "Dewi", "Tari", "+147"] },
  { id: 5, name: "Jababeka Volley Family", members: "420", activity: "Aktif", image: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&q=80&w=200", category: "Volleyball", description: "Komunitas volleyball dengan semangat keluarga. All skill levels welcome.", membersList: ["Fina", "Lia", "Rani", "+417"] },
  { id: 6, name: "Deltamas Runners", members: "1,010", activity: "Sangat Aktif", image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&q=80&w=200", category: "Running", description: "Lari pagi dan sore di area Deltamas. Event marathon rutin.", membersList: ["Eko", "Arif", "Rama", "+1007"] }
];

const posts = [
  { id: 1, user: "Ahmad Fauzi", avatar: "A", group: "Cikarang Futsal Lovers", time: "10 menit lalu", text: "Kurang 2 orang lagi buat mabar jam 7 malam ini di LaPed Arena! Join gas?", comments: 24, likes: 15, image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=600" },
  { id: 2, user: "Siska Putri", avatar: "S", group: "Badminton Bekasi", time: "1 jam lalu", text: "Ada yang tau lapangan badminton yang kosong sabtu pagi daerah Tambun? Butuh buat event komunitas.", comments: 5, likes: 8, image: null },
  { id: 3, user: "Budi Santoso", avatar: "B", group: "Bekasi Basket Squad", time: "3 jam lalu", text: "Mabar basket malam ini di Gor Patriot! Yang mau join langsung komen di bawah. Slot terbatas 15 orang.", comments: 12, likes: 32, image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=600" },
  { id: 4, user: "Maya Lestari", avatar: "M", group: "Cikarang Tennis Club", time: "Kemarin", text: "Hasil coaching hari ini. Progres forehand sudah lebih konsisten! Thanks coach Andi.", comments: 8, likes: 21, image: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&q=80&w=600" }
];

const events = [
  { id: 1, title: "Futsal Friday Night", date: "Jumat, 7 Jun", time: "19:00", location: "LaPed Arena", attendees: 24, image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=200" },
  { id: 2, title: "Badminton Weekend", date: "Sabtu, 8 Jun", time: "08:00", location: "Jababeka Hall", attendees: 16, image: "https://images.unsplash.com/photo-1626225967045-9c76db7b3ed4?auto=format&fit=crop&q=80&w=200" },
  { id: 3, title: "Sunday Run 5K", date: "Minggu, 9 Jun", time: "06:00", location: "Deltamas Park", attendees: 45, image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&q=80&w=200" }
];

export default function Community() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy flex flex-col font-sans">
      <Navbar />

      {/* Hero Banner */}
      <div className="relative bg-gradient-to-br from-purple via-purple to-orange pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/assets/logo-laped.png')] opacity-5 bg-center bg-cover"></div>
        <div className="absolute top-20 right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-orange/20 rounded-full blur-3xl"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <Badge className="bg-white/20 text-white border-white/30 mb-4 font-bold text-xs">Komunitas LaPed</Badge>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4 tracking-tight">Temukan Komunitas & Bangun Tim</h1>
            <p className="text-white/80 text-lg mb-8 max-w-xl">Gabung dengan ribuan atlet di Cikarang & Bekasi. Cari teman mabar, ikut event, dan bangun jaringan olahragamu.</p>
            <div className="flex gap-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-white text-purple hover:bg-white/90 font-bold px-6 h-12 rounded-xl shadow-lg">
                    <Plus className="w-4 h-4 mr-2" /> Buat Komunitas
                  </Button>
                </DialogTrigger>
                <DialogContent className="rounded-3xl p-8 max-w-md">
                  <DialogHeader><DialogTitle className="text-2xl font-bold tracking-tight text-navy">Komunitas Baru</DialogTitle></DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground">Nama Komunitas</label>
                      <Input placeholder="Futsal Jababeka FC" className="h-12 rounded-xl" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground">Olahraga</label>
                      <Input placeholder="Futsal / Badminton / Basket" className="h-12 rounded-xl" />
                    </div>
                    <Button className="w-full h-12 rounded-xl font-bold bg-purple text-white">Buat Sekarang</Button>
                  </div>
                </DialogContent>
              </Dialog>
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 font-bold px-6 h-12 rounded-xl">
                <Search className="w-4 h-4 mr-2" /> Cari Komunitas
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="container mx-auto px-4 -mt-12 relative z-10">
        <div className="bg-white dark:bg-navy rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "Total Anggota", value: communityStats.totalMembers, icon: Users, color: "text-purple" },
            { label: "Komunitas", value: communityStats.totalGroups, icon: Trophy, color: "text-orange" },
            { label: "Event Mingguan", value: communityStats.weeklyEvents, icon: Calendar, color: "text-yellow" },
            { label: "Aktif Sekarang", value: communityStats.activeNow, icon: Zap, color: "text-blue" },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-navy dark:text-white">{stat.value}</p>
                <p className="text-xs font-medium text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 flex-grow py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-8">
            {/* Community Groups */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-heading font-bold text-navy dark:text-white tracking-tight">Komunitas Populer</h2>
                <Button variant="ghost" className="text-purple font-bold text-sm">Lihat Semua <ArrowRight className="w-4 h-4 ml-1" /></Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {groups.map((group, i) => (
                  <motion.div key={group.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                    <Card className="rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden card-shadow hover:card-shadow-hover transition-all group cursor-pointer bg-white dark:bg-navy">
                      <div className="h-32 relative overflow-hidden">
                        <img src={group.image} alt={group.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                          <div>
                            <Badge className="bg-purple/90 text-white text-[10px] font-bold mb-1">{group.category}</Badge>
                            <h3 className="text-white font-bold text-sm">{group.name}</h3>
                          </div>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{group.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex -space-x-2">
                            {group.membersList.slice(0, 3).map((m, j) => (
                              <div key={j} className="w-7 h-7 rounded-full bg-purple/10 border-2 border-white dark:border-navy flex items-center justify-center text-[10px] font-bold text-purple">{m[0]}</div>
                            ))}
                            <div className="w-7 h-7 rounded-full bg-slate-100 border-2 border-white dark:border-navy flex items-center justify-center text-[10px] font-bold text-slate-500">{group.membersList[3]}</div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-medium text-muted-foreground flex items-center gap-1"><Users className="w-3 h-3" /> {group.members}</span>
                            <Button size="sm" className="rounded-full bg-orange text-white hover:bg-orange/90 text-xs font-bold h-8 px-4">Join</Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Discussion Feed */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-heading font-bold text-navy dark:text-white tracking-tight">Diskusi & Mabar</h2>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="rounded-full text-xs font-bold">Terbaru</Button>
                  <Button variant="ghost" size="sm" className="rounded-full text-xs font-bold text-muted-foreground">Populer</Button>
                </div>
              </div>
              <div className="space-y-4">
                {posts.map((post) => (
                  <Card key={post.id} className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy card-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-purple/10 flex items-center justify-center text-purple font-bold">{post.avatar}</div>
                        <div>
                          <p className="font-bold text-sm text-navy dark:text-white">{post.user}</p>
                          <p className="text-xs text-muted-foreground">{post.time} • {post.group}</p>
                        </div>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 mb-4">{post.text}</p>
                      {post.image && (
                        <div className="rounded-xl overflow-hidden mb-4 h-48">
                          <img src={post.image} alt="Post" className="w-full h-full object-cover" />
                        </div>
                      )}
                      <div className="flex items-center gap-6 pt-3 border-t border-slate-100 dark:border-slate-700">
                        <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-red-500 transition-colors font-medium">
                          <Heart className="w-4 h-4" /> {post.likes}
                        </button>
                        <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-purple transition-colors font-medium">
                          <MessageCircle className="w-4 h-4" /> {post.comments}
                        </button>
                        <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-purple transition-colors font-medium">
                          <ArrowRight className="w-4 h-4" /> Share
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Upcoming Events */}
            <Card className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy card-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-5">
                  <Calendar className="w-5 h-5 text-orange" />
                  <h3 className="font-bold text-navy dark:text-white">Event Mendatang</h3>
                </div>
                <div className="space-y-4">
                  {events.map((event) => (
                    <div key={event.id} className="flex gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer group">
                      <img src={event.image} alt={event.title} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                      <div className="flex-grow min-w-0">
                        <h4 className="font-bold text-sm text-navy dark:text-white group-hover:text-purple transition-colors truncate">{event.title}</h4>
                        <p className="text-xs text-muted-foreground">{event.date} • {event.time}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="w-3 h-3" /> {event.location}</span>
                          <span className="text-xs text-purple font-bold">{event.attendees} hadir</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4 rounded-xl font-bold text-sm border-purple text-purple hover:bg-purple hover:text-white">Lihat Semua Event</Button>
              </CardContent>
            </Card>

            {/* Trending Topics */}
            <Card className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy card-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-5">
                  <TrendingUp className="w-5 h-5 text-orange" />
                  <h3 className="font-bold text-navy dark:text-white">Tren Hari Ini</h3>
                </div>
                <div className="space-y-3">
                  {[
                    { tag: "#FutsalJumat", count: 234 },
                    { tag: "#BadmintonBekasi", count: 189 },
                    { tag: "#CikarangRun", count: 156 },
                    { tag: "#BasketPagi", count: 98 },
                    { tag: "#LapanganBaru", count: 76 }
                  ].map((trend, i) => (
                    <div key={i} className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer">
                      <span className="font-bold text-sm text-purple">{trend.tag}</span>
                      <span className="text-xs text-muted-foreground">{trend.count} posts</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Join */}
            <Card className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-gradient-to-br from-purple to-orange text-white">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-2">Belum Punya Komunitas?</h3>
                <p className="text-sm text-white/80 mb-4">Temukan teman mabar yang sefrekuensi denganmu. Ada 12 komunitas aktif menunggu!</p>
                <Button className="w-full bg-white text-purple hover:bg-white/90 font-bold rounded-xl">Jelajahi Komunitas</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
