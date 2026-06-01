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
  Trash2, Edit, Plus, FileDown, MessageSquare, Eye, Upload, Image
} from "lucide-react";
import { format } from "date-fns";

export default function Admin() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("overview");
  const [venues, setVenues] = useState(MOCK_VENUES);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddVenue, setShowAddVenue] = useState(false);
  const [editingVenue, setEditingVenue] = useState<string | null>(null);

  const [newVenue, setNewVenue] = useState({
    name: "", type: "Futsal", location: "", pricePerHour: 0, rating: 4.5
  });

  if (MOCK_USER.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <Shield className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h1 className="text-2xl font-black text-primary mb-2">AKSES DITOLAK</h1>
          <p className="text-muted-foreground font-bold mb-6">Halaman ini hanya untuk Admin</p>
          <Button onClick={() => setLocation("/")} className="rounded-xl font-bold">Kembali ke Beranda</Button>
        </div>
      </div>
    );
  }

  const stats = [
    { label: "Total Booking", value: "1,248", change: "+12%", up: true, icon: Calendar },
    { label: "Pendapatan", value: "Rp 45.2M", change: "+8%", up: true, icon: DollarSign },
    { label: "Pengguna Aktif", value: "3,420", change: "+24%", up: true, icon: Users },
    { label: "Venue", value: venues.length.toString(), change: "+3", up: true, icon: MapPin },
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
    { id: "u1", name: "Radit Suryana", email: "admin@laped.co.id", phone: "+6281234567890", role: "admin", bookings: 12, points: 1250, gender: "male" },
    { id: "u2", name: "Ahmad Fauzi", email: "ahmad@example.com", phone: "+6289876543210", role: "user", bookings: 8, points: 640, gender: "male" },
    { id: "u3", name: "Siska Putri", email: "siska@example.com", phone: "+6287654321098", role: "user", bookings: 5, points: 320, gender: "female" },
    { id: "u4", name: "Budi Santoso", email: "budi@example.com", phone: "+6285432109876", role: "user", bookings: 3, points: 150, gender: "male" },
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

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="bg-primary pb-20 pt-10">
        <Navbar />
      </div>

      <div className="container mx-auto px-4 -mt-16 flex-grow pb-20">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-4xl font-black italic uppercase tracking-tighter text-white">Dashboard</h1>
              <Badge className="bg-secondary text-white font-black uppercase text-[10px] px-2 py-1">
                <Shield className="w-3 h-3 mr-1" /> Admin
              </Badge>
            </div>
            <p className="text-white/70 font-bold text-sm">Kelola venue, booking, dan komunitas LaPed</p>
          </div>
          <div className="hidden md:flex gap-2">
            <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 font-bold rounded-xl">
              <Filter className="w-4 h-4 mr-2" /> Filter
            </Button>
            <Button className="bg-secondary hover:bg-secondary/90 font-bold rounded-xl">
              <FileDown className="w-4 h-4 mr-2" /> Export
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((stat, i) => (
            <Card key={i} className="rounded-2xl border-none shadow-lg bg-white">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-2 rounded-xl bg-primary/10">
                    <stat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className={`text-xs font-bold flex items-center gap-1 ${stat.up ? "text-green-600" : "text-red-500"}`}>
                    {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {stat.change}
                  </span>
                </div>
                <p className="text-2xl font-black text-primary">{stat.value}</p>
                <p className="text-xs font-bold text-muted-foreground uppercase mt-1">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs Content */}
        <Card className="rounded-3xl border-none shadow-xl bg-white min-h-[600px]">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="px-8 pt-6 border-b">
              <TabsList className="bg-transparent h-auto p-0 gap-6">
                <TabsTrigger value="overview" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary pb-3 px-0 font-bold uppercase tracking-tighter text-muted-foreground data-[state=active]:text-primary">Ringkasan</TabsTrigger>
                <TabsTrigger value="venues" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary pb-3 px-0 font-bold uppercase tracking-tighter text-muted-foreground data-[state=active]:text-primary">Venue</TabsTrigger>
                <TabsTrigger value="bookings" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary pb-3 px-0 font-bold uppercase tracking-tighter text-muted-foreground data-[state=active]:text-primary">Booking</TabsTrigger>
                <TabsTrigger value="users" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary pb-3 px-0 font-bold uppercase tracking-tighter text-muted-foreground data-[state=active]:text-primary">Pengguna</TabsTrigger>
                <TabsTrigger value="reviews" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary pb-3 px-0 font-bold uppercase tracking-tighter text-muted-foreground data-[state=active]:text-primary">Ulasan</TabsTrigger>
              </TabsList>
            </div>

            <div className="p-8">
              {/* Overview Tab */}
              <TabsContent value="overview" className="mt-0">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-black italic uppercase tracking-tighter text-primary mb-6">Booking Terbaru</h3>
                    <div className="space-y-3">
                      {recentBookings.map((b) => (
                        <div key={b.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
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
                            <p className="font-bold text-sm text-primary">{b.user}</p>
                            <p className="text-xs text-muted-foreground font-bold">{b.venue}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-sm">Rp {b.amount.toLocaleString()}</p>
                            <p className="text-[10px] text-muted-foreground font-bold">{format(b.date, "d MMM")}, {b.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-black italic uppercase tracking-tighter text-primary mb-6">Venue Menunggu Verifikasi</h3>
                    <div className="space-y-3">
                      {pendingVenues.map((v) => (
                        <div key={v.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <p className="font-bold text-sm text-primary">{v.name}</p>
                              <p className="text-xs text-muted-foreground font-bold">{v.location} • {v.type}</p>
                            </div>
                            <Badge className="bg-yellow-500 text-white font-bold text-[10px]">MENUNGGU</Badge>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" className="rounded-lg font-bold bg-green-600 hover:bg-green-700 h-8">
                              <CheckCircle className="w-3 h-3 mr-1" /> Terima
                            </Button>
                            <Button size="sm" variant="outline" className="rounded-lg font-bold h-8 border-red-200 text-red-500 hover:bg-red-50">
                              <XCircle className="w-3 h-3 mr-1" /> Tolak
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Venues Tab */}
              <TabsContent value="venues" className="mt-0">
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative flex-grow">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                      placeholder="Cari venue..."
                      className="h-12 rounded-xl pl-10 font-bold"
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Dialog open={showAddVenue} onOpenChange={setShowAddVenue}>
                    <DialogTrigger asChild>
                      <Button className="h-12 rounded-xl font-bold bg-primary"><Plus className="w-4 h-4 mr-2" /> Tambah</Button>
                    </DialogTrigger>
                    <DialogContent className="rounded-3xl p-8">
                      <DialogHeader><DialogTitle className="text-2xl font-black uppercase italic tracking-tighter">Tambah Venue Baru</DialogTitle></DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label className="text-xs font-bold uppercase text-slate-400">Nama Venue</Label>
                          <Input value={newVenue.name} onChange={e => setNewVenue({...newVenue, name: e.target.value})} placeholder="LaPed Arena Baru" className="h-12 rounded-xl font-bold" />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs font-bold uppercase text-slate-400">Lokasi</Label>
                          <Input value={newVenue.location} onChange={e => setNewVenue({...newVenue, location: e.target.value})} placeholder="Cikarang Utara" className="h-12 rounded-xl font-bold" />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs font-bold uppercase text-slate-400">Harga per Jam</Label>
                          <Input type="number" value={newVenue.pricePerHour} onChange={e => setNewVenue({...newVenue, pricePerHour: Number(e.target.value)})} placeholder="150000" className="h-12 rounded-xl font-bold" />
                        </div>
                        <Button onClick={handleAddVenue} className="w-full h-12 rounded-xl font-bold bg-primary text-white">Simpan Venue</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <div className="space-y-3">
                  {filteredVenues.map(v => (
                    <div key={v.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <img src={v.image} alt={v.name} className="w-16 h-16 rounded-xl object-cover" />
                      <div className="flex-grow">
                        <p className="font-bold text-primary">{v.name}</p>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground font-bold">
                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {v.location}</span>
                          <span className="flex items-center gap-1"><Star className="w-3 h-3 text-yellow-500" /> {v.rating}</span>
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

              {/* Bookings Tab */}
              <TabsContent value="bookings" className="mt-0">
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative flex-grow">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input placeholder="Cari booking..." className="h-12 rounded-xl pl-10 font-bold" />
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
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
                        <tr key={b.id} className="border-b last:border-0 hover:bg-slate-50">
                          <td className="py-4 px-4 font-bold">{b.user}</td>
                          <td className="py-4 px-4 text-muted-foreground font-bold">{b.venue}</td>
                          <td className="py-4 px-4 text-muted-foreground font-bold">{format(b.date, "d MMM yyyy")}</td>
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
                              <Button size="sm" variant="ghost" className="font-bold text-primary h-8"><Eye className="w-3 h-3 mr-1" /> Detail</Button>
                              <Button size="sm" className="font-bold bg-green-600 hover:bg-green-700 h-8 text-white"><CheckCircle className="w-3 h-3 mr-1" /> Terima</Button>
                              <Button size="sm" variant="outline" className="font-bold border-red-200 text-red-500 h-8"><XCircle className="w-3 h-3 mr-1" /> Tolak</Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TabsContent>

              {/* Users Tab */}
              <TabsContent value="users" className="mt-0">
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative flex-grow">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input placeholder="Cari pengguna..." className="h-12 rounded-xl pl-10 font-bold" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {allUsers.map((u) => (
                    <div key={u.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                        {u.name[0]}
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-primary">{u.name}</p>
                          <Badge className={`text-[9px] font-black ${u.role === "admin" ? "bg-primary text-white" : "bg-slate-200 text-slate-600"}`}>
                            {u.role.toUpperCase()}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground font-bold">{u.email}</p>
                        <p className="text-[10px] text-muted-foreground font-bold">{u.phone}</p>
                      </div>
                      <div className="text-right text-xs text-muted-foreground font-bold">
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

              {/* Reviews Tab */}
              <TabsContent value="reviews" className="mt-0">
                <div className="space-y-4">
                  {[
                    { user: "Ahmad Fauzi", venue: "LaPed Arena", rating: 5, text: "Lapangan sangat bagus dan bersih!", date: "1 Jun 2024" },
                    { user: "Siska Putri", venue: "Jababeka Hall", rating: 4, text: "Pencahayaan oke, tapi parkir agak sempit", date: "31 Mei 2024" },
                    { user: "Spam User", venue: "Test", rating: 1, text: "SPAM SPAM SPAM", date: "1 Jun 2024", isSpam: true },
                  ].map((r, i) => (
                    <div key={i} className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">{r.user[0]}</div>
                          <div>
                            <p className="font-bold text-sm text-primary">{r.user}</p>
                            <p className="text-[10px] text-muted-foreground font-bold">{r.venue} • {r.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex">{[...Array(5)].map((_, si) => <Star key={si} className={`w-3 h-3 ${si < r.rating ? "text-yellow-500 fill-yellow-500" : "text-slate-300"}`} />)}</div>
                          {r.isSpam && <Badge className="bg-red-100 text-red-600 text-[9px] font-black">SPAM</Badge>}
                        </div>
                      </div>
                      <p className="text-sm text-slate-600 font-medium mb-3">{r.text}</p>
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost" className="h-7 text-xs font-bold text-primary"><MessageSquare className="w-3 h-3 mr-1" /> Balas</Button>
                        {r.isSpam && (
                          <Button size="sm" variant="ghost" className="h-7 text-xs font-bold text-red-500"><Trash2 className="w-3 h-3 mr-1" /> Hapus</Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </Card>
      </div>

      <Footer />
    </div>
  );
}
