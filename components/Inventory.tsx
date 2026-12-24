"use client";

import { useEffect, useMemo, useState } from "react";

type Answers = Record<string, string>;
const sections = [
  { id: "strengths", number: "01", title: "Strengths with evidence", subtitle: "Look for evidence in the work that has already happened.", prompt: "Think of work that went well. What did you do, and what evidence tells you it went well? Look for recurring strengths, not just what you enjoy.", fields: [["moment", "A moment I’m proud of"], ["actions", "What I did that helped"], ["repeat", "What I’d like to do again"]] },
  { id: "workstyle", number: "02", title: "How I work best", subtitle: "Notice the conditions that help your strengths show up.", prompt: "Notice how you get results: reading, listening, talking, drafting, deciding, or testing. Which conditions and working relationships help you contribute?", fields: [["conditions", "Conditions that bring out my best"], ["friction", "Conditions that drain or slow me down"], ["feedback", "Feedback I use best"]] },
  { id: "values", number: "03", title: "Values in action", subtitle: "Values become clearer when choices have a cost.", prompt: "Recall a hard choice about work. What did you accept or refuse, and what does that reveal about your values?", fields: [["choice", "The choice I faced"], ["protected", "What I protected"], ["lines", "A line I want my work to respect"]] },
  { id: "fit", number: "04", title: "Where I belong", subtitle: "Fit is a relationship between you, the work, and the people around it.", prompt: "Picture a place where what you do well and what you value are both useful. What is the work, what is the culture, and what kind of contribution is needed?", fields: [["setting", "The setting where I’m likely to thrive"], ["people", "People or needs I feel drawn to"], ["misfit", "A signal that a setting may not fit"]] },
  { id: "next", number: "05", title: "Contribution & next chapter", subtitle: "Turn reflection into a small experiment, then learn from the result.", prompt: "What contribution can you make next? Consider a small experiment, a review date, and whether a parallel interest or next chapter could widen your options.", fields: [["contribution", "A contribution I want to make"], ["experiment", "A small next experiment"], ["learn", "What I’ll watch for / when I’ll review"]] },
];
const blank = Object.fromEntries(sections.flatMap(s => s.fields.map(([key]) => [key, ""]))) as Answers;

export default function Inventory() {
  const [answers, setAnswers] = useState<Answers>(blank);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try { const saved = localStorage.getItem("ponce-personal-inventory-v1"); if (saved) { const data = JSON.parse(saved); setAnswers({ ...blank, ...data.answers }); setActive(Math.min(data.active ?? 0, sections.length - 1)); } } catch { /* use a fresh inventory */ }
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem("ponce-personal-inventory-v1", JSON.stringify({ answers, active })); }, [answers, active, ready]);
  const completed = useMemo(() => sections.filter(s => s.fields.some(([key]) => answers[key]?.trim())).length, [answers]);
  const summary = sections.map(s => `\n${s.title}\n${s.fields.map(([key, label]) => `${label}: ${answers[key] || "—"}`).join("\n")}`).join("\n");
  function update(key: string, value: string) { setAnswers(prev => ({ ...prev, [key]: value })); }
  function reset() { if (window.confirm("Clear your saved reflections and start fresh?")) { setAnswers(blank); setActive(0); } }
  async function copy() { await navigator.clipboard.writeText(`MY PERSONAL INVENTORY${summary}`); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
  function download() {
    const content = `MY PERSONAL INVENTORY\n${summary.trim()}\n\nCreated with Managing Oneself — https://managing-oneself.hivecodes.app/`;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "my-personal-inventory.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }
  const section = sections[active];
  return <div className="min-h-screen bg-[#f7f7f3] text-slate-900">
    <div className="mx-auto max-w-6xl px-5 pb-20 pt-12 sm:px-8 sm:pt-20">
      <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
        <aside className="lg:sticky lg:top-8 lg:self-start">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-brand-700">A field guide for your next chapter</p>
          <h1 className="mt-5 max-w-md font-serif text-5xl font-semibold leading-[1.06] tracking-tight sm:text-6xl">Make a map of <em className="text-brand-700">yourself.</em></h1>
          <p className="mt-6 max-w-md text-base leading-7 text-slate-600">A personal inventory for noticing where your strengths, working style, values, and the world’s needs meet.</p>
          <div className="mt-9 rounded-2xl border border-[#e4e4dc] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-sm"><span className="font-semibold">Your progress</span><span className="text-slate-500">{completed} of 5 started</span></div>
            <div className="mt-3 flex gap-1.5" aria-label={`${completed} of 5 sections started`}>{sections.map((s, i) => <button key={s.id} onClick={() => setActive(i)} aria-label={`Go to ${s.title}`} className={`h-1.5 flex-1 rounded-full transition-colors ${s.fields.some(([k]) => answers[k]?.trim()) ? "bg-brand-600" : "bg-slate-200"}`} />)}</div>
            <p className="mt-3 text-xs leading-5 text-slate-500">Saved privately in this browser as you write. Your notes stay on this device.</p>
          </div>
          <nav className="mt-7 hidden space-y-1 lg:block" aria-label="Inventory sections">{sections.map((s, i) => <button key={s.id} onClick={() => setActive(i)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm ${i === active ? "bg-brand-50 font-semibold text-brand-800" : "text-slate-500 hover:bg-white"}`}><span className="font-mono text-xs opacity-60">{s.number}</span>{s.title}</button>)}</nav>
          <p className="mt-8 max-w-sm text-xs leading-5 text-slate-400">Inspired by Peter Drucker’s “Managing Oneself.” The five-part sequence and prompts here are an original interpretation; the essay leaves room for different ways to organize these questions. This is a reflection aid, not a diagnosis.</p>
        </aside>
        <main className="min-w-0">
          <div className="mb-4 flex items-center justify-between text-xs font-semibold uppercase tracking-[.15em] text-slate-400"><span>Reflection {section.number}</span><span>{active + 1} / 5</span></div>
          <article className="rounded-[1.75rem] border border-[#e5e5dd] bg-white p-6 shadow-[0_12px_40px_rgba(24,45,37,.05)] sm:p-10">
            <p className="text-sm font-semibold text-brand-700">{section.subtitle}</p><h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">{section.title}</h2>
            <div className="mt-7 rounded-2xl bg-[#f7f7f3] p-5 sm:p-6"><span className="text-xs font-bold uppercase tracking-widest text-slate-400">Take a moment</span><p className="mt-2 text-lg leading-7 text-slate-700">{section.prompt}</p></div>
            <div className="mt-7 space-y-5">{section.fields.map(([key, label], i) => <label key={key} className="block"><span className="mb-2 block text-sm font-semibold text-slate-800"><span className="mr-2 font-mono text-xs text-brand-600">0{i + 1}</span>{label}</span><textarea value={answers[key] || ""} onChange={e => update(key, e.target.value)} rows={3} placeholder="Write a few notes…" className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 placeholder:text-slate-300 focus:border-brand-500 focus:outline-none" /></label>)}</div>
            <div className="mt-8 flex flex-col-reverse justify-between gap-3 border-t border-slate-100 pt-6 sm:flex-row"><button onClick={() => setActive(Math.max(active - 1, 0))} disabled={active === 0} className="rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-500 hover:bg-slate-50 disabled:opacity-30">← Previous</button>{active < 4 ? <button onClick={() => setActive(active + 1)} className="rounded-lg bg-brand-700 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-800">Save &amp; continue <span className="ml-2">→</span></button> : <button onClick={() => document.getElementById("summary")?.scrollIntoView({ behavior: "smooth" })} className="rounded-lg bg-brand-700 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-800">See your reflection ↓</button>}</div>
          </article>
          <section id="summary" className="mt-6 rounded-[1.75rem] border border-[#e5e5dd] bg-[#f0f3ed] p-6 sm:p-9"><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-brand-700">Bring the threads together</p><h2 className="mt-2 font-serif text-3xl font-semibold">Your reflection, in one place</h2><p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">Your notes are the material. Look for recurring verbs, conditions, and people. What might they suggest you try next?</p></div><div className="flex flex-wrap gap-2"><button onClick={copy} className="rounded-lg border border-brand-700 bg-white px-4 py-2.5 text-sm font-semibold text-brand-800 hover:bg-brand-50">{copied ? "Copied" : "Copy summary"}</button><button onClick={download} className="rounded-lg bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-800">Download inventory</button></div></div><div className="mt-6 grid gap-3 sm:grid-cols-2">{sections.map(s => <button key={s.id} onClick={() => setActive(sections.indexOf(s))} className="rounded-xl border border-white bg-white/80 p-4 text-left hover:border-brand-200"><span className="text-xs font-bold uppercase tracking-wider text-brand-700">{s.number} · {s.title}</span><p className="mt-2 line-clamp-3 whitespace-pre-wrap text-sm leading-6 text-slate-600">{s.fields.map(([key]) => answers[key]).filter(Boolean).join(" · ") || "Your notes will appear here as you reflect."}</p></button>)}</div><div className="mt-6 rounded-xl border border-brand-100 bg-white/80 p-5"><p className="text-xs font-bold uppercase tracking-wider text-brand-700">A question to carry forward</p><p className="mt-2 font-serif text-xl leading-7 text-slate-800">What small contribution could I make next, using the strengths I’ve seen, in conditions that fit how I work?</p></div><button onClick={reset} className="mt-5 text-xs font-medium text-slate-400 underline underline-offset-4 hover:text-slate-600">Clear this inventory</button></section>
        </main>
      </div>
    </div>
  </div>;
}
