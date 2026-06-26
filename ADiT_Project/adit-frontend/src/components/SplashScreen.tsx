"use client";
import { useEffect, useState } from "react";

export default function SplashScreen() {
  const [phase, setPhase] = useState<"show" | "fade" | "done">("show");

  useEffect(() => {
    // Show for 2.2 seconds then fade out
    const t1 = setTimeout(() => setPhase("fade"), 2200);
    const t2 = setTimeout(() => setPhase("done"), 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`fixed inset-0 z-[999] flex flex-col items-center justify-center transition-opacity duration-700 ${
        phase === "fade" ? "opacity-0" : "opacity-100"
      }`}
      style={{
        background: "linear-gradient(135deg, #040D1A 0%, #0D2045 50%, #071528 100%)",
      }}
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, transparent, transparent 10px, rgba(255,255,255,0.8) 10px, rgba(255,255,255,0.8) 11px)",
        }}
      />

      {/* Radial glow behind logo */}
      <div
        className="pointer-events-none absolute"
        style={{
          width: 400,
          height: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(212,175,55,0.18) 0%, rgba(37,99,235,0.10) 50%, transparent 75%)",
          filter: "blur(40px)",
        }}
      />

      {/* Logo */}
      <div
        className="relative flex flex-col items-center"
        style={{
          animation: "splashIn 0.7s cubic-bezier(0.34,1.56,0.64,1) both",
        }}
      >
        <img
          src="/images/adit-logo.png"
          alt="ADiT Logo"
          width={220}
          height={220}
          className="drop-shadow-[0_0_40px_rgba(212,175,55,0.5)]"
          style={{ objectFit: "contain" }}
        />
      </div>

      {/* Text below logo */}
      <div
        className="relative mt-6 flex flex-col items-center gap-1"
        style={{
          animation: "splashIn 0.7s 0.2s cubic-bezier(0.34,1.56,0.64,1) both",
        }}
      >
        <span
          className="font-serif text-3xl font-bold tracking-wide"
          style={{
            background: "linear-gradient(135deg, #D4AF37 0%, #F5D96E 50%, #B8860B 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          ADiT
        </span>
        <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-white/50">
          Adventist Digital Library Tanzania
        </span>
      </div>

      {/* Loading bar */}
      <div
        className="relative mt-10 h-0.5 w-32 overflow-hidden rounded-full"
        style={{ background: "rgba(255,255,255,0.1)" }}
      >
        <div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            background: "linear-gradient(90deg, #1A4FC4, #D4AF37)",
            animation: "loadBar 2s ease-in-out forwards",
          }}
        />
      </div>

      {/* Tagline */}
      <p
        className="relative mt-6 font-sans text-xs text-white/30"
        style={{
          animation: "splashIn 0.7s 0.4s cubic-bezier(0.34,1.56,0.64,1) both",
        }}
      >
        Maarifa · Imani · Huduma
      </p>

      <style jsx global>{`
        @keyframes splashIn {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes loadBar {
          0%   { width: 0%; }
          40%  { width: 60%; }
          80%  { width: 85%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
}
