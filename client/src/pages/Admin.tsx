import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MOCK_USER, MOCK_VENUES } from "@/lib/mockData";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Shield, Users, Calendar, DollarSign, MapPin, Star, CheckCircle,
  XCircle, AlertTriangle, Search, Filter, ArrowUpRight, ArrowDownRight,
  Trash2, Edit, Plus, FileDown, MessageSquare, Eye, BarChart3, TrendingUp,
  Bell, Megaphone, Download, LayoutDashboard, Store, CreditCard, Ticket, Settings
} from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";

export default function Admin() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("overview");
  const [venues, setVenues] = useState(MOCK_VENUES);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddVenue, setShowAddVenue] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [newVenue, setNewVenue] = useState({
    name: "", type: "Futsal", location: "", pricePerHour: 0, rating: 4.5
  });

  if (MOCK_USER.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <Shield className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-navy mb-2">Akses Ditolak</h1>
          <p className="text-muted-foreground mb-6">Halaman ini hanya untuk Admin</p>
          <Button onClick={() => setLocation("/")} className="rounded-xl font-bold bg-purple">Kembali ke Beranda</Button>
        </div>
      </div>
    );
  }

  const stats = [
    { label: "Total Booking", value: "1,248", change: "+12%", up: true, icon: Calendar, bg: "bg-purple/10", text: "text-purple" },
    { label: "Pendapatan", value: "Rp 45.2M", change: "+8%", up: true, icon: DollarSign, bg: "bg-orange/10", text: "text-orange" },
    { label: "Pengguna Aktif", value: "3,420", change: "+24%", up: true, icon: Users, bg: "bg-blue/10", text: "text-blue" },
    { label: "Venue", value: venues.length.toString(), change: "+3", up: true, icon: MapPin, bg: "bg-green-500/10", text: "text-green-600" },
  ];

  const pendingVenues = [
    { id: "pv1", name: "Lapangan Futsal Mekar Jaya", location: "Cikarang Selatan", type: "Futsal", status: "pending", date: "2024-06-01" },
    { id: "pv2", name: "Gor Badminton Tambun", location: "Tambun, Bekasi", type: "Badminton", status: "pending", date: "2024-06-02" },
  ];

  const recentBookings = [
    { id: "rb1", user: "Ahmad Fauzi", venue: "LaPed Arena Center", date: new Date(), time: "19:00", amount: 300000, status: "confirmed" },
    { id: "rb2", user: "Siska Putri", venue: "Jababeka Badminton Hall", date: new Date(Date.now() - 86400000), time: "20:00", amount: 85000, status: "completed" },
    { id: "rb3", user: "Budi Santoso", venue: "Gor Patriot Bekasi", date: new Date(Date.now() + 86400000), time: "18:00", amount: 200000, status: "pending" },
  ];

  const allUsers = [
    { id: "u1", name: "Radit Suryana", email: "admin@laped.co.id", phone: "+6281234567890", role: "admin", bookings: 12, points: 1250, gender: "male", status: "active" },
    { id: "u2", name: "Ahmad Fauzi", email: "ahmad@example.com", phone: "+6289876543210", role: "user", bookings: 8, points: 640, gender: "male", status: "active" },
    { id: "u3", name: "Siska Putri", email: "siska@example.com", phone: "+6287654321098", role: "user", bookings: 5, points: 320, gender: "female", status: "active" },
    { id: "u4", name: "Budi Santoso", email: "budi@example.com", phone: "+6285432109876", role: "user", bookings: 3, points: 150, gender: "male", status: "inactive" },
  ];

  const handleDeleteVenue = (id: string) => {
    setVenues(venues.filter(v => v.id !== id));
  };

  const handleAddVenue = () => {
    const venue = {
      id: `v${Date.now()}`,
      name: newVenue.name,
      type: newVenue.type as any,
      location: newVenue.location,
      address: newVenue.location,
      pricePerHour: newVenue.pricePerHour,
      rating: newVenue.rating,
      reviewCount: 0,
      image: venues[0]?.image || "",
      description: "Venue baru di LaPed",
      facilities: ["Parking", "Toilet"],
      coordinates: { lat: -6.3, lng: 107.1 }
    };
    setVenues([...venues, venue]);
    setShowAddVenue(false);
    setNewVenue({ name: "", type: "Futsal", location: "", pricePerHour: 0, rating: 4.5 });
  };

  const filteredVenues = venues.filter(v =>
    v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sidebarItems = [
    { icon: LayoutDashboard, label: "Dashboard", value: "overview" },
    { icon: Store, label: "Venue", value: "venues" },
    { icon: Ticket, label: "Booking", value: "bookings" },
    { icon: Users, label: "Pengguna", value: "users" },
    { icon: MessageSquare, label: "Ulasan", value: "reviews" },
    { icon: CreditCard, label: "Pembayaran", value: "payments" },
    { icon: Megaphone, label: "Notifikasi", value: "notifications" },
    { icon: Settings, label: "Pengaturan", value: "settings" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-navy flex flex-col">
      <Navbar />

      <div className="flex flex-1 pt-16">
        {/* Sidebar */}
        <aside className={`hidden lg:flex flex-col bg-navy text-white transition-all duration-300 ${sidebarCollapsed ? "w-16" : "w-64"} sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto`}>
          <div className="p-4">
            <div className="flex items-center gap-3 mb-6 px-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple to-orange flex items-center justify-center shrink-0">
                <img src="/assets/logo-laped.png" alt="LaPed" className="w-5 h-5 object-contain" />
              </div>
              {!sidebarCollapsed && (
                <div>
                  <p className="font-bold text-sm">LaPed</p>
                  <p className="text-[8px] text-white/50 uppercase tracking-wider">Admin Panel</p>
                </div>
              )}
            </div>
            <nav className="space-y-1">
              {sidebarItems.map((item) => (
                <button
                  key={item.value}
                  onClick={() => setActiveTab(item.value)}
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-sm font-medium ${
                    activeTab === item.value
                      ? "bg-purple text-white"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <item.icon className="w-4 h-4 shrink-0" />
                  {!sidebarCollapsed && <span>{item.label}</span>}
                </button>
              ))}
            </nav>
          </div>
          <div className="mt-auto p-4 border-t border-white/10">
            <div className="flex items-center gap-3 px-2">
              <div className="w-8 h-8 rounded-full bg-purple/20 flex items-center justify-center text-purple font-bold text-xs">R</div>
              {!sidebarCollapsed && (
                <div className="overflow-hidden">
                  <p className="text-sm font-medium truncate">{MOCK_USER.name}</p>
                  <p className="text-[10px] text-white/50">Administrator</p>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl font-heading font-bold text-navy dark:text-white tracking-tight">Dashboard</h1>
                <Badge className="bg-purple text-white font-bold text-[10px] px-2 py-1">
                  <Shield className="w-3 h-3 mr-1" /> Admin
                </Badge>
              </div>
              <p className="text-muted-foreground text-sm">Kelola venue, booking, dan komunitas LaPed</p>
            </div>
            <div className="hidden md:flex gap-2">
              <Button variant="outline" className="rounded-xl font-bold border-slate-200 dark:border-slate-700">
                <Filter className="w-4 h-4 mr-2" /> Filter
              </Button>
              <Button className="bg-purple hover:bg-purple/90 rounded-xl font-bold">
                <FileDown className="w-4 h-4 mr-2" /> Export
              </Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Card className="rounded-2xl border-none shadow-sm bg-white dark:bg-navy">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                        <stat.icon className={`w-4 h-4 ${stat.text}`} />
                      </div>
                      <span className={`text-xs font-bold flex items-center gap-1 ${stat.up ? "text-green-600" : "text-red-500"}`}>
                        {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        {stat.change}
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-navy dark:text-white">{stat.value}</p>
                    <p className="text-xs text-muted-foreground font-medium mt-1">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Content Card */}
          <Card className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy min-h-[600px] shadow-sm">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <div className="px-6 pt-5 border-b border-slate-200 dark:border-slate-700">
                <TabsList className="bg-transparent h-auto p-0 gap-1 flex-wrap">
                  {sidebarItems.filter(s => ["overview", "venues", "bookings", "users", "reviews"].includes(s.value)).map((item) => (
                    <TabsTrigger key={item.value} value={item.value} className="rounded-lg px-4 py-2 font-bold text-xs data-[state=active]:bg-purple data-[state=active]:text-white text-muted-foreground transition-all">
                      {item.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              <div className="p-6">
                <TabsContent value="overview" className="mt-0">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-bold text-navy dark:text-white mb-4">Booking Terbaru</h3>
                      <div className="space-y-3">
                        {recentBookings.map((b) => (
                          <div key={b.id} className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                              b.status === "confirmed" ? "bg-green-100 text-green-600" :
                              b.status === "completed" ? "bg-blue-100 text-blue-600" :
                              "bg-yellow-100 text-yellow-600"
                            }`}>
                              {b.status === "confirmed" ? <CheckCircle className="w-5 h-5" /> :
                               b.status === "completed" ? <CheckCircle className="w-5 h-5" /> :
                               <AlertTriangle className="w-5 h-5" />}
                            </div>
                            <div className="flex-grow">
                              <p className="font-bold text-sm text-navy dark:text-white">{b.user}</p>
                              <p className="text-xs text-muted-foreground">{b.venue}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-sm">Rp {b.amount.toLocaleString()}</p>
                              <p className="text-[10px] text-muted-foreground">{format(b.date, "d MMM")}, {b.time}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-navy dark:text-white mb-4">Venue Menunggu Verifikasi</h3>
                      <div className="space-y-3">
                        {pendingVenues.map((v) => (
                          <div key={v.id} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <p className="font-bold text-sm text-navy dark:text-white">{v.name}</p>
                                <p className="text-xs text-muted-foreground">{v.location} • {v.type}</p>
                              </div>
                              <Badge className="bg-yellow-500 text-white font-bold text-[10px]">MENUNGGU</Badge>
                            </div>
                            <div className="flex gap-2">
                              <Button size="sm" className="rounded-lg font-bold bg-green-600 hover:bg-green-700 h-8 text-xs">
                                <CheckCircle className="w-3 h-3 mr-1" /> Terima
                              </Button>
                              <Button size="sm" variant="outline" className="rounded-lg font-bold h-8 text-xs border-red-200 text-red-500 hover:bg-red-50">
                                <XCircle className="w-3 h-3 mr-1" /> Tolak
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="venues" className="mt-0">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative flex-grow">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input placeholder="Cari venue..." className="h-12 rounded-xl pl-10 font-medium border-slate-200 dark:border-slate-700" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
                    </div>
                    <Dialog open={showAddVenue} onOpenChange={setShowAddVenue}>
                      <DialogTrigger asChild>
                        <Button className="h-12 rounded-xl font-bold bg-purple text-white hover:bg-purple/90"><Plus className="w-4 h-4 mr-2" /> Tambah</Button>
                      </DialogTrigger>
                      <DialogContent className="rounded-3xl p-8 max-w-md">
                        <DialogHeader><DialogTitle className="text-xl font-bold tracking-tight">Tambah Venue</DialogTitle></DialogHeader>
                        <div className="space-y-4 py-4">
                          <div className="space-y-2"><Label className="text-xs font-bold text-muted-foreground">Nama Venue</Label><Input value={newVenue.name} onChange={e => setNewVenue({...newVenue, name: e.target.value})} placeholder="LaPed Arena Baru" className="h-12 rounded-xl" /></div>
                          <div className="space-y-2"><Label className="text-xs font-bold text-muted-foreground">Lokasi</Label><Input value={newVenue.location} onChange={e => setNewVenue({...newVenue, location: e.target.value})} placeholder="Cikarang Utara" className="h-12 rounded-xl" /></div>
                          <div className="space-y-2"><Label className="text-xs font-bold text-muted-foreground">Harga per Jam</Label><Input type="number" value={newVenue.pricePerHour} onChange={e => setNewVenue({...newVenue, pricePerHour: Number(e.target.value)})} placeholder="150000" className="h-12 rounded-xl" /></div>
                          <Button onClick={handleAddVenue} className="w-full h-12 rounded-xl font-bold bg-purple text-white">Simpan Venue</Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                  <div className="space-y-3">
                    {filteredVenues.map(v => (
                      <div key={v.id} className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
                        <img src={v.image} alt={v.name} className="w-16 h-16 rounded-xl object-cover" />
                        <div className="flex-grow">
                          <p className="font-bold text-sm text-navy dark:text-white">{v.name}</p>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {v.location}</span>
                            <span className="flex items-center gap-1"><Star className="w-3 h-3 text-yellow fill-yellow" /> {v.rating}</span>
                          </div>
                        </div>
                        <div className="text-right mr-4">
                          <p className="font-bold text-sm">Rp {v.pricePerHour.toLocaleString()}/jam</p>
                          <Badge className="bg-green-100 text-green-700 font-bold text-[10px] mt-1">AKTIF</Badge>
                        </div>
                        <div className="flex gap-1">
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-blue-500"><Edit className="w-4 h-4" /></Button>
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-red-500" onClick={() => handleDeleteVenue(v.id)}><Trash2 className="w-4 h-4" /></Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="bookings" className="mt-0">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative flex-grow">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input placeholder="Cari booking..." className="h-12 rounded-xl pl-10 font-medium border-slate-200 dark:border-slate-700" />
                    </div>
                  </div>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                    <table className="w-full text-sm">
                      <thead className="bg-slate-50 dark:bg-slate-800">
                        <tr>
                          <th className="text-left py-3 px-4 font-bold text-muted-foreground uppercase text-[10px]">Pengguna</th>
                          <th className="text-left py-3 px-4 font-bold text-muted-foreground uppercase text-[10px]">Venue</th>
                          <th className="text-left py-3 px-4 font-bold text-muted-foreground uppercase text-[10px]">Tanggal</th>
                          <th className="text-left py-3 px-4 font-bold text-muted-foreground uppercase text-[10px]">Jumlah</th>
                          <th className="text-left py-3 px-4 font-bold text-muted-foreground uppercase text-[10px]">Status</th>
                          <th className="text-left py-3 px-4 font-bold text-muted-foreground uppercase text-[10px]">Aksi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentBookings.map((b) => (
                          <tr key={b.id} className="border-t border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                            <td className="py-4 px-4 font-bold text-navy dark:text-white">{b.user}</td>
                            <td className="py-4 px-4 text-muted-foreground">{b.venue}</td>
                            <td className="py-4 px-4 text-muted-foreground">{format(b.date, "d MMM yyyy")}</td>
                            <td className="py-4 px-4 font-bold">Rp {b.amount.toLocaleString()}</td>
                            <td className="py-4 px-4">
                              <Badge className={`font-bold text-[10px] ${
                                b.status === "confirmed" ? "bg-green-100 text-green-700" :
                                b.status === "completed" ? "bg-blue-100 text-blue-700" :
                                "bg-yellow-100 text-yellow-700"
                              }`}>{b.status.toUpperCase()}</Badge>
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex gap-1">
                                <Button size="sm" variant="ghost" className="font-bold text-purple h-8 text-xs"><Eye className="w-3 h-3 mr-1" /> Detail</Button>
                                <Button size="sm" className="font-bold bg-green-600 hover:bg-green-700 h-8 text-white text-xs"><CheckCircle className="w-3 h-3 mr-1" /> Terima</Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </TabsContent>

                <TabsContent value="users" className="mt-0">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative flex-grow">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input placeholder="Cari pengguna..." className="h-12 rounded-xl pl-10 font-medium border-slate-200 dark:border-slate-700" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {allUsers.map((u) => (
                      <div key={u.id} className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
                        <div className="w-10 h-10 rounded-full bg-purple/10 flex items-center justify-center text-purple font-bold">{u.name[0]}</div>
                        <div className="flex-grow">
                          <div className="flex items-center gap-2">
                            <p className="font-bold text-sm text-navy dark:text-white">{u.name}</p>
                            <Badge className={`text-[9px] font-black ${u.role === "admin" ? "bg-purple text-white" : "bg-slate-200 text-slate-600"}`}>{u.role.toUpperCase()}</Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">{u.email}</p>
                          <p className="text-[10px] text-muted-foreground">{u.phone}</p>
                        </div>
                        <div className="text-right text-xs text-muted-foreground">
                          <p>{u.bookings} Booking</p>
                          <p>{u.points} Poin</p>
                        </div>
                        <div className="flex gap-1">
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-blue-500"><Edit className="w-4 h-4" /></Button>
                          <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-red-500"><Trash2 className="w-4 h-4" /></Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="reviews" className="mt-0">
                  <div className="space-y-4">
                    {[
                      { user: "Ahmad Fauzi", venue: "LaPed Arena", rating: 5, text: "Lapangan sangat bagus dan bersih!", date: "1 Jun 2024" },
                      { user: "Siska Putri", venue: "Jababeka Hall", rating: 4, text: "Pencahayaan oke, tapi parkir agak sempit", date: "31 Mei 2024" },
                      { user: "Spam User", venue: "Test", rating: 1, text: "SPAM SPAM SPAM", date: "1 Jun 2024", isSpam: true },
                    ].map((r, i) => (
                      <div key={i} className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-purple/10 flex items-center justify-center text-purple font-bold text-sm">{r.user[0]}</div>
                            <div>
                              <p className="font-bold text-sm text-navy dark:text-white">{r.user}</p>
                              <p className="text-[10px] text-muted-foreground">{r.venue} • {r.date}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex">{[...Array(5)].map((_, si) => <Star key={si} className={`w-3 h-3 ${si < r.rating ? "text-yellow fill-yellow" : "text-slate-300"}`} />)}</div>
                            {r.isSpam && <Badge className="bg-red-100 text-red-600 text-[9px] font-black">SPAM</Badge>}
                          </div>
                        </div>
                        <p className="text-sm text-slate-700 dark:text-slate-300 mb-3">{r.text}</p>
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost" className="h-7 text-xs font-bold text-purple"><MessageSquare className="w-3 h-3 mr-1" /> Balas</Button>
                          {r.isSpam && <Button size="sm" variant="ghost" className="h-7 text-xs font-bold text-red-500"><Trash2 className="w-3 h-3 mr-1" /> Hapus</Button>}
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="payments" className="mt-0">
                  <div className="text-center py-20 text-muted-foreground">
                    <CreditCard className="w-12 h-12 mx-auto mb-4 text-slate-300" />
                    <h3 className="font-bold text-navy dark:text-white mb-2">Pembayaran</h3>
                    <p>Modul pembayaran sedang dalam pengembangan</p>
                  </div>
                </TabsContent>

                <TabsContent value="notifications" className="mt-0">
                  <div className="text-center py-20 text-muted-foreground">
                    <Bell className="w-12 h-12 mx-auto mb-4 text-slate-300" />
                    <h3 className="font-bold text-navy dark:text-white mb-2">Notifikasi</h3>
                    <p>Modul notifikasi sedang dalam pengembangan</p>
                  </div>
                </TabsContent>

                <TabsContent value="settings" className="mt-0">
                  <div className="text-center py-20 text-muted-foreground">
                    <Settings className="w-12 h-12 mx-auto mb-4 text-slate-300" />
                    <h3 className="font-bold text-navy dark:text-white mb-2">Pengaturan</h3>
                    <p>Modul pengaturan sedang dalam pengembangan</p>
                  </div>
                </TabsContent>
              </div>
            </Tabs>
          </Card>
        </main>
      </div>

      <Footer />
    </div>
  );
}
