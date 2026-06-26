"use client";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  LayoutGrid, Library, Plus, Pencil, Trash2, Loader2, Users, FileText,
  Download, TrendingUp, ArrowLeft, Search, Bell, Shield, UserX, ChevronDown,
} from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import DocumentForm from "@/components/DocumentForm";
import { useAuth } from "@/lib/auth-context";
import {
  documentsApi, categoriesApi, reportsApi, notificationsApi, adminUsersApi,
  ApiDocument, ApiCategory, AdminUser, ApiError,
} from "@/lib/api";

type Tab = "overview" | "documents" | "users" | "notifications";

export default function AdminPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("overview");

  useEffect(() => {
    if (authLoading) return;
    if (!user || !["admin", "librarian"].includes(user.role)) router.push("/dashboard");
    if (user?.role === "librarian") setTab("documents");
  }, [authLoading, user, router]);

  if (authLoading || !user || !["admin", "librarian"].includes(user.role))
    return <div className="flex min-h-screen items-center justify-center bg-gray-50"><Loader2 className="animate-spin text-blue-500" size={28} /></div>;

  const tabs: { id: Tab; label: string; icon: React.ComponentType<{ size?: number }>; adminOnly?: boolean }[] = [
    { id: "overview", label: "Muhtasari", icon: LayoutGrid, adminOnly: true },
    { id: "documents", label: "Nyaraka", icon: Library },
    { id: "users", label: "Watumiaji", icon: Users, adminOnly: true },
    { id: "notifications", label: "Matangazo", icon: Bell, adminOnly: true },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-40 border-b border-white/8 bg-navy-950">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/6 px-3 py-1.5 font-sans text-sm text-white/60 hover:text-white">
              <ArrowLeft size={14} /> Tovuti
            </Link>
            <span className="h-5 w-px bg-white/10" />
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-gold-400">
              ADiT · {user.role === "admin" ? "Admin Panel" : "Librarian Panel"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-gold-400 to-gold-500 font-serif text-sm font-bold text-navy-950">
              {user.name.charAt(0).toUpperCase()}
            </span>
            <span className="hidden font-sans text-sm text-white/60 md:block">{user.name}</span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 md:px-8">
        <div className="mb-8 flex flex-wrap gap-1 rounded-2xl border border-navy-800/10 bg-white p-1.5 shadow-sm sm:inline-flex">
          {tabs
            .filter(t => !t.adminOnly || user.role === "admin")
            .map(t => (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 rounded-xl px-5 py-2.5 font-sans text-sm font-semibold transition-all ${tab === t.id ? "bg-gradient-to-r from-navy-900 to-blue-600 text-white shadow-[0_4px_12px_rgba(37,99,235,0.3)]" : "text-gray-400 hover:text-navy-900"}`}>
                <t.icon size={15} /> {t.label}
              </button>
            ))}
        </div>

        {tab === "overview" && user.role === "admin" && <OverviewTab />}
        {tab === "documents" && <DocumentsTab />}
        {tab === "users" && user.role === "admin" && <UsersTab currentUserId={user.id} />}
        {tab === "notifications" && user.role === "admin" && <NotificationsTab />}
      </div>
      <SiteFooter />
    </div>
  );
}

// ─────────────────────────── Overview ───────────────────────────
function OverviewTab() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    reportsApi.overview().then(setData).catch(e => setError(e instanceof ApiError ? e.message : "Imeshindikana.")).finally(() => setLoading(false));
  }, []);
  if (loading) return <Loader2 className="animate-spin text-blue-500" size={24} />;
  if (error) return <p className="font-sans text-sm text-red-500">{error}</p>;
  if (!data) return null;
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { l: "Watumiaji Wote", v: data.totalUsers, icon: Users, g: "from-navy-900 to-blue-600" },
          { l: "Nyaraka Zote", v: data.totalDocuments, icon: FileText, g: "from-gold-500 to-gold-400" },
          { l: "Upakuaji Wote", v: data.totalDownloads, icon: Download, g: "from-blue-600 to-blue-400" },
        ].map(s => (
          <div key={s.l} className="rounded-2xl border border-navy-800/10 bg-white p-6 shadow-sm">
            <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${s.g}`}>
              <s.icon size={20} strokeWidth={1.75} className="text-white" />
            </div>
            <p className="mt-5 font-serif text-4xl font-bold text-navy-900">{s.v}</p>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-gray-400">{s.l}</p>
          </div>
        ))}
      </div>
      <div>
        <h2 className="mb-4 flex items-center gap-2 font-serif text-lg font-bold text-navy-900">
          <TrendingUp size={18} className="text-gold-500" /> Nyaraka Zilizopakuliwa Zaidi
        </h2>
        <div className="overflow-hidden rounded-2xl border border-navy-800/10 bg-white shadow-sm">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                {["#", "Catalog No", "Kichwa", "Upakuaji"].map(h => (
                  <th key={h} className="px-5 py-3 font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-gray-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.mostDownloaded.map((d: any, i: number) => (
                <tr key={d.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                  <td className="px-5 py-3.5 font-mono text-xs font-bold text-gray-300">#{i + 1}</td>
                  <td className="px-5 py-3.5 font-mono text-xs font-bold text-gold-500">{d.catalogNo}</td>
                  <td className="px-5 py-3.5 font-sans text-sm font-semibold text-navy-900">{d.title}</td>
                  <td className="px-5 py-3.5">
                    <span className="rounded-full bg-blue-50 px-3 py-1 font-mono text-xs font-bold text-blue-600">{d.downloadCount}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {data.downloadsPerDay.length > 0 && (
        <div>
          <h2 className="mb-4 font-serif text-lg font-bold text-navy-900">Upakuaji wa Siku 14 Zilizopita</h2>
          <div className="rounded-2xl border border-navy-800/10 bg-white p-6 shadow-sm">
            <div className="flex h-36 items-end gap-1.5">
              {data.downloadsPerDay.map((d: any) => {
                const max = Math.max(...data.downloadsPerDay.map((x: any) => x.count), 1);
                return (
                  <div key={d.day} className="group flex flex-1 flex-col items-center gap-1" title={`${d.day}: ${d.count}`}>
                    <span className="hidden font-mono text-[9px] text-gray-400 group-hover:block">{d.count}</span>
                    <div className="w-full rounded-t-lg bg-gradient-to-t from-blue-600 to-blue-400"
                      style={{ height: `${Math.max(8, (d.count / max) * 100)}%` }} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────── Documents CRUD ───────────────────────────
function DocumentsTab() {
  const [items, setItems] = useState<ApiDocument[]>([]);
  const [categories, setCategories] = useState<ApiCategory[]>([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<ApiDocument | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const load = useCallback(() => {
    setLoading(true);
    Promise.all([documentsApi.search({ q: query || undefined, limit: 50 }), categoriesApi.list()])
      .then(([docs, cats]) => { setItems(docs.items); setCategories(cats); })
      .finally(() => setLoading(false));
  }, [query]);

  useEffect(() => { const t = setTimeout(load, 300); return () => clearTimeout(t); }, [load]);

  const handleDelete = async (id: number) => {
    if (!confirm("Una uhakika unataka kufuta hati hii?")) return;
    setDeletingId(id);
    try { await documentsApi.remove(id); load(); } finally { setDeletingId(null); }
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 shadow-sm sm:max-w-xs">
          <Search size={15} className="text-gray-400" />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Tafuta nyaraka..."
            className="w-full bg-transparent font-sans text-sm text-navy-900 placeholder:text-gray-300 focus:outline-none" />
        </div>
        <button onClick={() => { setEditing(null); setFormOpen(true); }}
          className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 to-blue-600 px-5 py-2.5 font-sans text-sm font-bold text-white shadow-[0_4px_12px_rgba(37,99,235,0.3)]">
          <Plus size={16} /> Ongeza Hati
        </button>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-navy-800/10 bg-white shadow-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              {["Catalog No", "Kichwa", "Kundi", "Lugha", "Upakuaji", "Hatua"].map(h => (
                <th key={h} className="px-5 py-3 font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-gray-400">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading && <tr><td colSpan={6} className="py-10 text-center"><Loader2 className="mx-auto animate-spin text-blue-500" size={20} /></td></tr>}
            {!loading && items.length === 0 && <tr><td colSpan={6} className="py-10 text-center font-sans text-sm text-gray-400">Hakuna nyaraka.</td></tr>}
            {items.map(doc => (
              <tr key={doc.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/60">
                <td className="px-5 py-3.5">
                  <span className="font-mono text-[11px] font-bold text-gold-500">{doc.catalogNo}</span>
                  {doc.filePath && <span className="ml-1.5 rounded-full bg-green-100 px-1.5 py-0.5 font-mono text-[9px] font-bold text-green-600">PDF</span>}
                </td>
                <td className="max-w-[180px] px-5 py-3.5 font-sans text-sm font-semibold text-navy-900 truncate">{doc.title}</td>
                <td className="px-5 py-3.5 font-sans text-sm text-gray-400">{doc.category ?? "—"}</td>
                <td className="px-5 py-3.5">
                  <span className={`rounded-full px-2.5 py-1 font-sans text-[11px] font-semibold ${doc.language === "Kiswahili" ? "bg-blue-50 text-blue-600" : "bg-gold-50 text-gold-600"}`}>
                    {doc.language}
                  </span>
                </td>
                <td className="px-5 py-3.5 font-mono text-sm font-bold text-navy-900">{doc.downloadCount}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <button onClick={() => { setEditing(doc); setFormOpen(true); }}
                      className="flex h-8 w-8 items-center justify-center rounded-xl border border-gray-200 text-gray-400 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600">
                      <Pencil size={13} />
                    </button>
                    <button onClick={() => handleDelete(doc.id)} disabled={deletingId === doc.id}
                      className="flex h-8 w-8 items-center justify-center rounded-xl border border-red-100 text-red-400 hover:border-red-300 hover:bg-red-50 disabled:opacity-50">
                      {deletingId === doc.id ? <Loader2 size={13} className="animate-spin" /> : <Trash2 size={13} />}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {formOpen && (
        <DocumentForm document={editing} categories={categories}
          onClose={() => { setFormOpen(false); load(); }} onSaved={() => load()} />
      )}
    </div>
  );
}

// ─────────────────────────── Users Management ───────────────────────────
const ROLES = [
  { id: 1, name: "admin", label: "Admin", color: "bg-red-100 text-red-600" },
  { id: 2, name: "registered_user", label: "Mtumiaji", color: "bg-blue-100 text-blue-600" },
  { id: 3, name: "librarian", label: "Librarian", color: "bg-gold-100 text-gold-600" },
];

function UsersTab({ currentUserId }: { currentUserId: number }) {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [changingRoleId, setChangingRoleId] = useState<number | null>(null);

  const load = useCallback(() => {
    setLoading(true);
    adminUsersApi.list().then(setUsers).finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleRoleChange = async (userId: number, roleId: number) => {
    setChangingRoleId(userId);
    try { await adminUsersApi.setRole(userId, roleId); load(); } catch { } finally { setChangingRoleId(null); }
  };

  const handleDelete = async (userId: number) => {
    if (!confirm("Una uhakika unataka kufuta mtumiaji huyu?")) return;
    setDeletingId(userId);
    try { await adminUsersApi.delete(userId); load(); } finally { setDeletingId(null); }
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="font-serif text-xl font-bold text-navy-900">Watumiaji Wote</h2>
          <p className="font-sans text-sm text-gray-400">Simamia watumiaji na mabadiliko ya majukumu</p>
        </div>
        <span className="rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 font-mono text-sm font-bold text-blue-600">
          {users.length} watumiaji
        </span>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-navy-800/10 bg-white shadow-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              {["Mtumiaji", "Email", "Jukumu", "Tarehe ya Kujisajili", "Hatua"].map(h => (
                <th key={h} className="px-5 py-3 font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-gray-400">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading && <tr><td colSpan={5} className="py-10 text-center"><Loader2 className="mx-auto animate-spin text-blue-500" size={20} /></td></tr>}
            {users.map(u => (
              <tr key={u.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/60">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-navy-800 to-blue-600 font-serif text-sm font-bold text-white">
                      {u.name.charAt(0).toUpperCase()}
                    </span>
                    <div>
                      <p className="font-sans text-sm font-semibold text-navy-900">{u.name}</p>
                      {u.id === currentUserId && <p className="font-mono text-[10px] text-gold-500">Wewe</p>}
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5 font-sans text-sm text-gray-400">{u.email}</td>
                <td className="px-5 py-3.5">
                  {u.id === currentUserId ? (
                    <span className={`rounded-full px-3 py-1 font-sans text-[11px] font-bold ${ROLES.find(r => r.name === u.role)?.color ?? "bg-gray-100 text-gray-600"}`}>
                      {ROLES.find(r => r.name === u.role)?.label ?? u.role}
                    </span>
                  ) : (
                    <div className="relative">
                      <select
                        defaultValue={ROLES.find(r => r.name === u.role)?.id ?? 2}
                        onChange={e => handleRoleChange(u.id, Number(e.target.value))}
                        disabled={changingRoleId === u.id}
                        className="appearance-none rounded-xl border border-gray-200 bg-gray-50 px-3 py-1.5 pr-7 font-sans text-[12px] font-semibold text-navy-900 focus:outline-none focus:border-blue-400">
                        {ROLES.map(r => <option key={r.id} value={r.id}>{r.label}</option>)}
                      </select>
                      {changingRoleId === u.id
                        ? <Loader2 size={12} className="absolute right-2 top-2 animate-spin text-blue-500" />
                        : <ChevronDown size={12} className="absolute right-2 top-2 text-gray-400" />}
                    </div>
                  )}
                </td>
                <td className="px-5 py-3.5 font-mono text-xs text-gray-400">
                  {new Date(u.createdAt).toLocaleDateString("sw-TZ")}
                </td>
                <td className="px-5 py-3.5">
                  {u.id !== currentUserId && (
                    <button onClick={() => handleDelete(u.id)} disabled={deletingId === u.id}
                      className="flex h-8 w-8 items-center justify-center rounded-xl border border-red-100 text-red-400 hover:border-red-300 hover:bg-red-50 disabled:opacity-50">
                      {deletingId === u.id ? <Loader2 size={13} className="animate-spin" /> : <UserX size={13} />}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─────────────────────────── Notifications ───────────────────────────
function NotificationsTab() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [posting, setPosting] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const load = useCallback(() => {
    setLoading(true);
    notificationsApi.list().then(setItems).finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  const handlePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !message) return;
    setPosting(true);
    try { await notificationsApi.create({ title, message }); setTitle(""); setMessage(""); load(); }
    finally { setPosting(false); }
  };

  const handleDelete = async (id: number) => {
    setDeletingId(id);
    try { await notificationsApi.delete(id); load(); } finally { setDeletingId(null); }
  };

  const inp = "w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 font-sans text-sm text-navy-900 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all";

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[380px_1fr]">
      {/* Compose */}
      <div>
        <div className="rounded-2xl border border-navy-800/10 bg-white p-6 shadow-sm">
          <h2 className="mb-5 flex items-center gap-2 font-serif text-lg font-bold text-navy-900">
            <Bell size={18} className="text-gold-500" /> Tuma Tangazo
          </h2>
          <form onSubmit={handlePost} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-sans text-xs font-semibold text-gray-500">Kichwa *</span>
              <input required value={title} onChange={e => setTitle(e.target.value)} className={inp} placeholder="Mada ya tangazo..." />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-sans text-xs font-semibold text-gray-500">Ujumbe *</span>
              <textarea required value={message} onChange={e => setMessage(e.target.value)} rows={4}
                className={`${inp} resize-none`} placeholder="Andika ujumbe wa tangazo hapa..." />
            </label>
            <button type="submit" disabled={posting || !title || !message}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 to-blue-600 py-3 font-sans text-sm font-bold text-white shadow-[0_4px_12px_rgba(37,99,235,0.3)] disabled:opacity-60">
              {posting && <Loader2 size={14} className="animate-spin" />}
              <Bell size={14} /> Tuma Tangazo
            </button>
          </form>
        </div>
      </div>

      {/* List */}
      <div>
        <h2 className="mb-5 font-serif text-lg font-bold text-navy-900">
          Matangazo Yaliyotumwa ({items.length})
        </h2>
        {loading ? <Loader2 className="animate-spin text-blue-500" size={20} /> :
          items.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-200 bg-white py-12 text-center">
              <Bell size={24} className="mx-auto mb-2 text-gray-300" />
              <p className="font-sans text-sm text-gray-400">Hakuna matangazo bado.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {items.map(n => (
                <div key={n.id} className="flex items-start gap-4 rounded-2xl border border-navy-800/10 bg-white p-5 shadow-sm">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-gold-400 to-gold-500">
                    <Bell size={16} className="text-navy-950" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-sans text-sm font-bold text-navy-900">{n.title}</p>
                    <p className="mt-1 font-sans text-sm text-gray-400">{n.message}</p>
                    <p className="mt-2 font-mono text-[10px] text-gray-300">
                      {new Date(n.created_at).toLocaleString("sw-TZ")}
                    </p>
                  </div>
                  <button onClick={() => handleDelete(n.id)} disabled={deletingId === n.id}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-red-100 text-red-400 hover:border-red-300 hover:bg-red-50 disabled:opacity-50">
                    {deletingId === n.id ? <Loader2 size={13} className="animate-spin" /> : <Trash2 size={13} />}
                  </button>
                </div>
              ))}
            </div>
          )}
      </div>
    </div>
  );
}
