import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Link from "next/link";
import { BookMarked, Shield, Globe2, Users2, Award, Heart } from "lucide-react";

const TEAM = [
  { icon: Shield, title: "Usalama wa Hali ya Juu", desc: "SSL encryption, JWT authentication na Role-Based Access Control." },
  { icon: Globe2, title: "Upatikanaji Kamili", desc: "Fikia nyaraka saa 24, siku 365 kutoka popote duniani." },
  { icon: Users2, title: "Jumuiya ya Kanisa", desc: "Imejengwa kwa ushirikiano wa viongozi, walezi na vijana wa SDA TZ." },
  { icon: Award, title: "Viwango vya Kimataifa", desc: "IEEE 830 / ISO-IEC 29148 — usanifu wa kitaalamu wa mfumo." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <SiteHeader/>
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-800 to-blue-600 stripe-bg">
        <div className="pointer-events-none absolute top-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-gold-400/10 blur-[100px]"/>
        <div className="relative mx-auto max-w-4xl px-5 py-20 text-center md:px-8">
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-400 to-gold-500 shadow-[0_0_32px_rgba(212,175,55,0.5)]">
            <BookMarked size={28} strokeWidth={1.75} className="text-navy-950"/>
          </span>
          <h1 className="mt-6 font-serif text-3xl font-bold text-white md:text-5xl">Kuhusu ADiT</h1>
          <p className="mx-auto mt-4 max-w-2xl font-sans text-base leading-relaxed text-white/60 md:text-lg">
            Adventist Digital Library Tanzania (ADiT) — maktaba ya kidigitali iliyoundwa na
            Kanisa la Waadventista Wasabato Tanzania kwa lengo la kuhifadhi na kusambaza
            maarifa ya imani kwa kila mwamini.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/register" className="rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 px-6 py-3 font-sans text-sm font-bold text-navy-950 shadow-[0_0_24px_rgba(212,175,55,0.4)] hover:shadow-[0_0_32px_rgba(212,175,55,0.6)]">
              Jisajili Bure
            </Link>
            <Link href="/library" className="rounded-xl border border-white/20 bg-white/8 px-6 py-3 font-sans text-sm font-semibold text-white hover:bg-white/12">
              Vinjari Maktaba
            </Link>
          </div>
        </div>
      </div>

      {/* Features */}
      <section className="mx-auto max-w-5xl px-5 py-16 md:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {TEAM.map((f,i)=>(
            <div key={f.title} className="flex gap-4 rounded-2xl border border-navy-800/10 bg-white p-6 shadow-[0_2px_16px_rgba(4,13,26,0.06)] card-hover">
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${i%2===0?"bg-gradient-to-br from-navy-900 to-blue-600 text-white":"bg-gradient-to-br from-gold-500 to-gold-400 text-navy-950"}`}>
                <f.icon size={20} strokeWidth={1.75}/>
              </span>
              <div>
                <h3 className="font-serif text-base font-bold text-navy-900">{f.title}</h3>
                <p className="mt-1.5 font-sans text-sm leading-relaxed text-gray-400">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-5xl px-5 pb-16 md:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-950 to-blue-600 p-10 text-center stripe-bg">
          <Heart size={32} className="mx-auto mb-4 text-gold-400"/>
          <h2 className="font-serif text-2xl font-bold text-white md:text-3xl">Dhamira Yetu</h2>
          <p className="mx-auto mt-4 max-w-xl font-sans text-sm leading-relaxed text-white/65 md:text-base">
            Kujenga daraja kati ya teknolojia na imani — ili kila mwamini wa SDA Tanzania
            aweze kupata maarifa ya kina ya neno la Mungu, popote alipo, wakati wowote,
            bila kikwazo chochote.
          </p>
        </div>
      </section>
      <SiteFooter/>
    </div>
  );
}
