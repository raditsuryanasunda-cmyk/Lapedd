import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MOCK_USER, MOCK_VENUES } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Trophy, Calendar, Clock, MapPin, LogOut, Settings, User, Bell, Shield, Ticket, Moon, Sun, Camera, ChevronRight, QrCode } from "lucide-react";
import { format } from "date-fns";
import { useLocation } from "wouter";
import { motion } from "framer-motion";

export default function Profile() {
  const [, setLocation] = useLocation();
  const [isEditing, setIsEditing] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [userData, setUserData] = useState({
    name: MOCK_USER.name,
    email: MOCK_USER.email,
    phone: MOCK_USER.phone,
    gender: MOCK_USER.gender,
    city: "Cikarang"
  });

  const getVenueData = (id: string) => MOCK_VENUES.find(v => v.id === id);

  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-navy flex flex-col font-sans ${darkMode ? 'dark' : ''}`}>
      <Navbar />

      {/* Profile Header */}
      <div className="relative bg-gradient-to-br from-purple to-purple/90 pt-32 pb-24 overflow-hidden">
        <div className="absolute top-20 right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-2xl bg-white p-1 shadow-xl overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.name}`} className="w-full h-full rounded-xl bg-slate-50" />
              </div>
              <button className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-orange text-white flex items-center justify-center shadow-lg hover:bg-orange/90 transition-colors">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-3xl font-heading font-bold text-white tracking-tight">{userData.name}</h1>
                {MOCK_USER.role === "admin" && (
                  <Badge className="bg-orange text-white font-bold text-[10px] uppercase">Admin</Badge>
                )}
              </div>
              <p className="text-white/70 text-sm">{userData.email}</p>
              <div className="flex items-center gap-4 mt-2">
                <span className="text-xs text-white/60 flex items-center gap-1"><MapPin className="w-3 h-3" /> {userData.city}</span>
                <span className="text-xs text-white/60 flex items-center gap-1"><User className="w-3 h-3" /> {userData.gender === "male" ? "Laki-laki" : "Perempuan"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-16 relative z-10 flex-grow pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-3">
              <Card className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy card-shadow">
                <CardContent className="p-5 text-center">
                  <Trophy className="w-6 h-6 text-purple mx-auto mb-2" />
                  <p className="text-2xl font-bold text-navy dark:text-white">{MOCK_USER.points}</p>
                  <p className="text-xs text-muted-foreground font-medium">Poin</p>
                </CardContent>
              </Card>
              <Card className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy card-shadow">
                <CardContent className="p-5 text-center">
                  <Ticket className="w-6 h-6 text-orange mx-auto mb-2" />
                  <p className="text-2xl font-bold text-navy dark:text-white">{MOCK_USER.bookings.length}</p>
                  <p className="text-xs text-muted-foreground font-medium">Tiket</p>
                </CardContent>
              </Card>
            </div>

            {/* Quick Menu */}
            <Card className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy card-shadow">
              <CardContent className="p-4">
                <div className="space-y-1">
                  <Button variant="ghost" className="w-full justify-between h-12 rounded-xl font-semibold text-slate-700 dark:text-slate-300 hover:bg-purple/5 hover:text-purple">
                    <span className="flex items-center gap-3"><Bell className="w-5 h-5 text-purple" /> Notifikasi</span>
                    <Badge className="bg-orange text-white text-[10px]">3</Badge>
                  </Button>
                  <Button variant="ghost" className="w-full justify-between h-12 rounded-xl font-semibold text-slate-700 dark:text-slate-300 hover:bg-purple/5 hover:text-purple">
                    <span className="flex items-center gap-3"><Ticket className="w-5 h-5 text-purple" /> Tiket Saya</span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </Button>
                  <Button variant="ghost" className="w-full justify-between h-12 rounded-xl font-semibold text-slate-700 dark:text-slate-300 hover:bg-purple/5 hover:text-purple">
                    <span className="flex items-center gap-3"><Shield className="w-5 h-5 text-purple" /> Keamanan</span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </Button>
                  <Button variant="ghost" className="w-full justify-between h-12 rounded-xl font-semibold text-red-500 hover:bg-red-50" onClick={() => setLocation("/login")}>
                    <span className="flex items-center gap-3"><LogOut className="w-5 h-5" /> Keluar</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-8">
            <Card className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy min-h-[600px] card-shadow">
              <Tabs defaultValue="profile" className="w-full">
                <div className="px-6 pt-5 border-b border-slate-200 dark:border-slate-700">
                  <TabsList className="bg-transparent h-auto p-0 gap-1">
                    <TabsTrigger value="profile" className="rounded-lg px-4 py-2 font-bold text-xs data-[state=active]:bg-purple data-[state=active]:text-white text-muted-foreground transition-all">Profil</TabsTrigger>
                    <TabsTrigger value="bookings" className="rounded-lg px-4 py-2 font-bold text-xs data-[state=active]:bg-purple data-[state=active]:text-white text-muted-foreground transition-all">Tiket Saya</TabsTrigger>
                    <TabsTrigger value="settings" className="rounded-lg px-4 py-2 font-bold text-xs data-[state=active]:bg-purple data-[state=active]:text-white text-muted-foreground transition-all">Pengaturan</TabsTrigger>
                  </TabsList>
                </div>

                <div className="p-6">
                  <TabsContent value="profile" className="mt-0">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-xl font-bold text-navy dark:text-white tracking-tight">Informasi Akun</h3>
                      {!isEditing ? (
                        <Button onClick={() => setIsEditing(true)} size="sm" className="rounded-xl font-bold bg-purple text-white hover:bg-purple/90">Edit Profil</Button>
                      ) : (
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => setIsEditing(false)} className="rounded-xl font-bold">Batal</Button>
                          <Button size="sm" onClick={() => setIsEditing(false)} className="rounded-xl font-bold bg-orange text-white">Simpan</Button>
                        </div>
                      )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <Label className="text-xs font-bold text-muted-foreground">Nama Lengkap</Label>
                        {isEditing ? <Input value={userData.name} onChange={e => setUserData({...userData, name: e.target.value})} className="h-12 rounded-xl" /> : <p className="font-bold p-4 bg-slate-50 dark:bg-slate-800 rounded-xl text-navy dark:text-white">{userData.name}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs font-bold text-muted-foreground">Email</Label>
                        {isEditing ? <Input value={userData.email} onChange={e => setUserData({...userData, email: e.target.value})} className="h-12 rounded-xl" /> : <p className="font-bold p-4 bg-slate-50 dark:bg-slate-800 rounded-xl text-navy dark:text-white">{userData.email}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs font-bold text-muted-foreground">Nomor Telepon</Label>
                        {isEditing ? <Input value={userData.phone} onChange={e => setUserData({...userData, phone: e.target.value})} className="h-12 rounded-xl" /> : <p className="font-bold p-4 bg-slate-50 dark:bg-slate-800 rounded-xl text-navy dark:text-white">{userData.phone}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs font-bold text-muted-foreground">Jenis Kelamin</Label>
                        {isEditing ? (
                          <select value={userData.gender} onChange={e => setUserData({...userData, gender: e.target.value as "male" | "female"})} className="h-12 rounded-xl font-bold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 w-full">
                            <option value="male">Laki-laki</option>
                            <option value="female">Perempuan</option>
                          </select>
                        ) : (
                          <p className="font-bold p-4 bg-slate-50 dark:bg-slate-800 rounded-xl text-navy dark:text-white">{userData.gender === "male" ? "Laki-laki" : "Perempuan"}</p>
                        )}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="bookings" className="mt-0 space-y-4">
                    <h3 className="text-xl font-bold text-navy dark:text-white tracking-tight mb-4">Jadwal & Tiket Aktif</h3>
                    {MOCK_USER.bookings.map(b => (
                      <div key={b.id} className="bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-4 flex items-center gap-4 group">
                        <img src={getVenueData(b.venueId)?.image} className="w-16 h-16 rounded-xl object-cover" />
                        <div className="flex-grow">
                          <h4 className="font-bold text-navy dark:text-white">{getVenueData(b.venueId)?.name}</h4>
                          <p className="text-xs text-muted-foreground flex items-center gap-2">
                            <Calendar className="w-3 h-3" /> {format(b.date, "d MMM yyyy")} <span className="mx-1">|</span> <Clock className="w-3 h-3" /> {b.time}
                          </p>
                          <Badge className={`mt-2 text-[10px] font-bold ${b.status === "confirmed" ? "bg-purple/10 text-purple" : "bg-green-100 text-green-700"}`}>
                            {b.status.toUpperCase()}
                          </Badge>
                        </div>
                        <Button size="sm" className="rounded-xl font-bold bg-purple text-white hover:bg-purple/90">
                          <QrCode className="w-4 h-4 mr-1" /> QR
                        </Button>
                      </div>
                    ))}
                  </TabsContent>

                  <TabsContent value="settings" className="mt-0 space-y-6">
                    <h3 className="text-xl font-bold text-navy dark:text-white tracking-tight mb-4">Preferensi</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${darkMode ? 'bg-purple/10 text-purple' : 'bg-slate-200 dark:bg-slate-700 text-slate-500'}`}><Moon className="w-5 h-5" /></div>
                          <div>
                            <p className="font-bold text-navy dark:text-white">Mode Gelap</p>
                            <p className="text-xs text-muted-foreground">Aktifkan untuk kenyamanan mata malam hari.</p>
                          </div>
                        </div>
                        <Switch checked={darkMode} onCheckedChange={setDarkMode} />
                      </div>
                      <div className="flex items-center justify-between p-5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-purple/10 text-purple"><Bell className="w-5 h-5" /></div>
                          <div>
                            <p className="font-bold text-navy dark:text-white">Notifikasi Push</p>
                            <p className="text-xs text-muted-foreground">Terima notifikasi booking dan promo.</p>
                          </div>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between p-5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-purple/10 text-purple"><Settings className="w-5 h-5" /></div>
                          <div>
                            <p className="font-bold text-navy dark:text-white">Notifikasi Email</p>
                            <p className="text-xs text-muted-foreground">Kirim ringkasan mingguan ke email.</p>
                          </div>
                        </div>
                        <Switch defaultChecked />
                      </div>
                    </div>
                  </TabsContent>
                </div>
              </Tabs>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
