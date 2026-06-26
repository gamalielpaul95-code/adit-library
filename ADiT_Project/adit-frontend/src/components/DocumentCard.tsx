import Link from "next/link";
import { Download, FileText, Eye, BookOpen } from "lucide-react";
import type { ApiDocument } from "@/lib/api";
import { fileUrl } from "@/lib/api";

const COVERS = [
  "from-[#0D2045] via-[#163672] to-[#1A4FC4]",
  "from-[#0D2045] via-[#1A3A6B] to-[#D4AF37]",
  "from-[#071528] via-[#102856] to-[#2563EB]",
  "from-[#0D2045] via-[#1E3A5F] to-[#3B82F6]",
  "from-[#040D1A] via-[#163672] to-[#D4AF37]",
  "from-[#071528] via-[#0D2045] to-[#1A4FC4]",
];

export function coverTone(seed: number) {
  return COVERS[seed % COVERS.length];
}

export default function DocumentCard({ doc }: { doc: ApiDocument }) {
  const cover = fileUrl(doc.coverPath);

  return (
    <Link href={`/library/${doc.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-navy-800/60 bg-white card-hover shadow-[0_2px_16px_rgba(4,13,26,0.08)]">

      {/* Cover */}
      <div className={`relative h-44 overflow-hidden bg-gradient-to-br ${coverTone(doc.id)}`}>
        {cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover} alt="" className="absolute inset-0 h-full w-full object-cover" />
        )}
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Top badges */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
          <span className="rounded-full bg-black/40 backdrop-blur-sm border border-white/15 px-2.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-wider text-white/90">
            {doc.language === "Kiswahili" ? "Kiswahili" : "English"}
          </span>
          {doc.filePath && (
            <span className="rounded-full bg-gold-500/90 backdrop-blur-sm px-2.5 py-1 font-sans text-[10px] font-bold uppercase tracking-wider text-navy-950">
              PDF ✓
            </span>
          )}
        </div>

        {/* Bottom catalog no */}
        <div className="absolute bottom-3 left-3">
          <span className="font-mono text-[10px] tracking-widest text-gold-300/80">{doc.catalogNo}</span>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-navy-950/50">
          <span className="flex items-center gap-2 rounded-full bg-gold-400 px-4 py-2 font-sans text-xs font-bold text-navy-950">
            <Eye size={13} /> Angalia
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-blue-500">
          {doc.category ?? "Nyaraka"}
        </span>
        <h3 className="font-serif text-[15px] font-semibold leading-snug text-navy-900 group-hover:text-blue-600 transition-colors line-clamp-2">
          {doc.title}
        </h3>
        <p className="font-sans text-xs text-gray-400 line-clamp-1">
          {doc.author ?? "Mwandishi Hajulikani"} {doc.year ? `· ${doc.year}` : ""}
        </p>

        {/* Footer */}
        <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-3">
          <span className="flex items-center gap-1.5 font-sans text-[11px] text-gray-400">
            <BookOpen size={12} className="text-blue-400" /> {doc.pages} kurasa
          </span>
          <span className="flex items-center gap-1.5 font-sans text-[11px] font-semibold text-navy-800">
            <Download size={12} className="text-gold-500" /> {doc.downloadCount.toLocaleString()}
          </span>
        </div>
      </div>
    </Link>
  );
}
