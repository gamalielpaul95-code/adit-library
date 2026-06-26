"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronRight, Loader2 } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { categoriesApi, ApiCategory } from "@/lib/api";
const CAT_ICONS: Record<string,string> = {"spirit-of-prophecy":"✦","sabbath-school-lessons":"📖","youth-ministries":"🌟","pathfinder":"🧭","adventurer":"⭐","master-guide":"🏆","health-ministries":"💚","family-ministries":"🏠","stewardship":"💎","evangelism":"📢","church-manuals":"📋","articles":"📰","research-papers":"🔬"};
const CAT_COLORS = ["from-navy-950 to-blue-600","from-navy-900 to-navy-700","from-blue-600 to-blue-400","from-navy-800 to-blue-500","from-navy-950 to-navy-700","from-blue-600 to-navy-800","from-navy-700 to-blue-600"];

export default function CategoriesPage() {
  const [categories,setCategories]=useState<ApiCategory[]>([]);
  const [loading,setLoading]=useState(true);
  useEffect(()=>{categoriesApi.list().then(setCategories).finally(()=>setLoading(false));},[] );
  return (
    <div className="min-h-screen bg-gray-50">
      <SiteHeader/>
      <div className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-800 to-blue-600 stripe-bg">
        <div className="pointer-events-none absolute top-0 right-0 h-72 w-72 rounded-full bg-gold-400/10 blur-[80px]"/>
        <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-8">
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">Rafu za Maktaba</span>
          <h1 className="mt-2 font-serif text-3xl font-bold text-white md:text-4xl">Makundi Yote</h1>
          <p className="mt-2 max-w-xl font-sans text-sm text-white/60">Vinjari nyaraka 5,200+ za ADiT kulingana na makundi ya kanisa.</p>
        </div>
      </div>
      <section className="mx-auto max-w-7xl px-5 py-14 md:px-8">
        {loading?(
          <div className="flex justify-center py-20"><Loader2 className="animate-spin text-blue-500" size={28}/></div>
        ):(
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat,i)=>(
              <Link key={cat.id} href={`/library?category=${encodeURIComponent(cat.name)}`}
                className="group relative overflow-hidden rounded-2xl border border-navy-800/10 bg-white shadow-[0_2px_16px_rgba(4,13,26,0.06)] card-hover">
                <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${CAT_COLORS[i%CAT_COLORS.length]}`}/>
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <span className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${CAT_COLORS[i%CAT_COLORS.length]} text-2xl shadow-[0_4px_16px_rgba(4,13,26,0.2)]`}>
                      {CAT_ICONS[cat.slug]??"📚"}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-blue-500">{cat.documentCount}</span>
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-bold text-navy-900">{cat.name}</h3>
                  <p className="mt-1 font-sans text-xs text-gray-400">nyaraka zilizohifadhiwa</p>
                  <div className="mt-4 flex items-center gap-1.5 font-sans text-sm font-semibold text-blue-600 transition-all group-hover:gap-3">
                    Vinjari kundi <ChevronRight size={15}/>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
      <SiteFooter/>
    </div>
  );
}
