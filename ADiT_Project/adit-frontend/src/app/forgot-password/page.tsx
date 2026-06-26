"use client";
import { useState } from "react";
import Link from "next/link";
import { Mail, Loader2, CheckCircle, ArrowLeft } from "lucide-react";
import AuthShell from "@/components/AuthShell";
import { passwordResetApi, ApiError } from "@/lib/api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ message: string; token?: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setError(null);
    try {
      const r = await passwordResetApi.request(email);
      setResult(r);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Imeshindikana kutuma.");
    } finally { setBusy(false); }
  };

  return (
    <AuthShell title="Sahau Nenosiri?" subtitle="Tutakutumia maelekezo ya kubadilisha nenosiri lako."
      footer={<Link href="/login" className="flex items-center justify-center gap-1.5 font-semibold text-blue-600 hover:text-blue-700"><ArrowLeft size={13}/> Rudi kwenye Kuingia</Link>}>
      {result ? (
        <div className="rounded-2xl border border-green-200 bg-green-50 p-6 text-center">
          <CheckCircle size={36} className="mx-auto mb-3 text-green-500" />
          <p className="font-sans text-sm font-semibold text-green-800">{result.message}</p>
          {result.token && (
            <div className="mt-4">
              <p className="font-mono text-[11px] text-green-600 mb-2">Dev Mode — Token yako:</p>
              <div className="rounded-xl bg-green-100 p-3 font-mono text-xs text-green-700 break-all">{result.token}</div>
              <Link href={`/reset-password?token=${result.token}`}
                className="mt-3 inline-block rounded-xl bg-green-600 px-4 py-2 font-sans text-xs font-bold text-white">
                Badilisha Nenosiri →
              </Link>
            </div>
          )}
        </div>
      ) : (
        <>
          {error && <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-sans text-xs text-red-600">{error}</div>}
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <label className="flex flex-col gap-1.5">
              <span className="font-sans text-xs font-semibold text-gray-600">Anwani ya Email</span>
              <div className="flex items-center gap-2.5 rounded-xl border border-gray-200 bg-white px-3.5 py-3 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
                <Mail size={15} className="text-gray-400"/>
                <input required type="email" value={email} onChange={e => setEmail(e.target.value)}
                  placeholder="jina@mfano.com"
                  className="w-full bg-transparent font-sans text-sm text-navy-900 placeholder:text-gray-300 focus:outline-none"/>
              </div>
            </label>
            <button type="submit" disabled={busy}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 to-blue-600 py-3.5 font-sans text-sm font-bold text-white shadow-[0_4px_16px_rgba(37,99,235,0.3)] disabled:opacity-60">
              {busy && <Loader2 size={15} className="animate-spin"/>}
              Tuma Maelekezo ya Kubadilisha
            </button>
          </form>
        </>
      )}
    </AuthShell>
  );
}
