"use client";

import { motion } from "framer-motion";
import { Bird, Landmark, Map, Shield } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";

export function StatsStrip() {
  const { t } = useLang();
  const STATS = [
    {
      icon: Map,
      value: "12",
      label: t.stats.places,
      hint: t.stats.placesHint,
    },
    {
      icon: Landmark,
      value: "4",
      label: t.stats.regions,
      hint: t.stats.regionsHint,
    },
    {
      icon: Shield,
      value: "1925",
      label: t.stats.year,
      hint: t.stats.yearHint,
    },
    {
      icon: Bird,
      value: "∞",
      label: t.stats.secrets,
      hint: t.stats.secretsHint,
    },
  ];

  return (
    <section className="relative z-10 -mt-10 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 gap-3 rounded-3xl border border-forest-200/80 bg-white/95 p-4 shadow-xl shadow-forest-950/10 backdrop-blur-md sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-forest-100 sm:p-6"
        >
          {STATS.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center px-2 py-3 text-center sm:px-4"
            >
              <item.icon className="mb-2 h-5 w-5 text-forest-600" />
              <p className="font-display text-2xl font-bold text-forest-900 sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-0.5 text-sm font-semibold text-forest-800">
                {item.label}
              </p>
              <p className="mt-1 text-xs text-forest-500">{item.hint}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
