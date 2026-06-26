"use client";
import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, Loader2, X } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import DocumentCard from "@/components/DocumentCard";
import { documentsApi, categoriesApi, ApiDocument, ApiCategory } from "@/lib/api";

export default function LibraryContent() {
  const searchParams = useSearchParams();
  const [query,setQuery]=useState(searchParams.get("q")??"");
  const [activeCategory,setActiveCategory]=useState<string|null>(searchParams.get("category"));
  const [activeLang,setActiveLang]=useState<string|null>(null);
  const [categories,setCategories]=useState<ApiCategory[]>([]);
  const [results,setResults]=useState<ApiDocument[]>([]);
  const [total,setTotal]=useState(0);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState<string|null>(null);

  useEffect(()=>{categoriesApi.list().then(setCategories).catch(()=>{});},[]);

  const runSearch=useCallback(()=>{
    setLoading(true); setError(null);
    documentsApi.search({q:query||undefined,category:activeCategory||undefined,language:activeLang||undefined,limit:24})
      .then(r=>{setResults(r.items);setTotal(r.total);})
      .catch(()=>setError("Imeshindikana kupakua nyaraka. Hakikisha backend inaendesha kwenye port 4000."))
      .finally(()=>setLoading(false));
  },[query,activeCategory,activeLang]);

  useEffect(()=>{const t=setTimeout(runSearch,300);return()=>clearTimeout(t);},[runSearch]);

  return (
    <div className="min-h-screen bg-gray-50">
      <SiteHeader />
      {/* Page header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-800 to-blue-600 stripe-bg">
        <div className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-gold-400/10 blur-[80px]"/>
        <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-8">
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">ADiT Catalog Search</span>
          <h1 className="mt-2 font-serif text-3xl font-bold text-white md:text-4xl">Tafuta Maktabani</h1>
          <p className="mt-2 max-w-xl font-sans text-sm text-white/60">Nyaraka, vitabu na machapisho ya SDA Tanzania — yote mahali pamoja.</p>
          <div className="mt-6 flex max-w-xl items-center gap-3 rounded-xl border border-white/12 bg-white/8 px-4 py-3.5 focus-within:border-gold-400/50 transition-all">
            <Search size={18} className="shrink-0 text-gold-400"/>
            <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Tafuta kwa jina, mwandishi, au kundi..."
              className="w-full bg-transparent font-sans text-sm text-white placeholder:text-white/40 focus:outline-none"/>
            {query&&<button onClick={()=>setQuery("")}><X size={16} className="text-white/40 hover:text-white"/></button>}
          </div>
          {/* Active filters */}
          <div className="mt-3 flex flex-wrap gap-2">
            {activeLang&&<span className="flex items-center gap-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 px-3 py-1 font-sans text-[11px] text-blue-300">{activeLang}<button onClick={()=>setActiveLang(null)}><X size={10}/></button></span>}
            {activeCategory&&<span className="flex items-center gap-1.5 rounded-full bg-gold-400/20 border border-gold-400/30 px-3 py-1 font-sans text-[11px] text-gold-300">{activeCategory}<button onClick={()=>setActiveCategory(null)}><X size={10}/></button></span>}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr]">
          {/* Sidebar */}
          <aside>
            <div className="rounded-2xl border border-navy-800/10 bg-white p-5 shadow-[0_2px_16px_rgba(4,13,26,0.06)]">
              <h3 className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-gray-400">
                <SlidersHorizontal size={13}/> Vichungi
              </h3>
              <div className="mt-4 space-y-5">
                <div>
                  <p className="mb-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-navy-800">Lugha</p>
                  <div className="flex flex-wrap gap-2">
                    {(["Kiswahili","English"] as const).map(lang=>(
                      <button key={lang} onClick={()=>setActiveLang(activeLang===lang?null:lang)}
                        className={`rounded-full px-3 py-1.5 font-sans text-xs font-semibold transition-all ${activeLang===lang?"bg-blue-600 text-white shadow-[0_0_12px_rgba(37,99,235,0.4)]":"border border-gray-200 bg-gray-50 text-gray-600 hover:border-blue-300 hover:text-blue-600"}`}>
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-navy-800">Makundi</p>
                  <div className="flex flex-col gap-0.5">
                    <button onClick={()=>setActiveCategory(null)}
                      className={`rounded-lg px-3 py-2 text-left font-sans text-sm transition-all ${!activeCategory?"bg-navy-900 text-white font-semibold":"text-gray-500 hover:bg-gray-50 hover:text-navy-800"}`}>
                      Makundi Yote
                    </button>
                    {categories.map(cat=>(
                      <button key={cat.id} onClick={()=>setActiveCategory(cat.name)}
                        className={`flex items-center justify-between rounded-lg px-3 py-2 text-left font-sans text-sm transition-all ${activeCategory===cat.name?"bg-navy-900 text-white font-semibold":"text-gray-500 hover:bg-gray-50 hover:text-navy-800"}`}>
                        <span className="truncate">{cat.name}</span>
                        <span className={`font-mono text-[10px] ${activeCategory===cat.name?"text-gold-400":"text-gray-300"}`}>{cat.documentCount}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Results */}
          <div>
            <div className="mb-5 flex items-center justify-between">
              <p className="font-sans text-sm text-gray-400">
                Matokeo: <span className="font-bold text-navy-900">{total}</span> nyaraka
              </p>
              {loading&&<Loader2 size={16} className="animate-spin text-blue-500"/>}
            </div>
            {error?(
              <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center">
                <p className="font-sans text-sm text-red-500">{error}</p>
              </div>
            ):results.length>0?(
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {results.map(doc=><DocumentCard key={doc.id} doc={doc}/>)}
              </div>
            ):!loading?(
              <div className="rounded-2xl border border-dashed border-gray-200 bg-white px-6 py-20 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-300">
                  <Search size={20}/>
                </div>
                <p className="font-serif text-lg font-semibold text-navy-900">Hakuna nyaraka</p>
                <p className="mt-1 font-sans text-sm text-gray-400">Jaribu maneno mengine au uondoe vichungi.</p>
              </div>
            ):null}
          </div>
        </div>
      </div>
      <SiteFooter/>
    </div>
  );
}
