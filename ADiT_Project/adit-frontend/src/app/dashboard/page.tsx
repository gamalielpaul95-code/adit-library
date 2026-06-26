"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bookmark, Download, FileText, TrendingUp, Loader2, Settings, ExternalLink } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { favoritesApi, downloadsApi } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [favorites, setFavorites] = useState<any[]>([]);
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { if (!authLoading && !user) router.push("/login"); }, [authLoading, user, router]);
  useEffect(() => {
    if (!user) return;
    Promise.all([favoritesApi.list(), downloadsApi.history()])
      .then(([f, h]) => { setFavorites(f); setHistory(h); })
      .finally(() => setLoading(false));
  }, [user]);

  if (authLoading || !user) return <div className="flex min-h-screen items-center justify-center bg-gray-50"><Loader2 className="animate-spin text-blue-500" size={28}/></div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <SiteHeader/>
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-800 to-blue-600 stripe-bg">
        <div className="pointer-events-none absolute top-0 right-0 h-60 w-60 rounded-full bg-gold-400/10 blur-[80px]"/>
        <div className="relative mx-auto max-w-7xl px-5 py-12 md:px-8">
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-400 to-gold-500 font-serif text-2xl font-bold text-navy-950 shadow-[0_0_24px_rgba(212,175,55,0.4)]">
              {user.name.charAt(0).toUpperCase()}
            </span>
            <div>
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-400">
                {user.role==="admin"?"Administrator":user.role==="librarian"?"Librarian":"Mwanachama"}
              </p>
              <h1 className="mt-0.5 font-serif text-2xl font-bold text-white md:text-3xl">
                Karibu, {user.name.split(" ")[0]}
              </h1>
              <p className="font-sans text-sm text-white/50">{user.email}</p>
            </div>
          </div>
          {/* Quick links */}
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/library" className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-4 py-2 font-sans text-sm font-medium text-white transition-all hover:bg-white/12">
              <FileText size={14}/> Vinjari Maktaba
            </Link>
            {(user.role==="admin"||user.role==="librarian")&&(
              <Link href="/admin" className="flex items-center gap-2 rounded-xl border border-gold-400/30 bg-gold-400/10 px-4 py-2 font-sans text-sm font-semibold text-gold-400 transition-all hover:bg-gold-400/15">
                <Settings size={14}/> Paneli ya Admin
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 space-y-10">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            {l:"Vipendwa",v:favorites.length,icon:Bookmark,color:"from-navy-900 to-blue-600"},
            {l:"Upakuaji",v:history.length,icon:Download,color:"from-gold-500 to-gold-400"},
            {l:"Akaunti",v:user.isVerified?"✓ Verified":"Pending",icon:FileText,color:"from-navy-800 to-navy-600"},
          ].map(s=>(
            <div key={s.l} className="rounded-2xl border border-navy-800/10 bg-white p-5 shadow-[0_2px_16px_rgba(4,13,26,0.06)]">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${s.color}`}>
                <s.icon size={16} strokeWidth={2} className="text-white"/>
              </div>
              <p className="mt-4 font-serif text-2xl font-bold text-navy-900">{s.v}</p>
              <p className="font-sans text-[11px] uppercase tracking-[0.1em] text-gray-400">{s.l}</p>
            </div>
          ))}
        </div>

        {/* Favorites */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-serif text-xl font-bold text-navy-900">Nyaraka Pendwa</h2>
            <Link href="/library" className="font-sans text-sm font-semibold text-blue-600 hover:text-blue-700">Ongeza zaidi →</Link>
          </div>
          {loading?(
            <Loader2 className="animate-spin text-blue-500" size={20}/>
          ):favorites.length>0?(
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {favorites.map(f=>(
                <Link key={f.id} href={`/library/${f.id}`}
                  className="group flex items-center gap-3 rounded-2xl border border-navy-800/10 bg-white p-4 shadow-[0_1px_8px_rgba(4,13,26,0.06)] transition-all hover:border-blue-200 hover:-translate-y-0.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-navy-900 to-blue-600 font-serif text-sm font-bold text-white">
                    {f.title.charAt(0)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-sans text-sm font-semibold text-navy-900">{f.title}</p>
                    <p className="font-sans text-xs text-gray-400">{f.category}</p>
                  </div>
                  <ExternalLink size={14} className="ml-auto shrink-0 text-gray-300 group-hover:text-blue-500"/>
                </Link>
              ))}
            </div>
          ):(
            <div className="rounded-2xl border border-dashed border-gray-200 bg-white py-10 text-center">
              <p className="font-sans text-sm text-gray-400">Bado hujahifadhi nyaraka yoyote.</p>
              <Link href="/library" className="mt-2 inline-block font-sans text-sm font-semibold text-blue-600">Tafuta sasa →</Link>
            </div>
          )}
        </div>

        {/* History */}
        <div>
          <h2 className="mb-5 flex items-center gap-2 font-serif text-xl font-bold text-navy-900">
            <TrendingUp size={18} className="text-gold-500"/> Historia ya Upakuaji
          </h2>
          <div className="overflow-hidden rounded-2xl border border-navy-800/10 bg-white shadow-[0_2px_16px_rgba(4,13,26,0.06)]">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/80">
                  {["Hati","Kundi","Tarehe",""].map(h=>(
                    <th key={h} className="px-5 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-gray-400">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {history.length===0&&!loading&&(
                  <tr><td colSpan={4} className="px-5 py-8 text-center font-sans text-sm text-gray-400">Bado hujapakua hati yoyote.</td></tr>
                )}
                {history.map(h=>(
                  <tr key={h.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                    <td className="px-5 py-3.5">
                      <Link href={`/library/${h.documentId}`} className="font-sans text-sm font-semibold text-navy-900 hover:text-blue-600">{h.title}</Link>
                    </td>
                    <td className="px-5 py-3.5 font-sans text-sm text-gray-400">{h.category}</td>
                    <td className="px-5 py-3.5 font-mono text-xs text-gray-400">{new Date(h.downloadedAt).toLocaleDateString("sw-TZ")}</td>
                    <td className="px-5 py-3.5 text-right">
                      <Link href={`/library/${h.documentId}`} className="font-sans text-xs font-bold text-blue-600 hover:text-blue-700">Fungua →</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <SiteFooter/>
    </div>
  );
}
