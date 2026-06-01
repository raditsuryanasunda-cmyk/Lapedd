import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck, Phone, ArrowRight, MessageCircle, Check, Timer, UserPlus, LogIn, Mail, Lock, User, Venus, MarsStroke } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ADMIN_CREDENTIALS } from "@/lib/mockData";

type LoginMode = "login" | "register" | "admin";
type LoginStep = "credential" | "otp" | "details";

export default function Login() {
  const [, setLocation] = useLocation();
  const [mode, setMode] = useState<LoginMode>("login");
  const [step, setStep] = useState<LoginStep>("credential");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [countdown, setCountdown] = useState(0);
  const [userName, setUserName] = useState("");
  const [gender, setGender] = useState<"male" | "female" | "">("");
  const [error, setError] = useState("");

  const handleSendOTP = () => {
    if (phone.length < 10 && !email) return;
    setError("");
    setStep("otp");
    setCountdown(60);
    const timer = setInterval(() => {
      setCountdown(c => {
        if (c <= 1) clearInterval(timer);
        return c - 1;
      });
    }, 1000);
  };

  const handleVerifyOTP = () => {
    const code = otp.join("");
    if (code.length === 6) {
      if (mode === "register") {
        setStep("details");
      } else {
        setLocation("/");
      }
    }
  };

  const handleCompleteRegister = () => {
    if (userName && gender) {
      setLocation("/");
    }
  };

  const handleAdminLogin = () => {
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      setLocation("/admin");
    } else {
      setError("Email atau kata sandi admin salah");
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      const next = document.getElementById(`otp-${index + 1}`);
      next?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prev = document.getElementById(`otp-${index - 1}`);
      prev?.focus();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 dark:bg-navy p-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple/5 via-transparent to-orange/5"></div>
      <div className="absolute top-20 left-20 w-64 h-64 bg-purple/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-orange/10 rounded-full blur-3xl"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-10">
          <Link href="/" className="flex flex-col items-center mb-6 cursor-pointer group">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple to-orange flex items-center justify-center shadow-lg mb-4">
              <img src="/assets/logo-laped.png" alt="LaPed" className="w-12 h-12 object-contain" />
            </div>
            <div className="flex flex-col leading-none">
              <div className="flex items-center">
                <span className="font-heading font-extrabold text-3xl tracking-tight text-purple">LaPed</span>
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-orange mt-1">Zone ID</span>
            </div>
          </Link>
        </div>

        <Card className="rounded-3xl border-none shadow-2xl overflow-hidden bg-white dark:bg-navy/95">
          <CardContent className="p-8">
            <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 mb-8">
              <button
                onClick={() => { setMode("login"); setStep("credential"); setOtp(["","","","","",""]); setError(""); setEmail(""); setPassword(""); }}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all ${
                  mode === "login" ? "bg-white dark:bg-slate-700 shadow-sm text-purple" : "text-muted-foreground"
                }`}
              >
                <LogIn className="w-4 h-4" /> Masuk
              </button>
              <button
                onClick={() => { setMode("register"); setStep("credential"); setOtp(["","","","","",""]); setError(""); setEmail(""); setPassword(""); }}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all ${
                  mode === "register" ? "bg-white dark:bg-slate-700 shadow-sm text-purple" : "text-muted-foreground"
                }`}
              >
                <UserPlus className="w-4 h-4" /> Daftar
              </button>
              <button
                onClick={() => { setMode("admin"); setStep("credential"); setOtp(["","","","","",""]); setError(""); setEmail(""); setPassword(""); }}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all ${
                  mode === "admin" ? "bg-white dark:bg-slate-700 shadow-sm text-purple" : "text-muted-foreground"
                }`}
              >
                <ShieldCheck className="w-4 h-4" /> Admin
              </button>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-xl text-red-600 text-xs font-bold text-center">
                {error}
              </div>
            )}

            <AnimatePresence mode="wait">
              {mode === "login" && step === "credential" && (
                <motion.div key="login-credential" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                  <div className="text-center mb-6">
                    <h2 className="text-xl font-bold text-navy dark:text-white tracking-tight">Selamat Datang Kembali</h2>
                    <p className="text-muted-foreground text-sm mt-1">Masuk dengan email atau WhatsApp</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground ml-1">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple/60" />
                      <Input type="email" placeholder="nama@email.com" className="h-14 rounded-xl pl-12 font-medium border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 transition-all" value={email} onChange={e => setEmail(e.target.value)} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground ml-1">Atau Nomor WhatsApp</label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 text-purple/60">
                        <MessageCircle className="w-5 h-5" />
                        <span className="text-sm font-bold">+62</span>
                      </div>
                      <Input type="tel" placeholder="812-3456-7890" className="h-14 rounded-xl pl-20 font-medium border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 transition-all" value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, ""))} />
                    </div>
                  </div>
                  <Button onClick={handleSendOTP} disabled={!email && phone.length < 10} className="w-full h-14 rounded-xl bg-purple hover:bg-purple/90 text-white font-bold text-lg shadow-lg shadow-purple/25 flex items-center justify-center gap-2">
                    Masuk Sekarang <ArrowRight className="w-5 h-5" />
                  </Button>
                </motion.div>
              )}

              {mode === "register" && step === "credential" && (
                <motion.div key="register-credential" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                  <div className="text-center mb-6">
                    <h2 className="text-xl font-bold text-navy dark:text-white tracking-tight">Daftar Akun Baru</h2>
                    <p className="text-muted-foreground text-sm mt-1">Buat akun dengan email atau WhatsApp</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground ml-1">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple/60" />
                      <Input type="email" placeholder="nama@email.com" className="h-14 rounded-xl pl-12 font-medium border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 transition-all" value={email} onChange={e => setEmail(e.target.value)} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground ml-1">Atau Nomor WhatsApp</label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 text-purple/60">
                        <MessageCircle className="w-5 h-5" />
                        <span className="text-sm font-bold">+62</span>
                      </div>
                      <Input type="tel" placeholder="812-3456-7890" className="h-14 rounded-xl pl-20 font-medium border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 transition-all" value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, ""))} />
                    </div>
                  </div>
                  <Button onClick={handleSendOTP} disabled={!email && phone.length < 10} className="w-full h-14 rounded-xl bg-purple hover:bg-purple/90 text-white font-bold text-lg shadow-lg shadow-purple/25 flex items-center justify-center gap-2">
                    Daftar Sekarang <ArrowRight className="w-5 h-5" />
                  </Button>
                </motion.div>
              )}

              {mode === "admin" && step === "credential" && (
                <motion.div key="admin-credential" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-purple/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <ShieldCheck className="w-8 h-8 text-purple" />
                    </div>
                    <h2 className="text-xl font-bold text-navy dark:text-white tracking-tight">Login Admin</h2>
                    <p className="text-muted-foreground text-sm mt-1">Akses khusus administrator</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground ml-1">Email Admin</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple/60" />
                      <Input type="email" placeholder="admin@laped.co.id" className="h-14 rounded-xl pl-12 font-medium border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 transition-all" value={email} onChange={e => setEmail(e.target.value)} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground ml-1">Kata Sandi</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple/60" />
                      <Input type="password" placeholder="••••••••" className="h-14 rounded-xl pl-12 font-medium border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 transition-all" value={password} onChange={e => setPassword(e.target.value)} />
                    </div>
                  </div>
                  <Button onClick={handleAdminLogin} disabled={!email || !password} className="w-full h-14 rounded-xl bg-purple hover:bg-purple/90 text-white font-bold text-lg shadow-lg shadow-purple/25 flex items-center justify-center gap-2">
                    Masuk Admin <ArrowRight className="w-5 h-5" />
                  </Button>
                  <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                    <p className="text-[10px] font-bold text-muted-foreground text-center uppercase">Demo: admin@laped.co.id / admin1233</p>
                  </div>
                </motion.div>
              )}

              {step === "otp" && (
                <motion.div key="otp" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-purple/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <MessageCircle className="w-8 h-8 text-purple" />
                    </div>
                    <h2 className="text-xl font-bold text-navy dark:text-white tracking-tight">Verifikasi OTP</h2>
                    <p className="text-muted-foreground text-sm mt-1">{email ? `Kode 6 digit dikirim ke ${email}` : `Kode 6 digit dikirim ke +62${phone}`}</p>
                  </div>
                  <div className="flex gap-2 justify-center">
                    {otp.map((digit, i) => (
                      <Input key={i} id={`otp-${i}`} type="text" inputMode="numeric" maxLength={1} value={digit} onChange={e => handleOtpChange(i, e.target.value)} onKeyDown={e => handleOtpKeyDown(i, e)} className="w-12 h-14 text-center text-xl font-bold rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 focus:border-purple dark:focus:border-purple" />
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <button onClick={() => setStep("credential")} className="text-purple font-bold text-xs hover:underline">Ubah {email ? "Email" : "Nomor"}</button>
                    {countdown > 0 ? (
                      <span className="text-muted-foreground text-xs font-bold flex items-center gap-1"><Timer className="w-3 h-3" /> Kirim ulang {countdown}s</span>
                    ) : (
                      <button onClick={handleSendOTP} className="text-purple font-bold text-xs hover:underline">Kirim Ulang</button>
                    )}
                  </div>
                  <Button onClick={handleVerifyOTP} disabled={otp.join("").length !== 6} className="w-full h-14 rounded-xl bg-purple hover:bg-purple/90 text-white font-bold text-lg shadow-lg shadow-purple/25 flex items-center justify-center gap-2">
                    Verifikasi <Check className="w-5 h-5" />
                  </Button>
                </motion.div>
              )}

              {step === "details" && (
                <motion.div key="details" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                  <div className="text-center mb-6">
                    <h2 className="text-xl font-bold text-navy dark:text-white tracking-tight">Lengkapi Profil</h2>
                    <p className="text-muted-foreground text-sm mt-1">Isi data untuk menyelesaikan pendaftaran</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground ml-1">Nama Lengkap</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple/60" />
                      <Input placeholder="Radit Suryana" className="h-14 rounded-xl pl-12 font-medium border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700 transition-all" value={userName} onChange={e => setUserName(e.target.value)} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground ml-1">Jenis Kelamin</label>
                    <div className="flex gap-3">
                      <button onClick={() => setGender("male")} className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl border-2 font-bold transition-all ${gender === "male" ? "border-purple bg-purple/5 text-purple" : "border-slate-200 dark:border-slate-700 text-slate-400"}`}>
                        <MarsStroke className="w-5 h-5" /> Laki-laki
                      </button>
                      <button onClick={() => setGender("female")} className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl border-2 font-bold transition-all ${gender === "female" ? "border-purple bg-purple/5 text-purple" : "border-slate-200 dark:border-slate-700 text-slate-400"}`}>
                        <Venus className="w-5 h-5" /> Perempuan
                      </button>
                    </div>
                  </div>
                  <div className="p-4 bg-purple/5 rounded-xl border border-purple/10">
                    <p className="text-xs font-bold text-purple text-center">Role: User</p>
                    <p className="text-[10px] text-muted-foreground text-center mt-1">Akun ini akan memiliki akses sebagai pengguna biasa</p>
                  </div>
                  <Button onClick={handleCompleteRegister} disabled={!userName || !gender} className="w-full h-14 rounded-xl bg-purple hover:bg-purple/90 text-white font-bold text-lg shadow-lg shadow-purple/25 flex items-center justify-center gap-2">
                    Selesaikan <ArrowRight className="w-5 h-5" />
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>

        <div className="mt-8 flex items-center justify-center gap-2 text-slate-400">
          <ShieldCheck className="w-4 h-4" />
          <span className="text-[10px] font-bold uppercase tracking-widest">Verifikasi Terenkripsi</span>
        </div>
      </div>
    </div>
  );
}
