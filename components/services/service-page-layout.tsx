import React from 'react';
import Link from 'next/link';
import { APP_VERSION } from '@/lib/version';

interface ServicePageLayoutProps {
  currentPath: string;
  badge: string;
  title: string;
  subtitle: string;
  problem: {
    title: string;
    description: string;
    points: string[];
  };
  deliverables: {
    title: string;
    description: string;
    items: { title: string; desc: string; icon?: string }[];
  };
  pricing: {
    investment: string;
    timeline: string;
    details: string;
    note?: string;
  };
  experience: {
    title: string;
    description: string;
    cases: { name: string; tag: string; result: string }[];
  };
  faqs: { question: string; answer: string }[];
  whatsappMessage: string;
  children?: React.ReactNode;
}

const ALL_SERVICES = [
  {
    href: '/desarrollo-web-ecuador',
    title: 'Desarrollo Web & Tiendas AI Ready',
    desc: 'Arquitectura ultra rápida Next.js/SSR, optimizada para ventas y rastreadores de IA.',
    icon: '🌐',
  },
  {
    href: '/seo-geo-ecuador',
    title: 'Posicionamiento SEO Local & GEO (IA)',
    desc: 'Visibilidad en Google Maps, ChatGPT, Gemini y Perplexity con datos estructurados.',
    icon: '📍',
  },
  {
    href: '/automatizacion-ia-ecuador',
    title: 'Automatizaciones & Asistentes IA',
    desc: 'Agentes conectados por API a WhatsApp, ERP, bases de datos y portales del SRI.',
    icon: '🤖',
  },
  {
    href: '/analitica-datos-negocios',
    title: 'Analítica de Datos & Tableros',
    desc: 'Embudos de conversión, GA4 con tráfico de IA y dashboards ejecutivos en tiempo real.',
    icon: '📊',
  },
];

export function ServicePageLayout({
  currentPath,
  badge,
  title,
  subtitle,
  problem,
  deliverables,
  pricing,
  experience,
  faqs,
  whatsappMessage,
}: ServicePageLayoutProps) {
  const whatsappUrl = `https://api.whatsapp.com/send?phone=593983144424&text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const otherServices = ALL_SERVICES.filter((s) => s.href !== currentPath);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-800 text-sm font-black text-white shadow-md shadow-indigo-600/30 group-hover:scale-105 transition-transform">
              J
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-extrabold tracking-tight text-white">
                  Janus Core
                </span>
                <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.2 text-[9px] font-mono font-bold text-indigo-400">
                  {APP_VERSION}
                </span>
              </div>
              <span className="block text-[10px] text-slate-400">
                AI Engineering & Enterprise Software • Ecuador
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-5 text-xs font-medium text-slate-300">
            <Link href="/" className="hover:text-indigo-400 transition">
              Inicio
            </Link>
            <Link
              href="/desarrollo-web-ecuador"
              className={`hover:text-indigo-400 transition ${
                currentPath === '/desarrollo-web-ecuador' ? 'text-indigo-400 font-semibold' : ''
              }`}
            >
              Desarrollo Web
            </Link>
            <Link
              href="/seo-geo-ecuador"
              className={`hover:text-indigo-400 transition ${
                currentPath === '/seo-geo-ecuador' ? 'text-indigo-400 font-semibold' : ''
              }`}
            >
              SEO & GEO
            </Link>
            <Link
              href="/automatizacion-ia-ecuador"
              className={`hover:text-indigo-400 transition ${
                currentPath === '/automatizacion-ia-ecuador' ? 'text-indigo-400 font-semibold' : ''
              }`}
            >
              Automatización IA
            </Link>
            <Link
              href="/analitica-datos-negocios"
              className={`hover:text-indigo-400 transition ${
                currentPath === '/analitica-datos-negocios' ? 'text-indigo-400 font-semibold' : ''
              }`}
            >
              Analítica
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-500 transition active:scale-95"
            >
              <span>💬 WhatsApp</span>
            </a>
            <Link
              href="/signin"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-300 hover:border-slate-700 hover:text-white transition"
            >
              <span>Acceso</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 sm:pt-20 sm:pb-24 border-b border-slate-900">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-[600px] rounded-full bg-indigo-600/15 blur-[120px] pointer-events-none" />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-950/40 px-3.5 py-1.5 text-xs font-semibold text-indigo-300 shadow-inner">
            <span>⚡</span>
            <span>{badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            {title}
          </h1>

          <p className="mx-auto max-w-2xl text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
            {subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-indigo-600/30 hover:bg-indigo-500 hover:scale-[1.02] transition active:scale-95"
            >
              <span>💬 Hablar por WhatsApp (+593 98 314 4424)</span>
            </a>
            <a
              href="#inversion"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-800 bg-slate-900/90 px-6 py-3.5 text-sm font-semibold text-slate-300 hover:bg-slate-800 hover:text-white transition"
            >
              <span>Ver Inversión & Tiempos</span>
            </a>
          </div>
        </div>
      </section>

      {/* 1. Problema que resuelve */}
      <section className="py-16 sm:py-20 border-b border-slate-900 bg-slate-950/50">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-400">
              El Desafío en el Mercado Ecuatoriano
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {problem.title}
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              {problem.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {problem.points.map((pt, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-rose-500/20 bg-rose-950/10 p-6 space-y-2"
              >
                <span className="text-rose-400 font-bold text-sm">Problema #{idx + 1}</span>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{pt}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Qué incluye / Entregables técnicos */}
      <section className="py-16 sm:py-20 border-b border-slate-900 bg-slate-900/40">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
              Solución de Ingeniería
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {deliverables.title}
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              {deliverables.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {deliverables.items.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-2 hover:border-indigo-500/40 transition"
              >
                <div className="flex items-center gap-2">
                  <span className="text-base">{item.icon || '⚡'}</span>
                  <h3 className="text-sm font-bold text-white">{item.title}</h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Inversión y tiempos */}
      <section id="inversion" className="py-16 sm:py-20 border-b border-slate-900 bg-slate-950">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Transparencia Comercial
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Referencia de Inversión & Tiempos de Entrega
            </h2>
          </div>

          <div className="rounded-3xl border border-emerald-500/30 bg-emerald-950/10 p-8 sm:p-10 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-emerald-500/20">
              <div>
                <span className="text-xs text-slate-400 block uppercase font-mono">Inversión Estimada</span>
                <span className="text-2xl sm:text-3xl font-black text-white mt-1 block">
                  {pricing.investment}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-400 block uppercase font-mono">Tiempo de Entrega</span>
                <span className="text-2xl sm:text-3xl font-black text-emerald-400 mt-1 block">
                  {pricing.timeline}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {pricing.details}
            </p>

            {pricing.note && (
              <p className="text-[11px] text-slate-400 font-mono italic">
                * {pricing.note}
              </p>
            )}

            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-lg shadow-emerald-600/30 hover:bg-emerald-500 transition"
              >
                <span>Solicitar Propuesta Exacta para mi Negocio</span>
                <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Experiencia real en producción */}
      <section className="py-16 sm:py-20 border-b border-slate-900 bg-slate-900/30">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Validación en Producción
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {experience.title}
            </h2>
            <p className="text-sm text-slate-400">
              {experience.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {experience.cases.map((c, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 space-y-2"
              >
                <span className="inline-block rounded-md bg-indigo-500/10 border border-indigo-500/30 px-2 py-0.5 text-[10px] font-mono text-indigo-300 font-semibold">
                  {c.tag}
                </span>
                <h3 className="text-sm font-bold text-white">{c.name}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{c.result}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Preguntas Frecuentes (FAQ) */}
      <section className="py-16 sm:py-20 border-b border-slate-900 bg-slate-950">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
              Preguntas Frecuentes
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Dudas Comunes sobre este Servicio en Ecuador
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 space-y-2"
              >
                <h3 className="text-sm sm:text-base font-bold text-white">
                  {faq.question}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Enlaces Internos hacia otros servicios y Home */}
      <section className="py-16 border-b border-slate-900 bg-slate-900/40">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 block">
                Ecosistema de Soluciones
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                Explora Otros Servicios Profesionales
              </h2>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-400 hover:text-indigo-300 transition"
            >
              <span>← Volver a la Portada de Janus Core</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {otherServices.map((srv, idx) => (
              <Link
                key={idx}
                href={srv.href}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 space-y-2 hover:border-indigo-500/50 hover:bg-slate-900 transition group block"
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">{srv.icon}</span>
                  <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-indigo-300 transition">
                    {srv.title}
                  </h3>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed">
                  {srv.desc}
                </p>
                <span className="text-[11px] font-semibold text-indigo-400 group-hover:underline inline-block pt-1">
                  Conocer más →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-12 text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1">
              <span className="font-extrabold text-white text-sm">Janus Core</span>
              <p className="text-xs text-slate-400">
                Desarrollo Web AI Ready, SEO/GEO, Automatizaciones con IA y Analítica en Ecuador.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-400">
              <Link href="/" className="hover:text-white transition">Portada</Link>
              <Link href="/desarrollo-web-ecuador" className="hover:text-white transition">Desarrollo Web</Link>
              <Link href="/seo-geo-ecuador" className="hover:text-white transition">SEO & GEO</Link>
              <Link href="/automatizacion-ia-ecuador" className="hover:text-white transition">Automatización IA</Link>
              <Link href="/analitica-datos-negocios" className="hover:text-white transition">Analítica</Link>
              <a
                href="https://api.whatsapp.com/send?phone=593983144424"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:text-emerald-300 font-semibold transition"
              >
                WhatsApp: +593 98 314 4424
              </a>
            </div>
          </div>
          <div className="pt-6 border-t border-slate-900/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-600">
            <span>© {new Date().getFullYear()} Janus Core. Quito, Guayaquil, Cuenca y todo Ecuador.</span>
            <span>Next.js 16 • Supabase RLS • TypeScript</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
