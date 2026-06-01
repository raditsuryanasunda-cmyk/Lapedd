import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck, Phone, ArrowRight, MessageCircle, Check, Timer, UserPlus, LogIn } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Login() {
  const [, setLocation] = useLocation();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [step, setStep] = useState<"phone" | "otp" | "details">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [countdown, setCountdown] = useState(0);
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");

  const handleSendOTP = () => {
    if (phone.length < 10) return;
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
    if (userName && email) {
      setLocation("/");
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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="w-full max-w-md">
        {/* Logo Header */}
        <div className="text-center mb-10">
          <Link href="/" className="flex flex-col items-center mb-6 cursor-pointer group">
            <div className="flex items-center gap-1">
               <span className="font-heading font-extrabold text-5xl tracking-tighter logo-text-blue group-hover:scale-105 transition-transform">LaP</span>
               <span className="font-heading font-extrabold text-5xl tracking-tighter logo-text-red group-hover:scale-105 transition-transform">e</span>
               <span className="font-heading font-extrabold text-5xl tracking-tighter logo-text-blue group-hover:scale-105 transition-transform">d</span>
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] logo-text-blue -mt-2 opacity-80 italic">
              Zone ID
            </span>
          </Link>
        </div>

        <Card className="rounded-[2rem] border-none shadow-2xl overflow-hidden bg-white">
          <CardContent className="p-8">
            {/* Mode Toggle */}
            <div className="flex rounded-xl bg-slate-100 p-1 mb-8">
              <button
                onClick={() => { setMode("login"); setStep("phone"); setOtp(["","","","","",""]); }}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all ${
                  mode === "login" ? "bg-white shadow-sm text-primary" : "text-muted-foreground"
                }`}
              >
                <LogIn className="w-4 h-4" /> Masuk
              </button>
              <button
                onClick={() => { setMode("register"); setStep("phone"); setOtp(["","","","","",""]); }}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all ${
                  mode === "register" ? "bg-white shadow-sm text-primary" : "text-muted-foreground"
                }`}
              >
                <UserPlus className="w-4 h-4" /> Daftar
              </button>
            </div>

            <AnimatePresence mode="wait">
              {/* Phone Input Step */}
              {step === "phone" && (
                <motion.div
                  key="phone"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="text-center mb-6">
                    <h2 className="text-xl font-black uppercase italic tracking-tighter text-primary">
                      {mode === "login" ? "SELAMAT DATANG KEMBALI" : "DAFTAR AKUN BARU"}
                    </h2>
                    <p className="text-muted-foreground font-bold text-sm mt-1">
                      {mode === "login" ? "Masuk dengan WhatsApp OTP" : "Daftar dengan nomor WhatsApp"}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Nomor WhatsApp</label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 text-slate-400">
                        <MessageCircle className="w-5 h-5" />
                        <span className="text-sm font-bold">+62</span>
                      </div>
                      <Input
                        type="tel"
                        placeholder="812-3456-7890"
                        className="h-14 rounded-2xl pl-20 font-bold border-slate-100 bg-slate-50 focus:bg-white transition-all"
                        value={phone}
                        onChange={e => setPhone(e.target.value.replace(/\D/g, ""))}
                      />
                    </div>
                    <p className="text-[10px] text-muted-foreground ml-2">Kode OTP akan dikirim ke WhatsApp Anda</p>
                  </div>

                  <Button
                    onClick={handleSendOTP}
                    disabled={phone.length < 10}
                    className="w-full h-14 rounded-2xl bg-primary text-white font-black text-lg italic uppercase tracking-tighter shadow-xl shadow-primary/20 flex items-center justify-center gap-3"
                  >
                    {mode === "login" ? "MASUK SEKARANG" : "DAFTAR SEKARANG"} <ArrowRight className="w-5 h-5" />
                  </Button>
                </motion.div>
              )}

              {/* OTP Step */}
              {step === "otp" && (
                <motion.div
                  key="otp"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <MessageCircle className="w-8 h-8 text-primary" />
                    </div>
                    <h2 className="text-xl font-black uppercase italic tracking-tighter text-primary">VERIFIKASI OTP</h2>
                    <p className="text-muted-foreground font-bold text-sm mt-1">
                      Kode 6 digit dikirim ke WhatsApp +62{phone}
                    </p>
                  </div>

                  <div className="flex gap-2 justify-center">
                    {otp.map((digit, i) => (
                      <Input
                        key={i}
                        id={`otp-${i}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={e => handleOtpChange(i, e.target.value)}
                        onKeyDown={e => handleOtpKeyDown(i, e)}
                        className="w-12 h-14 text-center text-xl font-black rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:border-primary"
                      />
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <button
                      onClick={() => setStep("phone")}
                      className="text-primary font-bold text-xs hover:underline"
                    >
                      Ubah Nomor
                    </button>
                    {countdown > 0 ? (
                      <span className="text-muted-foreground text-xs font-bold flex items-center gap-1">
                        <Timer className="w-3 h-3" /> Kirim ulang dalam {countdown}s
                      </span>
                    ) : (
                      <button onClick={handleSendOTP} className="text-primary font-bold text-xs hover:underline">
                        Kirim Ulang
                      </button>
                    )}
                  </div>

                  <Button
                    onClick={handleVerifyOTP}
                    disabled={otp.join("").length !== 6}
                    className="w-full h-14 rounded-2xl bg-primary text-white font-black text-lg italic uppercase tracking-tighter shadow-xl shadow-primary/20 flex items-center justify-center gap-3"
                  >
                    VERIFIKASI <Check className="w-5 h-5" />
                  </Button>
                </motion.div>
              )}

              {/* Register Details Step */}
              {step === "details" && (
                <motion.div
                  key="details"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="text-center mb-6">
                    <h2 className="text-xl font-black uppercase italic tracking-tighter text-primary">LENGKAPI PROFIL</h2>
                    <p className="text-muted-foreground font-bold text-sm mt-1">Isi data untuk menyelesaikan pendaftaran</p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Nama Lengkap</label>
                    <Input
                      placeholder="Radit Suryana"
                      className="h-14 rounded-2xl font-bold border-slate-100 bg-slate-50 focus:bg-white transition-all"
                      value={userName}
                      onChange={e => setUserName(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Email</label>
                    <Input
                      type="email"
                      placeholder="nama@email.com"
                      className="h-14 rounded-2xl font-bold border-slate-100 bg-slate-50 focus:bg-white transition-all"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                    />
                  </div>

                  <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
                    <p className="text-xs font-bold text-primary text-center">Role: User</p>
                    <p className="text-[10px] text-muted-foreground text-center mt-1">Akun ini akan memiliki akses sebagai pengguna biasa</p>
                  </div>

                  <Button
                    onClick={handleCompleteRegister}
                    disabled={!userName || !email}
                    className="w-full h-14 rounded-2xl bg-primary text-white font-black text-lg italic uppercase tracking-tighter shadow-xl shadow-primary/20 flex items-center justify-center gap-3"
                  >
                    SELESAIKAN <ArrowRight className="w-5 h-5" />
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>

        <div className="mt-8 flex items-center justify-center gap-2 text-slate-400">
           <ShieldCheck className="w-4 h-4" />
           <span className="text-[10px] font-black uppercase tracking-widest">VERIFIKASI WHATSAPP TERENKRIPSI</span>
        </div>
      </div>
    </div>
  );
}
