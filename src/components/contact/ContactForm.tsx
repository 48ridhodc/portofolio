"use client";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { useMemo } from "react";
import { contactSchemaFor, type ContactInput } from "@/lib/contact-schema";
import type { Dict } from "@/i18n/dictionaries";
import type { Locale } from "@/types";

type Status = "idle" | "sending" | "success" | "error";
const field = "w-full border-b border-cream/30 bg-transparent py-3 font-display text-lg outline-none transition-colors placeholder:text-cream/30 focus:border-lime";

export function ContactForm({ lang, t }: { lang: Locale; t: Dict["contact"]["form"] }) {
  const schema = useMemo(() => contactSchemaFor(t.errors), [t.errors]);
  const started = useRef(Date.now());
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactInput>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: ContactInput) => {
    setStatus("sending"); setError("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, lang, startedAt: started.current }) });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error ?? t.generic);
      setStatus("success"); reset();
    } catch (e) { setError(e instanceof Error ? e.message : t.generic); setStatus("error"); }
  };

  if (status === "success")
    return (
      <div role="status" className="border border-lime p-10">
        <p className="display text-4xl text-lime">{t.successTitle}</p>
        <p className="mt-4 text-cream/75">{t.successBody}</p>
        <button onClick={() => setStatus("idle")} className="label mt-8 underline underline-offset-4">{t.again}</button>
      </div>
    );

  const Err = ({ id, m }: { id: string; m?: string }) => (m ? <p id={id} role="alert" className="mt-1 text-sm text-coral">{m}</p> : null);

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8">
      <div className="grid gap-8 md:grid-cols-2">
        <div><label htmlFor="name" className="label text-cream/60">{t.name}</label>
          <input id="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby="e-name" {...register("name")} /><Err id="e-name" m={errors.name?.message} /></div>
        <div><label htmlFor="email" className="label text-cream/60">{t.email}</label>
          <input id="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby="e-email" {...register("email")} /><Err id="e-email" m={errors.email?.message} /></div>
      </div>
      <div><label htmlFor="subject" className="label text-cream/60">{t.subject}</label>
        <input id="subject" className={field} aria-invalid={!!errors.subject} aria-describedby="e-subject" {...register("subject")} /><Err id="e-subject" m={errors.subject?.message} /></div>
      <div><label htmlFor="message" className="label text-cream/60">{t.message}</label>
        <textarea id="message" rows={6} className={`${field} resize-y`} aria-invalid={!!errors.message} aria-describedby="e-message" {...register("message")} /><Err id="e-message" m={errors.message?.message} /></div>
      {/* Honeypot */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label>Website<input tabIndex={-1} autoComplete="off" {...register("website")} /></label></div>
      {status === "error" && <p role="alert" className="border border-coral p-4 text-coral">{error}</p>}
      <button type="submit" disabled={status === "sending"} className="group inline-flex items-center gap-3 bg-lime px-8 py-4 font-display font-medium text-ink transition-colors hover:bg-cream disabled:opacity-60">
        {status === "sending" ? <><Loader2 size={18} className="animate-spin" aria-hidden />{t.sending}</> : <>{t.send}<Send size={18} aria-hidden className="transition-transform group-hover:translate-x-1" /></>}
      </button>
    </form>
  );
}
