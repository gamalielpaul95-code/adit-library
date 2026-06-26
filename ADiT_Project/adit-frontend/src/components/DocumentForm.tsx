"use client";
import { useEffect, useState } from "react";
import { X, Loader2, Upload, FileCheck2, Image as ImageIcon } from "lucide-react";
import { documentsApi, ApiDocument, ApiCategory, ApiError, fileUrl } from "@/lib/api";

export default function DocumentForm({ document, categories, onClose, onSaved }: {
  document: ApiDocument|null; categories: ApiCategory[]; onClose: ()=>void; onSaved: ()=>void;
}) {
  const [title,setTitle]=useState(document?.title??"");
  const [author,setAuthor]=useState(document?.author??"");
  const [language,setLanguage]=useState(document?.language??"Kiswahili");
  const [publisher,setPublisher]=useState(document?.publisher??"");
  const [year,setYear]=useState(document?.year?.toString()??"");
  const [categoryId,setCategoryId]=useState(document?.categoryId?.toString()??"");
  const [pages,setPages]=useState(document?.pages?.toString()??"");
  const [description,setDescription]=useState(document?.description??"");
  const [tags,setTags]=useState(document?.tags??"");
  const [submitting,setSubmitting]=useState(false);
  const [error,setError]=useState<string|null>(null);
  const [savedDoc,setSavedDoc]=useState<ApiDocument|null>(document);
  const [uploadingPdf,setUploadingPdf]=useState(false);
  const [uploadingCover,setUploadingCover]=useState(false);
  const [uploadError,setUploadError]=useState<string|null>(null);

  useEffect(()=>{ const fn=(e:KeyboardEvent)=>e.key==="Escape"&&onClose(); window.addEventListener("keydown",fn); return()=>window.removeEventListener("keydown",fn); },[onClose]);

  const handleSubmit=async(e:React.FormEvent)=>{
    e.preventDefault(); setSubmitting(true); setError(null);
    const payload={title,author:author||undefined,language,publisher:publisher||undefined,year:year?Number(year):undefined,categoryId:categoryId?Number(categoryId):undefined,pages:pages?Number(pages):undefined,description:description||undefined,tags:tags||undefined};
    try{
      const result=savedDoc?await documentsApi.update(savedDoc.id,payload):await documentsApi.create(payload);
      setSavedDoc(result); onSaved();
    }catch(err){setError(err instanceof ApiError?err.message:"Imeshindikana kuhifadhi.");}
    finally{setSubmitting(false);}
  };

  const handlePdfUpload=async(e:React.ChangeEvent<HTMLInputElement>)=>{
    const file=e.target.files?.[0]; if(!file||!savedDoc)return;
    setUploadingPdf(true); setUploadError(null);
    try{const u=await documentsApi.uploadFile(savedDoc.id,file); setSavedDoc(u); onSaved();}
    catch(err){setUploadError(err instanceof ApiError?err.message:"Imeshindikana kupakia PDF.");}
    finally{setUploadingPdf(false); e.target.value="";}
  };

  const handleCoverUpload=async(e:React.ChangeEvent<HTMLInputElement>)=>{
    const file=e.target.files?.[0]; if(!file||!savedDoc)return;
    setUploadingCover(true); setUploadError(null);
    try{const u=await documentsApi.uploadCover(savedDoc.id,file); setSavedDoc(u); onSaved();}
    catch(err){setUploadError(err instanceof ApiError?err.message:"Imeshindikana kupakia picha.");}
    finally{setUploadingCover(false); e.target.value="";}
  };

  const inp="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 font-sans text-sm text-navy-900 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all";

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/70 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-navy-800/20 bg-white shadow-[0_24px_80px_rgba(4,13,26,0.4)]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <div>
            <h2 className="font-serif text-lg font-bold text-navy-900">
              {document?"Hariri Hati":"Ongeza Hati Mpya"}
            </h2>
            {savedDoc&&<p className="font-mono text-[10px] text-gold-500">{savedDoc.catalogNo}</p>}
          </div>
          <button onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-gray-400 hover:border-gray-300 hover:text-gray-600">
            <X size={15}/>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 px-6 py-5">
          {error&&<div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 font-sans text-xs text-red-600">{error}</div>}

          <Field label="Kichwa cha Habari *">
            <input required value={title} onChange={e=>setTitle(e.target.value)} className={inp} placeholder="Jina la hati..."/>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Mwandishi"><input value={author} onChange={e=>setAuthor(e.target.value)} className={inp} placeholder="Jina la mwandishi"/></Field>
            <Field label="Mchapishaji"><input value={publisher} onChange={e=>setPublisher(e.target.value)} className={inp} placeholder="Mchapishaji"/></Field>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Field label="Lugha">
              <select value={language} onChange={e=>setLanguage(e.target.value)} className={inp}>
                <option>Kiswahili</option><option>English</option>
              </select>
            </Field>
            <Field label="Mwaka"><input type="number" value={year} onChange={e=>setYear(e.target.value)} className={inp} placeholder="2025"/></Field>
            <Field label="Kurasa"><input type="number" value={pages} onChange={e=>setPages(e.target.value)} className={inp} placeholder="0"/></Field>
          </div>
          <Field label="Kundi">
            <select value={categoryId} onChange={e=>setCategoryId(e.target.value)} className={inp}>
              <option value="">— Chagua Kundi —</option>
              {categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </Field>
          <Field label="Maelezo">
            <textarea value={description} onChange={e=>setDescription(e.target.value)} rows={3} className={`${inp} resize-none`} placeholder="Maelezo mafupi ya hati..."/>
          </Field>
          <Field label="Tags (koma kati ya kila neno)">
            <input value={tags} onChange={e=>setTags(e.target.value)} className={inp} placeholder="afya, vijana, sabato"/>
          </Field>

          <div className="flex gap-3">
            <button type="button" onClick={onClose}
              className="flex-1 rounded-xl border border-gray-200 py-2.5 font-sans text-sm font-semibold text-gray-500 hover:border-gray-300 hover:text-gray-700">
              {savedDoc?"Funga":"Ghairi"}
            </button>
            <button type="submit" disabled={submitting}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 to-blue-600 py-2.5 font-sans text-sm font-bold text-white shadow-[0_4px_12px_rgba(37,99,235,0.3)] disabled:opacity-60">
              {submitting&&<Loader2 size={14} className="animate-spin"/>}
              {savedDoc?"Hifadhi Mabadiliko":"Endelea: Ongeza →"}
            </button>
          </div>
        </form>

        {/* File uploads */}
        <div className="border-t border-gray-100 px-6 py-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-gray-400">Faili za Hati</h3>
            {!savedDoc&&<span className="rounded-full bg-gold-100 px-2.5 py-1 font-sans text-[10px] font-bold text-gold-600">Hifadhi taarifa kwanza</span>}
          </div>
          {uploadError&&<div className="mb-3 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 font-sans text-xs text-red-600">{uploadError}</div>}
          <div className="grid grid-cols-2 gap-3">
            {/* PDF */}
            <label className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed px-3 py-5 text-center transition-all ${savedDoc?"border-gray-200 hover:border-blue-300 hover:bg-blue-50/50":"cursor-not-allowed border-gray-100 opacity-40"}`}>
              {uploadingPdf?<Loader2 size={20} className="animate-spin text-blue-500"/>:savedDoc?.filePath?<FileCheck2 size={20} className="text-green-500"/>:<Upload size={20} className="text-gray-400"/>}
              <span className="font-sans text-[11px] font-semibold text-navy-900">{savedDoc?.filePath?"PDF ✓ Badilisha":"Pakia PDF"}</span>
              <span className="font-mono text-[10px] text-gray-400">PDF · hadi 50MB</span>
              <input type="file" accept="application/pdf" className="hidden" disabled={!savedDoc||uploadingPdf} onChange={handlePdfUpload}/>
            </label>
            {/* Cover */}
            <label className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed px-3 py-5 text-center transition-all ${savedDoc?"border-gray-200 hover:border-gold-300 hover:bg-gold-50/50":"cursor-not-allowed border-gray-100 opacity-40"}`}>
              {uploadingCover?<Loader2 size={20} className="animate-spin text-gold-500"/>:savedDoc?.coverPath?<FileCheck2 size={20} className="text-green-500"/>:<ImageIcon size={20} className="text-gray-400"/>}
              <span className="font-sans text-[11px] font-semibold text-navy-900">{savedDoc?.coverPath?"Jalada ✓ Badilisha":"Pakia Jalada"}</span>
              <span className="font-mono text-[10px] text-gray-400">JPG/PNG · hadi 5MB</span>
              <input type="file" accept="image/*" className="hidden" disabled={!savedDoc||uploadingCover} onChange={handleCoverUpload}/>
            </label>
          </div>
          {savedDoc?.filePath&&(
            <a href={fileUrl(savedDoc.filePath)??"#"} target="_blank" rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-blue-600 hover:text-blue-700">
              Angalia PDF iliyopakiwa →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({label,children}:{label:string;children:React.ReactNode}){
  return <label className="flex flex-col gap-1.5"><span className="font-sans text-xs font-semibold text-gray-500">{label}</span>{children}</label>;
}
