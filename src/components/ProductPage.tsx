import React from 'react';
import { ArrowRight, Activity, Boxes, Check, CircleDot, Database, GitBranch, ShieldCheck, Sparkles, Waypoints } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Header } from './Header';
import { GradientButton } from './ui/GradientButton';
import { BrandLogo } from './ui/BrandLogo';

const liveUrl = 'https://client.nornoxa.net';
const capabilities = [
  { icon: Database, title: 'Know what data you have', text: 'Bring databases, files, datasets, and external references into one organized catalog. Give every source useful context, clear ownership, and a place in the bigger picture.' },
  { icon: GitBranch, title: 'Make workflows understandable', text: 'Lay out pipeline stages and upstream dependencies so teams can see how work fits together, what needs to happen first, and where a change may have an impact.' },
  { icon: ShieldCheck, title: 'Catch quality issues earlier', text: 'Review completeness, schema consistency, duplicates, and null-heavy records before they quietly travel downstream. Keep exceptions visible and decisions traceable.' },
  { icon: Activity, title: 'See how each run is doing', text: 'Follow execution status, history, and operational notes in one place. Turn scattered run details into a shared view that helps teams investigate and respond.' },
];
const journeys = [
  ['Customer 360 Sync', 'Bring customer information together with a clearer view of source structure, refresh stages, and data quality findings.'],
  ['Revenue Ledger', 'Keep finance data movements legible with documented dependencies, run history, and validation checkpoints.'],
  ['ML Feature Store', 'Give feature preparation a more dependable path from incoming data to reviewed, reusable datasets.'],
];
const roadmap = [
  { stage: 'Available today', title: 'A clearer operating picture', text: 'NuviqGen brings source organization, pipeline planning, execution records, quality review, version history, and operational reporting into a single product experience.', current: true },
  { stage: 'Next', title: 'More guided pipeline operations', text: 'Expand intelligent assistance for mapping incoming schemas, understanding dependencies, explaining quality exceptions, and suggesting practical recovery steps.' },
  { stage: 'On the horizon', title: 'Accelerated data and model workflows', text: 'Explore NVIDIA RAPIDS and cuDF for GPU-accelerated data preparation; CUDA for specialized parallel work; NeMo Agent Toolkit for coordinated agents; and NVIDIA NIM with Triton for optimized model serving. GPU-backed model training is a future direction, subject to product and infrastructure readiness.' },
];

export const ProductPage: React.FC = () => {
  const reduceMotion = useReducedMotion();
  return <div className="min-h-screen bg-[#06010A] text-white">
    <Header isProductPage onNavigate={() => {}} />
    <main>
      <section className="relative overflow-hidden px-4 pb-20 pt-36 sm:px-6 sm:pb-28 sm:pt-44 lg:pt-48">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_50%_5%,rgba(147,51,234,0.28),transparent_72%)]" />
        <div className="relative mx-auto max-w-[1220px]">
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }} className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C084FC]/25 bg-[#A855F7]/10 px-4 py-1.5 text-xs font-medium tracking-wide text-[#D8B4FE]"><Sparkles size={14} /> NuviqGen · AI data engineering</span>
            <h1 className="mt-7 text-balance font-[family-name:var(--font-display)] text-4xl font-medium leading-[1.08] tracking-[-0.04em] sm:text-6xl lg:text-[4.5rem]">Make every data workflow <span className="text-gradient-violet">easier to trust.</span></h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#B7AABD] sm:text-lg">NuviqGen helps data teams bring sources, pipeline plans, quality checks, and run activity into one shared workspace—so the work behind dependable data feels less fragmented.</p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <GradientButton href={liveUrl} size="lg">Open the live product</GradientButton>
              <a href="#workflow" className="inline-flex items-center gap-2 rounded-full border border-white/12 px-6 py-3.5 text-sm font-medium text-[#E9D5FF] transition hover:border-[#C084FC]/40 hover:bg-white/5">Explore the workflow <ArrowRight size={16} /></a>
            </div>
            <p className="mt-4 text-xs text-[#81758A]">Go directly to the NuviqGen workspace</p>
          </motion.div>
          <div className="mx-auto mt-16 grid max-w-5xl gap-3 rounded-[28px] border border-white/10 bg-[#0D0714]/80 p-3 shadow-2xl shadow-purple-950/30 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center sm:p-5">
            {[
              { icon: Boxes, title: 'Sources', sub: 'A shared catalog' }, { icon: Waypoints, title: 'Pipelines', sub: 'Clear dependencies' }, { icon: CircleDot, title: 'Quality', sub: 'Visible checkpoints' },
            ].map(({ icon: Icon, title, sub }, index) => <React.Fragment key={title}>
              {index > 0 && <ArrowRight className="hidden text-[#8B62A8] sm:block" size={17} />}
              <div className="flex items-center gap-4 rounded-2xl bg-white/[0.025] px-4 py-4"><span className="grid h-11 w-11 place-items-center rounded-xl border border-[#C084FC]/20 bg-[#A855F7]/10 text-[#D8B4FE]"><Icon size={20} /></span><div><p className="font-[family-name:var(--font-display)] font-medium">{title}</p><p className="text-xs text-[#91869B]">{sub}</p></div></div>
            </React.Fragment>)}
          </div>
        </div>
      </section>

      <section id="workflow" className="bg-cosmic-section px-4 py-20 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-[1220px]"><div className="max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[.22em] text-[#C084FC]">Built around the work</p><h2 className="mt-4 text-3xl font-medium leading-tight sm:text-4xl">One connected view of your data operations.</h2><p className="mt-4 text-[#A69BB3]">Move from “where does this come from?” to “is this run healthy?” with the context your team needs along the way.</p></div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{capabilities.map(({ icon: Icon, title, text }, index) => <motion.article key={title} initial={reduceMotion ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .45, delay: index * .05 }} className="nuvique-card rounded-2xl p-6"><span className="grid h-11 w-11 place-items-center rounded-xl border border-[#C084FC]/20 bg-[#A855F7]/10 text-[#D8B4FE]"><Icon size={20} /></span><h3 className="mt-6 text-lg font-medium">{title}</h3><p className="mt-3 text-sm leading-relaxed text-[#A69BB3]">{text}</p></motion.article>)}</div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 sm:py-24"><div className="mx-auto grid max-w-[1220px] gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center"><div><p className="text-xs font-semibold uppercase tracking-[.22em] text-[#C084FC]">Designed for real data journeys</p><h2 className="mt-4 text-3xl font-medium leading-tight sm:text-4xl">Useful across the pipelines teams already depend on.</h2><p className="mt-4 text-[#A69BB3]">NuviqGen gives complex initiatives a shared operational shape—without making people dig through disconnected notes and run details.</p><a href={liveUrl} className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#D8B4FE] hover:text-white">See NuviqGen in action <ArrowRight size={16} /></a></div><div className="space-y-3">{journeys.map(([title, text], i) => <article key={title} className="nuvique-card flex gap-4 rounded-2xl p-5 sm:p-6"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#A855F7]/15 text-sm font-semibold text-[#D8B4FE]">0{i + 1}</span><div><h3 className="font-[family-name:var(--font-display)] text-lg font-medium">{title}</h3><p className="mt-2 text-sm leading-relaxed text-[#A69BB3]">{text}</p></div></article>)}</div></div></section>

      <section className="bg-radial-plum px-4 py-20 sm:px-6 sm:py-24"><div className="mx-auto max-w-[1220px]"><div className="max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[.22em] text-[#C084FC]">A thoughtful path forward</p><h2 className="mt-4 text-3xl font-medium leading-tight sm:text-4xl">Start with operational clarity. Grow into intelligent acceleration.</h2><p className="mt-4 text-[#A69BB3]">The roadmap builds from the product experience teams can use today toward more guided, accelerated data work as capabilities mature.</p></div><div className="mt-10 grid gap-4 lg:grid-cols-3">{roadmap.map((item, index) => <article key={item.title} className={`rounded-2xl border p-6 ${item.current ? 'border-[#C084FC]/35 bg-[#A855F7]/10' : 'border-white/10 bg-[#0B0611]/70'}`}><div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C084FC]"><span className="h-2 w-2 rounded-full bg-[#C084FC]" />{item.stage}</div><h3 className="mt-5 text-xl font-medium">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-[#A69BB3]">{item.text}</p>{index === 2 && <div className="mt-5 flex flex-wrap gap-2">{['RAPIDS + cuDF', 'CUDA', 'NeMo', 'NIM', 'Triton'].map(tag => <span key={tag} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-[#C6B8D0]">{tag}</span>)}</div>}</article>)}</div><p className="mt-4 text-xs text-[#80748A]">NVIDIA technologies shown here are roadmap directions, not claims of current production integration.</p></div></section>

      <section className="px-4 py-20 sm:px-6 sm:py-24"><div className="mx-auto flex max-w-[1000px] flex-col items-start justify-between gap-7 rounded-[28px] border border-[#C084FC]/20 bg-[radial-gradient(ellipse_at_top_right,rgba(147,51,234,.22),rgba(13,5,20,.96)_55%)] p-7 sm:p-10 md:flex-row md:items-center"><div><p className="text-xs font-semibold uppercase tracking-[.22em] text-[#C084FC]">Bring your pipelines into focus</p><h2 className="mt-3 max-w-xl text-3xl font-medium leading-tight">See what a more connected workflow feels like.</h2><p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A69BB3]">Explore NuviqGen and start organizing the data work your teams rely on every day.</p></div><GradientButton href={liveUrl} size="lg" className="shrink-0">Open NuviqGen</GradientButton></div></section>
    </main>
    <footer className="border-t border-white/8 px-4 py-7 sm:px-6"><div className="mx-auto flex max-w-[1220px] flex-col items-center justify-between gap-4 sm:flex-row"><a href="/" aria-label="NuVique Labs home"><BrandLogo size="sm" /></a><p className="text-xs text-[#81758A]">NuviqGen · Data operations, made clearer.</p><a href={liveUrl} className="text-xs text-[#C4A1FF] hover:text-white">Open product <ArrowRight className="ml-1 inline" size={13} /></a></div></footer>
  </div>;
};
