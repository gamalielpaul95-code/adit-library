import Link from "next/link";
import { BookMarked } from "lucide-react";

export default function AuthShell({ title, subtitle, children, footer }: {
  title: string; subtitle: string; children: React.ReactNode; footer: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      {/* Left: form */}
      <div className="flex flex-col justify-center bg-gray-50 px-6 py-12 sm:px-12 lg:px-20">
        <Link href="/" className="mb-10 flex items-center gap-3">
          <img src="/images/adit-logo.png" alt="ADiT" width={40} height={40} className="object-contain" />
          <span className="font-serif text-xl font-bold text-navy-900">ADiT</span>
        </Link>
        <div className="mx-auto w-full max-w-sm">
          <h1 className="font-serif text-2xl font-bold text-navy-900 md:text-3xl">{title}</h1>
          <p className="mt-2 font-sans text-sm text-gray-400">{subtitle}</p>
          <div className="mt-8">{children}</div>
          <div className="mt-7 text-center font-sans text-sm text-gray-400">{footer}</div>
        </div>
      </div>

      {/* Right: visual */}
      <div className="relative hidden overflow-hidden hero-mesh stripe-bg lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div className="pointer-events-none absolute top-0 right-0 h-80 w-80 rounded-full bg-gold-400/10 blur-[80px]" />
        <span className="relative font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
          ADiT · Catalog Record
        </span>
        <div className="relative">
          <div className="mb-8 rounded-2xl border border-white/12 bg-white/8 backdrop-blur-xl p-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold-400">ADiT-0142 · Articles</span>
            <h3 className="mt-3 font-serif text-2xl font-bold text-white">Anga la Utukufu</h3>
            <p className="mt-2 font-sans text-sm leading-relaxed text-white/60">
              Mwongozo wa kuunganisha unajimu na maandiko matakatifu — ukichunguza
              utukufu wa uumbaji kupitia anga la nyota.
            </p>
            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
              <span className="font-mono text-xs text-white/40">29 kurasa · Kiswahili</span>
              <span className="rounded-full bg-gold-400/20 border border-gold-400/30 px-3 py-1 font-mono text-[10px] text-gold-400">2025</span>
            </div>
          </div>
          <blockquote className="font-serif text-xl italic leading-relaxed text-white/80">
            &ldquo;Maarifa yataongezeka.&rdquo;
            <footer className="mt-3 font-mono text-xs not-italic uppercase tracking-[0.16em] text-white/40">
              Danieli 12:4
            </footer>
          </blockquote>
        </div>
        <div className="relative flex items-center gap-3">
          {["5,200+\nNyaraka","10K+\nWatumiaji","1,300+\nUpakuaji"].map(s => (
            <div key={s} className="flex-1 rounded-xl border border-white/10 bg-white/6 p-3 text-center">
              {s.split("\n").map((l,i) => (
                <span key={i} className={`block ${i===0?"font-serif text-lg font-bold text-gold-gradient":"font-mono text-[9px] uppercase tracking-widest text-white/40"}`}>{l}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
