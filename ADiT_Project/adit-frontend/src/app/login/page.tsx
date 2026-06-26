"use client";
import { useState } from "react";
import Link from "next/link";
import { Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react";
import AuthShell from "@/components/AuthShell";
import { useAuth } from "@/lib/auth-context";

export default function LoginPage() {
  const { login, error } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try { await login(email, password); } catch {} finally { setBusy(false); }
  };

  return (
    <AuthShell title="Karibu Tena" subtitle="Ingia kwenye akaunti yako kupata nyaraka zote za ADiT."
      footer={<>Huna akaunti? <Link href="/register" className="font-semibold text-blue-600 hover:text-blue-700">Jisajili Bure</Link></>}>
      <button type="button"
        className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 font-sans text-sm font-semibold text-gray-700 shadow-sm transition-all hover:border-gray-300 hover:shadow-md">
        <GoogleIcon /> Endelea na Google
      </button>
      <div className="my-5 flex items-center gap-3">
        <span className="h-px flex-1 bg-gray-200" />
        <span className="font-sans text-[11px] uppercase tracking-[0.14em] text-gray-400">au kwa email</span>
        <span className="h-px flex-1 bg-gray-200" />
      </div>
      {error && <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-sans text-xs text-red-600">{error}</div>}
      <div className="mb-4 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 font-mono text-[11px] text-blue-600">
        🔑 Demo Admin: admin@adit.tz / Admin@123
      </div>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <label className="flex flex-col gap-1.5">
          <span className="font-sans text-xs font-semibold text-gray-600">Email</span>
          <div className="flex items-center gap-2.5 rounded-xl border border-gray-200 bg-white px-3.5 py-3 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
            <Mail size={15} className="text-gray-400" />
            <input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="jina@mfano.com"
              className="w-full bg-transparent font-sans text-sm text-navy-900 placeholder:text-gray-300 focus:outline-none" />
          </div>
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="font-sans text-xs font-semibold text-gray-600">Nenosiri</span>
          <div className="flex items-center gap-2.5 rounded-xl border border-gray-200 bg-white px-3.5 py-3 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
            <Lock size={15} className="text-gray-400" />
            <input required type={showPw?"text":"password"} value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••"
              className="w-full bg-transparent font-sans text-sm text-navy-900 placeholder:text-gray-300 focus:outline-none" />
            <button type="button" onClick={()=>setShowPw(v=>!v)}>
              {showPw?<EyeOff size={15} className="text-gray-400"/>:<Eye size={15} className="text-gray-400"/>}
            </button>
          </div>
        </label>
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 font-sans text-xs text-gray-500">
            <input type="checkbox" className="h-3.5 w-3.5 accent-blue-600" /> Nikumbuke
          </label>
          <a href="/forgot-password" className="font-sans text-xs font-semibold text-blue-600 hover:text-blue-700">Umesahau?</a>
        </div>
        <button type="submit" disabled={busy}
          className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 to-blue-600 py-3.5 font-sans text-sm font-bold text-white shadow-[0_4px_16px_rgba(37,99,235,0.3)] transition-all hover:shadow-[0_4px_24px_rgba(37,99,235,0.5)] disabled:opacity-60">
          {busy&&<Loader2 size={15} className="animate-spin"/>} Ingia
        </button>
      </form>
    </AuthShell>
  );
}
function GoogleIcon() {
  return <svg width="16" height="16" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.6-6 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.1 29.5 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 16 19 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.1 29.5 4 24 4 16.3 4 9.6 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.4 0 10.3-2.1 14-5.5l-6.5-5.4C29.5 35 26.9 36 24 36c-5.3 0-9.7-3.4-11.3-8.1l-6.6 5.1C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.2-4.1 5.6l6.5 5.4C40.9 36.6 44 30.9 44 24c0-1.2-.1-2.4-.4-3.5z"/></svg>;
}
