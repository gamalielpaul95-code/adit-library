"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search, ArrowRight, BookOpen, Users, Compass, Star, Award,
  HeartPulse, Home as HomeIcon, Wallet, Megaphone, Scroll, Newspaper,
  FlaskConical, Shield, Download, Globe2, Zap, ChevronRight, Feather,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import DocumentCard from "@/components/DocumentCard";
import { categoriesApi, documentsApi, ApiCategory, ApiDocument } from "@/lib/api";

const CAT_ICONS: Record<string,string> = {
  "spirit-of-prophecy":"✦","sabbath-school-lessons":"📖","youth-ministries":"🌟",
  "pathfinder":"🧭","adventurer":"⭐","master-guide":"🏆","health-ministries":"💚",
  "family-ministries":"🏠","stewardship":"💎","evangelism":"📢",
  "church-manuals":"📋","articles":"📰","research-papers":"🔬",
};

const FEATURES = [
  { icon: Shield, title: "Usalama 100%", desc: "SSL Encryption na JWT Authentication ya hali ya juu", color: "text-blue-400", bg: "from-navy-900 to-blue-700" },
  { icon: Download, title: "Pakua Bure", desc: "PDF zote bila malipo — wakati wowote, mahali popote", color: "text-gold-400", bg: "from-gold-600 to-gold-400" },
  { icon: Globe2, title: "Mahali Popote", desc: "Fikia kwenye simu, tablet au kompyuta yoyote", color: "text-blue-300", bg: "from-blue-700 to-blue-500" },
  { icon: Zap, title: "Haraka Sana", desc: "Matokeo ya utafutaji ndani ya sekunde chini ya 2", color: "text-gold-300", bg: "from-navy-800 to-blue-600" },
];

export default function HomePage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [categories, setCategories] = useState<ApiCategory[]>([]);
  const [documents, setDocuments] = useState<ApiDocument[]>([]);
  const [total, setTotal] = useState(0);
  const [catLoaded, setCatLoaded] = useState(false);

  useEffect(() => {
    categoriesApi.list().then(c => { setCategories(c); setCatLoaded(true); }).catch(() => setCatLoaded(true));
    documentsApi.search({ limit: 6 }).then(r => { setDocuments(r.items); setTotal(r.total); }).catch(() => {});
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/library${query ? `?q=${encodeURIComponent(query)}` : ""}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SiteHeader />

      {/* ═══════════════ HERO ═══════════════ */}
      <section
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #040D1A 0%, #0D2045 45%, #071528 75%, #102856 100%)",
          minHeight: "100vh",
        }}
      >
        {/* Stripe overlay */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: "repeating-linear-gradient(-45deg, transparent, transparent 12px, #fff 12px, #fff 13px)" }} />

        {/* Glow orbs */}
        <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, #2563EB 0%, transparent 70%)", filter: "blur(60px)" }} />
        <div className="pointer-events-none absolute top-40 right-0 h-80 w-80 rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, #D4AF37 0%, transparent 70%)", filter: "blur(60px)" }} />

        <div className="relative mx-auto max-w-7xl px-5 md:px-8" style={{ paddingTop: "clamp(60px, 10vh, 120px)", paddingBottom: "clamp(40px, 8vh, 100px)" }}>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">

            {/* ── Left: Text ── */}
            <div>
              {/* Badge */}
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2"
                style={{ borderColor: "rgba(212,175,55,0.4)", background: "rgba(212,175,55,0.08)" }}>
                <img src="/images/adit-logo.png" alt="" width={20} height={20} className="object-contain opacity-90" />
                <span className="font-sans text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: "#D4AF37" }}>
                  Kanisa la SDA Tanzania · Maktaba Rasmi ya Kidigitali
                </span>
              </div>

              {/* Headline */}
              <h1 className="font-serif font-bold leading-[1.06]" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
                <span className="block text-white">Maktaba ya</span>
                <span className="block mt-1" style={{
                  background: "linear-gradient(135deg, #D4AF37 0%, #F5D96E 50%, #B8860B 100%)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text"
                }}>Kidigitali</span>
                <span className="block mt-1" style={{
                  background: "linear-gradient(135deg, #60A5FA 0%, #3B82F6 50%, #1A4FC4 100%)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text"
                }}>ya SDA Tanzania</span>
              </h1>

              <p className="mt-6 font-sans leading-relaxed" style={{ fontSize: "clamp(0.95rem, 2vw, 1.1rem)", color: "rgba(255,255,255,0.65)", maxWidth: 480 }}>
                Hifadhi la vitabu, masomo ya Sabato, miongozo ya vijana na machapisho
                ya kanisa — yanayofikiwa na kila mwamini, popote ulipo, wakati wowote.
              </p>

              {/* Search */}
              <form onSubmit={handleSearch} className="mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
                <div className="flex flex-1 items-center gap-3 rounded-xl px-4 py-3.5 transition-all"
                  style={{ border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.07)" }}>
                  <Search size={18} style={{ color: "#D4AF37", flexShrink: 0 }} />
                  <input value={query} onChange={e => setQuery(e.target.value)}
                    placeholder="Tafuta kitabu, somo, mwandishi..."
                    className="w-full bg-transparent font-sans text-sm text-white placeholder:text-white/35 focus:outline-none" />
                </div>
                <button type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-sans text-sm font-bold transition-all"
                  style={{ background: "linear-gradient(135deg, #B8860B, #D4AF37, #E8C84A)", color: "#040D1A", boxShadow: "0 0 24px rgba(212,175,55,0.4)" }}>
                  Tafuta <ArrowRight size={16} />
                </button>
              </form>

              {/* Trust icons */}
              <div className="mt-5 flex flex-wrap gap-4" style={{ fontSize: "0.7rem" }}>
                {[
                  { icon: Shield, label: "SSL Secured", color: "#60A5FA" },
                  { icon: Star, label: "SDA Tanzania Official", color: "#D4AF37" },
                  { icon: Globe2, label: "Kiswahili & English", color: "#4ADE80" },
                ].map(t => (
                  <span key={t.label} className="flex items-center gap-1.5 font-sans font-semibold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.45)" }}>
                    <t.icon size={12} style={{ color: t.color }} /> {t.label}
                  </span>
                ))}
              </div>
            </div>

            {/* ── Right: Person photo ── */}
            <div className="relative flex items-end justify-center lg:justify-end">
              {/* Decorative ring behind photo */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="rounded-full opacity-20"
                  style={{ width: 420, height: 420, border: "2px solid #D4AF37",
                    boxShadow: "0 0 60px rgba(212,175,55,0.3)" }} />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="rounded-full opacity-10"
                  style={{ width: 340, height: 340, background: "radial-gradient(circle, #1A4FC4, transparent)" }} />
              </div>

              {/* Photo container */}
              <div className="relative z-10">
                {/* Gold glow card */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl"
                  style={{
                    maxWidth: 360,
                    border: "2px solid rgba(212,175,55,0.3)",
                    boxShadow: "0 24px 80px rgba(4,13,26,0.6), 0 0 40px rgba(212,175,55,0.2)",
                  }}>
                  {/* Gradient overlay on photo */}
                  <div className="absolute inset-0 z-10"
                    style={{ background: "linear-gradient(to top, rgba(4,13,26,0.7) 0%, rgba(4,13,26,0.1) 40%, transparent 70%)" }} />

                  <img
                    src="/images/gamaliel.jpg"
                    alt="Gamaliel Paul — ADiT Developer"
                    className="block w-full object-cover object-top"
                    style={{ height: "clamp(320px, 45vw, 480px)" }}
                  />

                  {/* Name card overlay at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 z-20 px-5 pb-5">
                    <div className="rounded-2xl px-4 py-3"
                      style={{ background: "rgba(4,13,26,0.85)", backdropFilter: "blur(20px)", border: "1px solid rgba(212,175,55,0.25)" }}>
                      <p className="font-serif text-base font-bold text-white">Gamaliel Paul</p>
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: "#D4AF37" }}>
                        ADiT Developer · VisionRaj
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating stat badge top-right */}
                <div className="absolute -right-4 top-8 z-20 rounded-2xl px-4 py-3 text-center shadow-xl"
                  style={{ background: "rgba(13,32,69,0.95)", border: "1px solid rgba(212,175,55,0.3)", backdropFilter: "blur(16px)" }}>
                  <p className="font-serif text-xl font-bold" style={{ background: "linear-gradient(135deg, #D4AF37, #F5D96E)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                    {total > 0 ? `${total}+` : "5,200+"}
                  </p>
                  <p className="font-mono text-[9px] uppercase tracking-widest text-white/50">Nyaraka</p>
                </div>

                {/* Floating badge bottom-left */}
                <div className="absolute -left-4 top-1/2 z-20 -translate-y-1/2 rounded-2xl px-4 py-3 text-center shadow-xl"
                  style={{ background: "rgba(13,32,69,0.95)", border: "1px solid rgba(37,99,235,0.4)", backdropFilter: "blur(16px)" }}>
                  <p className="font-serif text-xl font-bold" style={{ color: "#60A5FA" }}>10K+</p>
                  <p className="font-mono text-[9px] uppercase tracking-widest text-white/50">Watumiaji</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="relative" style={{ borderTop: "1px solid rgba(255,255,255,0.07)", background: "rgba(4,13,26,0.6)", backdropFilter: "blur(20px)" }}>
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/10 px-5 md:grid-cols-4 md:px-8">
            {[
              { v: total > 0 ? `${total}+` : "5,200+", l: "Nyaraka Zilizohifadhiwa" },
              { v: "10,400+", l: "Watumiaji Waliosajiliwa" },
              { v: "1,300+", l: "Upakuaji kwa Mwezi" },
              { v: "180+", l: "Makanisa Yanayotumia" },
            ].map((s, i) => (
              <div key={i} className="flex flex-col items-center gap-1 py-6" style={{ borderLeft: i > 0 ? "1px solid rgba(255,255,255,0.07)" : "none" }}>
                <span className="font-serif font-bold" style={{
                  fontSize: "clamp(1.5rem, 3vw, 2rem)",
                  background: "linear-gradient(135deg, #D4AF37 0%, #F5D96E 50%, #B8860B 100%)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text"
                }}>{s.v}</span>
                <span className="text-center font-sans text-[10px] font-semibold uppercase tracking-[0.12em]" style={{ color: "rgba(255,255,255,0.4)" }}>{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ FEATURES ═══════════════ */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="mb-10 text-center">
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: "#1A4FC4" }}>
            Kwa Nini ADiT?
          </span>
          <h2 className="mt-2 font-serif font-bold text-navy-900" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)" }}>
            Maktaba Iliyoundwa kwa Kizazi cha Kisasa
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <div key={f.title}
              className="flex flex-col gap-4 rounded-2xl border p-6 card-hover"
              style={{ borderColor: "rgba(7,21,40,0.1)", background: "#fff", boxShadow: "0 2px 16px rgba(4,13,26,0.06)" }}>
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${f.bg}`}>
                <f.icon size={20} strokeWidth={1.75} className="text-white" />
              </div>
              <div>
                <h3 className="font-serif text-base font-bold text-navy-900">{f.title}</h3>
                <p className="mt-1.5 font-sans text-xs leading-relaxed text-gray-400">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════ CATEGORIES ═══════════════ */}
      <section className="py-20" style={{ background: "linear-gradient(180deg, #F8FAFF 0%, #EEF2FF 100%)", borderTop: "1px solid rgba(7,21,40,0.06)", borderBottom: "1px solid rgba(7,21,40,0.06)" }}>
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <span className="font-sans text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: "#1A4FC4" }}>
                Rafu za Maktaba
              </span>
              <h2 className="mt-2 font-serif font-bold text-navy-900" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)" }}>
                Vinjari kwa Makundi
              </h2>
            </div>
            <Link href="/categories"
              className="hidden items-center gap-1.5 rounded-full border px-4 py-2 font-sans text-sm font-bold transition-all hover:shadow-md md:flex"
              style={{ borderColor: "#BFDBFE", background: "#fff", color: "#1D4ED8" }}>
              Makundi yote <ChevronRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {(catLoaded ? categories : Array(10).fill(null)).map((cat, i) => (
              cat ? (
                <Link key={cat.id} href={`/library?category=${encodeURIComponent(cat.name)}`}
                  className="group flex items-center gap-3 rounded-xl border p-4 transition-all card-hover"
                  style={{ borderColor: "rgba(7,21,40,0.08)", background: "#fff", boxShadow: "0 1px 6px rgba(4,13,26,0.04)" }}>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg"
                    style={{ background: "linear-gradient(135deg, #0D2045, #163672)" }}>
                    {CAT_ICONS[cat.slug] ?? "📚"}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-sans text-[13px] font-semibold text-navy-900 group-hover:text-blue-600 transition-colors">{cat.name}</span>
                    <span className="block font-mono text-[10px] font-bold" style={{ color: "#1A4FC4" }}>{cat.documentCount}</span>
                  </span>
                </Link>
              ) : (
                <div key={i} className="h-[72px] animate-pulse rounded-xl" style={{ background: "rgba(7,21,40,0.06)" }} />
              )
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ FEATURED DOCS ═══════════════ */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <span className="font-sans text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: "#B8860B" }}>
              Kadi za Katalogi
            </span>
            <h2 className="mt-2 font-serif font-bold text-navy-900" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)" }}>
              Nyaraka Zilizoongezwa Hivi Karibuni
            </h2>
          </div>
          <Link href="/library"
            className="hidden items-center gap-1.5 rounded-full border px-4 py-2 font-sans text-sm font-bold transition-all hover:shadow-md md:flex"
            style={{ borderColor: "#FDE68A", background: "#fff", color: "#B8860B" }}>
            Maktaba yote <ChevronRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {documents.length > 0
            ? documents.map(doc => <DocumentCard key={doc.id} doc={doc} />)
            : Array(6).fill(null).map((_, i) => (
                <div key={i} className="h-72 animate-pulse rounded-2xl" style={{ background: "rgba(7,21,40,0.06)" }} />
              ))
          }
        </div>
      </section>

      {/* ═══════════════ CTA ═══════════════ */}
      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8">
        <div className="relative overflow-hidden rounded-3xl p-12 text-center"
          style={{
            background: "linear-gradient(135deg, #040D1A 0%, #0D2045 40%, #163672 70%, #1A4FC4 100%)",
          }}>
          <div className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: "repeating-linear-gradient(-45deg, transparent, transparent 10px, #fff 10px, #fff 11px)" }} />
          <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 rounded-full opacity-20"
            style={{ width: 400, height: 400, background: "radial-gradient(circle, #D4AF37, transparent)", filter: "blur(60px)" }} />

          <div className="relative">
            <img src="/images/adit-logo.png" alt="" width={64} height={64} className="mx-auto mb-4 object-contain drop-shadow-[0_0_20px_rgba(212,175,55,0.6)]" />
            <h2 className="font-serif font-bold text-white" style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)" }}>
              Anza Safari Yako ya Kujifunza Leo
            </h2>
            <p className="mx-auto mt-3 max-w-lg font-sans text-sm text-white/60 md:text-base">
              Jiunge na watumiaji zaidi ya 10,000 wanaotumia ADiT kila siku.
              Pakua, soma na uhifadhi nyaraka unazozipenda — <span className="text-gold-300 font-semibold">bure kabisa</span>.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/register"
                className="rounded-xl px-8 py-3.5 font-sans text-sm font-bold transition-all"
                style={{
                  background: "linear-gradient(135deg, #B8860B, #D4AF37, #E8C84A)",
                  color: "#040D1A",
                  boxShadow: "0 0 32px rgba(212,175,55,0.45)",
                }}>
                Jisajili Bure — Dakika 1 ✓
              </Link>
              <Link href="/library"
                className="rounded-xl border px-8 py-3.5 font-sans text-sm font-semibold text-white transition-all hover:bg-white/10"
                style={{ borderColor: "rgba(255,255,255,0.2)" }}>
                Vinjari Kwanza →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
