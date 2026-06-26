"use client";
import { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, Loader2, CheckCircle, Eye, EyeOff } from "lucide-react";
import AuthShell from "@/components/AuthShell";
import { passwordResetApi, ApiError } from "@/lib/api";

function ResetContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token") ?? "";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) { setError("Manenosiri hayalingani."); return; }
    if (password.length < 6) { setError("Nenosiri lazima liwe na herufi 6 au zaidi."); return; }
    setBusy(true); setError(null);
    try {
      await passwordResetApi.reset(token, password);
      setSuccess(true);
      setTimeout(() => router.push("/login"), 2500);
    } catch (err) { setError(err instanceof ApiError ? err.message : "Imeshindikana."); }
    finally { setBusy(false); }
  };

  return (
    <AuthShell title="Badilisha Nenosiri" subtitle="Ingiza nenosiri jipya salama kwa akaunti yako."
      footer={<Link href="/login" className="font-semibold text-blue-600 hover:text-blue-700">Rudi kwenye Kuingia</Link>}>
      {success ? (
        <div className="rounded-2xl border border-green-200 bg-green-50 p-6 text-center">
          <CheckCircle size={36} className="mx-auto mb-3 text-green-500"/>
          <p className="font-sans text-sm font-bold text-green-800">Nenosiri limebadilishwa kikamilifu!</p>
          <p className="mt-1 font-sans text-xs text-green-600">Unakwenda kwenye ukurasa wa kuingia...</p>
        </div>
      ) : (
        <>
          {!token && <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-sans text-xs text-red-600">Token haipo. Omba upya kubadilisha nenosiri.</div>}
          {error && <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-sans text-xs text-red-600">{error}</div>}
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            {[
              { label: "Nenosiri Jipya", val: password, set: setPassword },
              { label: "Thibitisha Nenosiri", val: confirm, set: setConfirm },
            ].map((f, i) => (
              <label key={i} className="flex flex-col gap-1.5">
                <span className="font-sans text-xs font-semibold text-gray-600">{f.label}</span>
                <div className="flex items-center gap-2.5 rounded-xl border border-gray-200 bg-white px-3.5 py-3 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
                  <Lock size={15} className="text-gray-400"/>
                  <input required type={showPw ? "text" : "password"} value={f.val}
                    onChange={e => f.set(e.target.value)} minLength={6}
                    placeholder="••••••••"
                    className="w-full bg-transparent font-sans text-sm text-navy-900 placeholder:text-gray-300 focus:outline-none"/>
                  {i === 0 && <button type="button" onClick={() => setShowPw(v => !v)}>
                    {showPw ? <EyeOff size={15} className="text-gray-400"/> : <Eye size={15} className="text-gray-400"/>}
                  </button>}
                </div>
              </label>
            ))}
            <button type="submit" disabled={busy || !token}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 to-blue-600 py-3.5 font-sans text-sm font-bold text-white shadow-[0_4px_16px_rgba(37,99,235,0.3)] disabled:opacity-60">
              {busy && <Loader2 size={15} className="animate-spin"/>}
              Badilisha Nenosiri
            </button>
          </form>
        </>
      )}
    </AuthShell>
  );
}

export default function ResetPasswordPage() {
  return <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><Loader2 className="animate-spin text-blue-500" size={28}/></div>}><ResetContent/></Suspense>;
}
