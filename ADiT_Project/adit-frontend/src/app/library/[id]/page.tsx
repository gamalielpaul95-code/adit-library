"use client";
import { useEffect, useState, use as usePromise } from "react";
import Link from "next/link";
import { Download, Bookmark, BookmarkCheck, Share2, FileText, Calendar, Languages, User, Loader2, ArrowLeft, ExternalLink, Tag } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import DocumentCard, { coverTone } from "@/components/DocumentCard";
import { documentsApi, favoritesApi, ApiDocument, fileUrl } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";

export default function DocumentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = usePromise(params);
  const { user } = useAuth();
  const [doc, setDoc] = useState<ApiDocument | null>(null);
  const [related, setRelated] = useState<ApiDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [isFav, setIsFav] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [favBusy, setFavBusy] = useState(false);
  const [shared, setShared] = useState(false);

  useEffect(() => {
    setLoading(true);
    documentsApi.get(id)
      .then(async d => {
        setDoc(d);
        if (d.category) {
          const r = await documentsApi.search({ category: d.category, limit: 6 });
          setRelated(r.items.filter(x => x.id !== d.id).slice(0, 3));
        }
        if (user) favoritesApi.list().then(f => setIsFav(f.some((x: any) => x.id === d.id))).catch(() => {});
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [id, user]);

  const handleDownload = async () => {
    if (!user) return (window.location.href = "/login");
    setDownloading(true);
    try {
      const updated = await documentsApi.download(id);
      setDoc(updated);
      const url = fileUrl(updated.filePath);
      if (url) window.open(url, "_blank");
    } finally { setDownloading(false); }
  };

  const toggleFav = async () => {
    if (!user) return (window.location.href = "/login");
    setFavBusy(true);
    try {
      if (isFav) { await favoritesApi.remove(id); setIsFav(false); }
      else { await favoritesApi.add(id); setIsFav(true); }
    } finally { setFavBusy(false); }
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href).then(() => {
      setShared(true); setTimeout(() => setShared(false), 2000);
    });
  };

  if (loading) return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <Loader2 className="animate-spin text-blue-500" size={32}/>
    </div>
  );

  if (notFound || !doc) return (
    <div className="min-h-screen bg-gray-50">
      <SiteHeader/>
      <div className="mx-auto max-w-2xl px-5 py-24 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100 text-gray-300"><FileText size={28}/></div>
        <h1 className="font-serif text-2xl font-bold text-navy-900">Hati haikupatikana</h1>
        <p className="mt-2 font-sans text-sm text-gray-400">Hakikisha backend inafanya kazi kwenye port 4000.</p>
        <Link href="/library" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 font-sans text-sm font-bold text-white">
          <ArrowLeft size={15}/> Rudi Maktabani
        </Link>
      </div>
      <SiteFooter/>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <SiteHeader/>

      {/* Breadcrumb */}
      <div className="border-b border-gray-100 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-3 md:px-8">
          <nav className="flex items-center gap-2 font-sans text-xs text-gray-400">
            <Link href="/library" className="flex items-center gap-1.5 hover:text-blue-600"><ArrowLeft size={12}/> Maktaba</Link>
            <span>/</span>
            <Link href={`/library?category=${encodeURIComponent(doc.category??"")} `} className="hover:text-blue-600">{doc.category}</Link>
            <span>/</span>
            <span className="font-semibold text-navy-900">{doc.catalogNo}</span>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_340px]">
          {/* Left: Viewer */}
          <div>
            <div className="overflow-hidden rounded-2xl border border-navy-800/10 bg-navy-950 shadow-[0_8px_40px_rgba(4,13,26,0.2)]">
              {/* Toolbar */}
              <div className="flex items-center justify-between border-b border-white/8 bg-navy-900 px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500/70"/>
                  <div className="h-3 w-3 rounded-full bg-gold-400/70"/>
                  <div className="h-3 w-3 rounded-full bg-blue-400/70"/>
                </div>
                <span className="font-mono text-[11px] text-white/40">{doc.catalogNo} · {doc.title.slice(0,30)}{doc.title.length>30?"…":""}</span>
                {doc.filePath&&(
                  <a href={fileUrl(doc.filePath)??"#"} target="_blank" rel="noreferrer"
                    className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/6 px-2.5 py-1.5 font-sans text-[11px] text-white/60 hover:text-white">
                    <ExternalLink size={11}/> Fungua
                  </a>
                )}
              </div>
              {/* Viewer body */}
              {doc.filePath ? (
                <iframe src={fileUrl(doc.filePath)??undefined} className="h-[65vh] w-full" title={doc.title}/>
              ) : (
                <div className={`flex h-[65vh] items-center justify-center bg-gradient-to-br ${coverTone(doc.id)}`}>
                  <div className="mx-auto max-w-xs rounded-2xl border border-white/15 bg-white/10 p-8 text-center backdrop-blur-xl">
                    <FileText size={36} className="mx-auto text-white/70" strokeWidth={1.25}/>
                    <p className="mt-4 font-serif text-lg font-semibold text-white">{doc.title}</p>
                    <p className="mt-2 font-sans text-xs leading-relaxed text-white/50">
                      Faili la PDF bado halijapakiwa na msimamizi wa maktaba.
                    </p>
                    {(user?.role==="admin"||user?.role==="librarian")&&(
                      <Link href="/admin" className="mt-4 inline-block rounded-xl bg-gold-400 px-4 py-2 font-sans text-xs font-bold text-navy-950">
                        Pakia PDF → Admin
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Description */}
            {doc.description && (
              <div className="mt-6 rounded-2xl border border-navy-800/10 bg-white p-6 shadow-[0_2px_12px_rgba(4,13,26,0.05)]">
                <h2 className="font-serif text-lg font-bold text-navy-900">Maelezo</h2>
                <p className="mt-3 font-sans text-sm leading-relaxed text-gray-500">{doc.description}</p>
                {doc.tags && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {doc.tags.split(",").map(t => t.trim()).filter(Boolean).map(tag => (
                      <span key={tag} className="flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 font-sans text-[11px] font-medium text-blue-600">
                        <Tag size={10}/> {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Sidebar */}
          <aside className="space-y-4">
            {/* Main card */}
            <div className="overflow-hidden rounded-2xl border border-navy-800/10 bg-white shadow-[0_2px_16px_rgba(4,13,26,0.08)]">
              {/* Cover strip */}
              <div className={`h-3 bg-gradient-to-r ${coverTone(doc.id)}`}/>
              <div className="p-6">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-gold-500">{doc.catalogNo}</span>
                <h1 className="mt-2 font-serif text-xl font-bold leading-snug text-navy-900">{doc.title}</h1>
                {doc.author && <p className="mt-1.5 font-sans text-sm text-gray-400">{doc.author}</p>}

                {/* Meta */}
                <dl className="mt-5 space-y-3 rounded-xl border border-gray-100 bg-gray-50 p-4">
                  {[
                    {Icon:Calendar, label:"Mwaka", val:doc.year?.toString()},
                    {Icon:Languages, label:"Lugha", val:doc.language},
                    {Icon:FileText, label:"Kurasa", val:doc.pages?.toString()},
                    {Icon:User, label:"Kundi", val:doc.category},
                  ].filter(r=>r.val).map(r=>(
                    <div key={r.label} className="flex items-center justify-between">
                      <dt className="flex items-center gap-2 font-sans text-xs text-gray-400"><r.Icon size={13}/> {r.label}</dt>
                      <dd className="font-sans text-xs font-semibold text-navy-900">{r.val}</dd>
                    </div>
                  ))}
                </dl>

                {/* Actions */}
                <div className="mt-5 flex flex-col gap-2.5">
                  <button onClick={handleDownload} disabled={downloading}
                    className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 to-blue-600 py-3.5 font-sans text-sm font-bold text-white shadow-[0_4px_16px_rgba(37,99,235,0.3)] transition-all hover:shadow-[0_4px_24px_rgba(37,99,235,0.5)] disabled:opacity-60">
                    {downloading?<Loader2 size={16} className="animate-spin"/>:<Download size={16}/>}
                    {!user?"Ingia Kupakua":doc.filePath?"Pakua PDF":"Faili Halijapakiwa"}
                  </button>
                  <div className="flex gap-2.5">
                    <button onClick={toggleFav} disabled={favBusy}
                      className={`flex flex-1 items-center justify-center gap-2 rounded-xl border py-2.5 font-sans text-sm font-semibold transition-all ${isFav?"border-gold-300 bg-gold-50 text-gold-600":"border-gray-200 text-gray-500 hover:border-gold-300 hover:text-gold-600"}`}>
                      {isFav?<BookmarkCheck size={15}/>:<Bookmark size={15}/>}
                      {isFav?"Imehifadhiwa":"Hifadhi"}
                    </button>
                    <button onClick={handleShare}
                      className={`flex flex-1 items-center justify-center gap-2 rounded-xl border py-2.5 font-sans text-sm font-semibold transition-all ${shared?"border-blue-300 bg-blue-50 text-blue-600":"border-gray-200 text-gray-500 hover:border-blue-300 hover:text-blue-600"}`}>
                      <Share2 size={15}/> {shared?"Imenakiliwa!":"Shiriki"}
                    </button>
                  </div>
                </div>

                {/* Download count */}
                <div className="mt-4 flex items-center justify-between rounded-xl border border-gold-100 bg-gold-50 px-4 py-3">
                  <span className="font-sans text-xs text-gold-600">Jumla ya upakuaji</span>
                  <span className="font-serif text-lg font-bold text-gold-600">{doc.downloadCount.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-14">
            <h2 className="mb-6 font-serif text-xl font-bold text-navy-900">Nyaraka Zinazohusiana</h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map(d => <DocumentCard key={d.id} doc={d}/>)}
            </div>
          </div>
        )}
      </div>
      <SiteFooter/>
    </div>
  );
}
