"use client";

import { motion } from "framer-motion";
import { MapPinned, Search, Route, GraduationCap } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";

export function HowItWorks() {
  const { t } = useLang();
  const STEPS = [
    { icon: Search, title: t.how.s1t, text: t.how.s1d },
    { icon: MapPinned, title: t.how.s2t, text: t.how.s2d },
    { icon: Route, title: t.how.s3t, text: t.how.s3d },
    { icon: GraduationCap, title: t.how.s4t, text: t.how.s4d },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
      <div className="mb-8 text-center sm:text-left">
        <h2 className="font-display text-2xl font-bold text-forest-950 sm:text-3xl">
          {t.how.title}
        </h2>
        <p className="mt-2 max-w-2xl text-forest-600">{t.how.subtitle}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, i) => (
          <motion.article
            key={step.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="relative rounded-2xl border border-forest-100 bg-white p-5 shadow-sm"
          >
            <span className="absolute right-4 top-4 font-display text-3xl font-bold text-forest-100">
              {i + 1}
            </span>
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-forest-100 text-forest-700">
              <step.icon className="h-5 w-5" />
            </div>
            <h3 className="font-semibold text-forest-900">{step.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-forest-600">
              {step.text}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
