"use client";

import { motion } from "framer-motion";
import { ChevronDown, Leaf, MapPinned, Sparkles } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";

interface HeroProps {
  onStart: () => void;
}

export function Hero({ onStart }: HeroProps) {
  const { t } = useLang();

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=2000&q=80")`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/85 via-forest-900/75 to-forest-950/95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(34,197,94,0.18),_transparent_55%)]" />
      </div>

      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 right-0 h-80 w-80 rounded-full bg-amber-700/15 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-5xl px-5 py-24 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm backdrop-blur-md"
        >
          <Leaf className="h-4 w-4 text-emerald-300" />
          <span className="text-emerald-50/95">{t.hero.badge}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl"
        >
          <span className="bg-gradient-to-br from-white via-emerald-50 to-emerald-200 bg-clip-text text-transparent">
            {t.hero.title}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mt-5 max-w-2xl text-lg font-medium text-emerald-50/95 sm:text-xl"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-emerald-100/75"
        >
          {t.hero.text}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-col items-center justify-center gap-3"
        >
          <button
            type="button"
            onClick={onStart}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-600 to-green-700 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-emerald-950/40 transition hover:from-emerald-500 hover:to-green-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <MapPinned className="h-5 w-5" />
            {t.hero.cta}
            <Sparkles className="h-4 w-4 text-amber-200" />
          </button>
          <p className="max-w-md text-center text-sm text-emerald-100/65">
            {t.hero.ctaHint}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-6 text-sm text-emerald-100/60"
        >
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
            {t.hero.statsPlaces}
          </span>
          <span className="hidden h-3 w-px bg-white/20 sm:block" />
          <span>{t.hero.statsMap}</span>
          <span className="hidden h-3 w-px bg-white/20 sm:block" />
          <span>{t.hero.statsFor}</span>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={onStart}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/70 transition hover:text-white"
        aria-label={t.nav.map}
      >
        <ChevronDown className="h-8 w-8 animate-bounce" />
      </button>
    </section>
  );
}
