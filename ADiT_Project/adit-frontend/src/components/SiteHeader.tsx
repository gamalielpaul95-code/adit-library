"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { BookMarked, Search, Menu, X, LayoutDashboard, LogOut, Bell } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { notificationsApi } from "@/lib/api";

const nav = [
  { href: "/library", label: "Maktaba" },
  { href: "/categories", label: "Makundi" },
  { href: "/about", label: "Kuhusu" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [notifCount, setNotifCount] = useState(0);
  const { user, logout, loading } = useAuth();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    if (user) {
      notificationsApi.list().then(n => setNotifCount(n.length)).catch(() => {});
    }
  }, [user]);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled
        ? "bg-navy-950/95 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_32px_rgba(0,0,0,0.4)]"
        : "bg-navy-950/80 backdrop-blur-lg border-b border-white/5"
    }`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <span className="relative flex h-10 w-10 items-center justify-center">
            <img
              src="/images/adit-logo.png"
              alt="ADiT Logo"
              width={40}
              height={40}
              className="object-contain drop-shadow-[0_0_8px_rgba(212,175,55,0.5)] transition-all group-hover:drop-shadow-[0_0_16px_rgba(212,175,55,0.8)]"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-[17px] font-bold tracking-wide text-white">ADiT</span>
            <span className="text-[9px] uppercase tracking-[0.22em] text-gold-400/80 font-sans">Digital Library TZ</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}
              className="px-4 py-2 rounded-lg font-sans text-sm font-medium text-white/70 transition-all hover:text-white hover:bg-white/8">
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Auth */}
        <div className="hidden items-center gap-3 md:flex">
          <Link href="/library"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-white/60 transition-all hover:border-gold-400/50 hover:text-gold-400">
            <Search size={16} />
          </Link>
          {user && (
            <Link href="/dashboard"
              className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-white/60 transition-all hover:border-gold-400/50 hover:text-gold-400">
              <Bell size={16} />
              {notifCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold-400 font-mono text-[9px] font-bold text-navy-950">
                  {notifCount > 9 ? "9+" : notifCount}
                </span>
              )}
            </Link>
          )}
          {!loading && user ? (
            <div className="flex items-center gap-2">
              <Link href="/dashboard"
                className="flex items-center gap-2 rounded-lg bg-white/8 border border-white/10 px-3.5 py-2 font-sans text-sm font-medium text-white transition-all hover:bg-white/12">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-gold-400 to-gold-500 font-serif text-[11px] font-bold text-navy-950">
                  {user.name.charAt(0).toUpperCase()}
                </span>
                {user.name.split(" ")[0]}
              </Link>
              <button onClick={logout}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-white/50 transition-all hover:border-red-400/40 hover:text-red-400">
                <LogOut size={15} />
              </button>
            </div>
          ) : (
            <>
              <Link href="/login"
                className="px-4 py-2 rounded-lg font-sans text-sm font-medium text-white/70 transition-all hover:text-white">
                Ingia
              </Link>
              <Link href="/register"
                className="rounded-lg bg-gradient-to-r from-gold-500 to-gold-400 px-4 py-2 font-sans text-sm font-semibold text-navy-950 shadow-[0_0_16px_rgba(212,175,55,0.3)] transition-all hover:shadow-[0_0_24px_rgba(212,175,55,0.5)] hover:from-gold-400 hover:to-gold-300">
                Jisajili Bure
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-white md:hidden"
          onClick={() => setOpen(v => !v)}>
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/8 bg-navy-950/98 px-5 pb-5 md:hidden">
          <nav className="flex flex-col gap-1 pt-3">
            {nav.map(item => (
              <Link key={item.href} href={item.href}
                className="rounded-lg px-4 py-2.5 font-sans text-sm font-medium text-white/70 hover:bg-white/8 hover:text-white"
                onClick={() => setOpen(false)}>{item.label}</Link>
            ))}
            <div className="mt-3 flex gap-2 border-t border-white/8 pt-3">
              {!loading && user ? (
                <>
                  <Link href="/dashboard" className="flex-1 rounded-lg border border-white/15 py-2.5 text-center font-sans text-sm font-medium text-white" onClick={() => setOpen(false)}>Dashibodi</Link>
                  <button onClick={() => { logout(); setOpen(false); }} className="flex-1 rounded-lg bg-white/8 py-2.5 text-center font-sans text-sm font-medium text-white/70">Toka</button>
                </>
              ) : (
                <>
                  <Link href="/login" className="flex-1 rounded-lg border border-white/15 py-2.5 text-center font-sans text-sm font-medium text-white" onClick={() => setOpen(false)}>Ingia</Link>
                  <Link href="/register" className="flex-1 rounded-lg bg-gradient-to-r from-gold-500 to-gold-400 py-2.5 text-center font-sans text-sm font-semibold text-navy-950" onClick={() => setOpen(false)}>Jisajili</Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
