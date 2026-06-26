import Link from "next/link";
import { BookMarked, Mail, Globe2, Heart } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 border-t border-white/8">
      <div className="absolute inset-0 stripe-bg pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-5 py-14 md:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-3">
              <img src="/images/adit-logo.png" alt="ADiT" width={42} height={42} className="object-contain drop-shadow-[0_0_10px_rgba(212,175,55,0.4)]" />
              <span className="font-serif text-xl font-bold text-white">ADiT</span>
            </Link>
            <p className="mt-4 max-w-sm font-sans text-sm leading-relaxed text-white/50">
              Adventist Digital Library Tanzania — maktaba ya kidigitali ya Kanisa la
              Waadventista Wasabato Tanzania. Iliyoundwa kwa imani, teknolojia na huduma.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <span className="flex items-center gap-1.5 rounded-full border border-gold-400/30 bg-gold-400/8 px-3 py-1.5 font-sans text-[11px] font-medium text-gold-400">
                <Globe2 size={11} /> Tanzania & Dunia
              </span>
              <span className="flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-400/8 px-3 py-1.5 font-sans text-[11px] font-medium text-blue-400">
                <Heart size={11} /> SDA Church
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-400">
              Maktaba
            </h3>
            <ul className="mt-4 space-y-2.5">
              {[["Tafuta Nyaraka","/library"],["Makundi Yote","/categories"],["Jisajili","/register"],["Ingia","/login"]].map(([l,h])=>(
                <li key={h}><Link href={h} className="font-sans text-sm text-white/50 transition-colors hover:text-gold-400">{l}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-400">
              Kanisa
            </h3>
            <ul className="mt-4 space-y-2.5">
              {[["Kuhusu ADiT","/about"],["Idara ya Vijana (AY)","#"],["Pathfinder & Adventurer","#"],["Wasiliana Nasi","#"]].map(([l,h])=>(
                <li key={l}><Link href={h} className="font-sans text-sm text-white/50 transition-colors hover:text-gold-400">{l}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-6 md:flex-row">
          <span className="font-sans text-xs text-white/30">
            &copy; {new Date().getFullYear()} SDA Church Tanzania. Haki zote zimehifadhiwa.
          </span>
          <span className="font-sans text-xs text-white/30">
            ADiT v1.0 &mdash; Built with <span className="text-gold-400">✦</span> by VisionRaj
          </span>
        </div>
      </div>
    </footer>
  );
}
