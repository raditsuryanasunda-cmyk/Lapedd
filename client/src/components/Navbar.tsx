import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, User, Bell, Settings, LogOut, Info, Ticket, Shield, Moon, Sun, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { MOCK_USER } from "@/lib/mockData";

export default function Navbar() {
  const [location, setLocation] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Booking Anda di Jababeka dikonfirmasi!", time: "2m ago", read: false, type: "ticket" },
    { id: 2, text: "Promo mabar weekend ini!", time: "1h ago", read: false, type: "info" },
    { id: 3, text: "Poin Anda bertambah 50!", time: "5h ago", read: true, type: "info" },
  ]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Beranda", href: "/" },
    { name: "Cari Lapangan", href: "/explore" },
    { name: "Komunitas", href: "/community" },
    { name: "Mitra", href: "/partner" },
  ];

  const allNavLinks = MOCK_USER.role === "admin"
    ? [...navLinks, { name: "Dashboard", href: "/admin" }]
    : navLinks;

  const handleLogout = () => {
    setLocation("/login");
  };

  const handleNotificationClick = (notif: any) => {
    if (notif.type === "ticket") {
      setLocation("/profile");
    }
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || location !== "/"
          ? "bg-white/95 dark:bg-navy/95 backdrop-blur-md shadow-sm py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple to-orange flex items-center justify-center shadow-lg">
            <img src="/assets/logo-laped.png" alt="LaPed" className="w-7 h-7 object-contain" />
          </div>
          <div className="flex flex-col leading-none">
            <div className="flex items-center">
              <span className="font-heading font-extrabold text-xl tracking-tight text-purple">LaPed</span>
            </div>
            <span className="text-[8px] font-bold uppercase tracking-[0.3em] text-orange">
              Zone ID
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {allNavLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-semibold tracking-tight hover:text-purple transition-colors cursor-pointer ${
                location === link.href
                  ? "text-purple"
                  : isScrolled || location !== "/"
                  ? "text-slate-600 dark:text-slate-300"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {link.name}
              {link.name === "Dashboard" && <Shield className="w-3 h-3 ml-1 inline" />}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={toggleDarkMode} className={`rounded-lg ${isScrolled || location !== "/" ? "text-slate-600" : "text-white"}`}>
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className={`relative rounded-lg ${isScrolled || location !== "/" ? "text-slate-600" : "text-white"}`}>
                <Bell className="w-5 h-5" />
                {notifications.some(n => !n.read) && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-orange rounded-full border-2 border-white dark:border-navy"></span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0 shadow-2xl border-slate-100 rounded-2xl" align="end">
              <div className="p-4 border-b flex justify-between items-center bg-slate-50 rounded-t-2xl">
                <h4 className="font-bold text-sm">Notifikasi</h4>
                <Button variant="ghost" size="sm" className="text-xs h-7 text-purple" onClick={() => setNotifications(n => n.map(x => ({...x, read: true})))}>
                  Tandai dibaca
                </Button>
              </div>
              <div className="max-h-[300px] overflow-y-auto">
                {notifications.map(n => (
                  <div
                    key={n.id}
                    className={`p-4 border-b last:border-0 hover:bg-slate-50 cursor-pointer flex gap-3 transition-colors ${!n.read ? "bg-purple/5" : ""}`}
                    onClick={() => handleNotificationClick(n)}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${n.type === 'ticket' ? 'bg-purple/10 text-purple' : 'bg-orange/10 text-orange'}`}>
                      {n.type === 'ticket' ? <Ticket className="w-4 h-4" /> : <Info className="w-4 h-4" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{n.text}</p>
                      <p className="text-xs text-muted-foreground mt-1">{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </PopoverContent>
          </Popover>

          <Popover>
            <PopoverTrigger asChild>
              <div className="flex items-center gap-2 cursor-pointer group">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple to-orange p-[2px] group-hover:scale-105 transition-transform">
                  <div className="w-full h-full rounded-full bg-white dark:bg-navy overflow-hidden flex items-center justify-center">
                    <img
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${MOCK_USER.name}`}
                      alt="User"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-56 p-2 rounded-2xl" align="end">
              <div className="p-3 border-b mb-2 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-2">
                  <p className="font-bold text-sm">{MOCK_USER.name}</p>
                  {MOCK_USER.role === "admin" && (
                    <span className="text-[9px] font-black uppercase bg-purple text-white px-1.5 py-0.5 rounded">ADMIN</span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">{MOCK_USER.points} Poin</p>
              </div>
              <Link href="/profile">
                <Button variant="ghost" className="w-full justify-start gap-2 h-9 text-sm rounded-xl font-semibold">
                  <User className="w-4 h-4 text-purple" /> Profil Saya
                </Button>
              </Link>
              <Link href="/profile">
                <Button variant="ghost" className="w-full justify-start gap-3 h-9 text-sm rounded-xl font-semibold">
                  <Ticket className="w-4 h-4 text-purple" /> Tiket Saya
                </Button>
              </Link>
              <Button variant="ghost" className="w-full justify-start gap-2 h-9 text-sm rounded-xl font-semibold">
                <Settings className="w-4 h-4 text-purple" /> Pengaturan
              </Button>
              <div className="h-px bg-slate-100 my-1"></div>
              <Button variant="ghost" className="w-full justify-start gap-2 h-9 text-sm text-red-500 hover:text-red-600 hover:bg-red-50 rounded-xl font-semibold" onClick={handleLogout}>
                <LogOut className="w-4 h-4" /> Keluar
              </Button>
            </PopoverContent>
          </Popover>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center gap-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className={isScrolled || location !== "/" ? "text-purple" : "text-white"}>
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-xs p-0 rounded-l-3xl">
              <div className="p-6 bg-gradient-to-br from-purple to-orange text-white">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-white p-1">
                    <img
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${MOCK_USER.name}`}
                      alt="User"
                      className="w-full h-full rounded-full"
                    />
                  </div>
                  <div>
                    <p className="font-bold">{MOCK_USER.name}</p>
                    <p className="text-xs text-white/70">{MOCK_USER.points} Poin</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2 p-6">
                {allNavLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-lg font-bold text-slate-700 p-2 hover:bg-purple/5 hover:text-purple rounded-xl transition-colors cursor-pointer"
                  >
                    {link.name}
                    {link.name === "Dashboard" && <Shield className="w-4 h-4 ml-2 inline text-purple" />}
                  </Link>
                ))}
                <div className="h-px bg-slate-100 my-4"></div>
                <Link href="/profile"><Button variant="ghost" className="w-full justify-start gap-3 h-12 text-slate-700 font-semibold"><User className="w-5 h-5 text-purple" /> Profil Saya</Button></Link>
                <Link href="/profile"><Button variant="ghost" className="w-full justify-start gap-3 h-12 text-slate-700 font-semibold"><Ticket className="w-5 h-5 text-purple" /> Tiket Saya</Button></Link>
                <Button variant="ghost" className="w-full justify-start gap-3 h-12 text-slate-700 font-semibold"><Settings className="w-5 h-5 text-purple" /> Pengaturan</Button>
                <Button variant="ghost" className="w-full justify-start gap-3 h-12 text-red-500 hover:bg-red-50 mt-4 font-semibold" onClick={handleLogout}><LogOut className="w-5 h-5" /> Keluar</Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
