"use client";

import { useCallback, useState } from "react";
import { Award, Download, Printer, X } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";

interface DiplomaProps {
  open: boolean;
  onClose: () => void;
  eligible: boolean;
  visitedCount: number;
  totalPlaces: number;
  quizScore: number | null;
  quizTotal: number;
}

export function Diploma({
  open,
  onClose,
  eligible,
  visitedCount,
  totalPlaces,
  quizScore,
  quizTotal,
}: DiplomaProps) {
  const { t, lang } = useLang();
  const [name, setName] = useState("");

  const downloadPng = useCallback(() => {
    const displayName = name.trim() || "………………";
    const dateStr = new Date().toLocaleDateString(
      lang === "be" ? "be-BY" : "ru-RU"
    );
    const w = 1200;
    const h = 850;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // background
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#f7f4ef");
    grad.addColorStop(0.5, "#ffffff");
    grad.addColorStop(1, "#ecfdf5");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // border
    ctx.strokeStyle = "#14532d";
    ctx.lineWidth = 12;
    ctx.strokeRect(28, 28, w - 56, h - 56);
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, w - 96, h - 96);

    ctx.fillStyle = "#166534";
    ctx.beginPath();
    ctx.arc(w / 2, 130, 42, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#14532d";
    ctx.font = "600 18px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(t.diploma.subtitle.toUpperCase(), w / 2, 210);

    ctx.font = "bold 48px Georgia, serif";
    ctx.fillText(t.diploma.title, w / 2, 270);

    ctx.font = "20px system-ui, sans-serif";
    ctx.fillStyle = "#3f6212";
    ctx.fillText(t.diploma.awarded, w / 2, 340);

    ctx.font = "bold 40px Georgia, serif";
    ctx.fillStyle = "#0f2918";
    ctx.fillText(displayName, w / 2, 400);

    ctx.font = "20px system-ui, sans-serif";
    ctx.fillStyle = "#3f6212";
    wrapText(ctx, t.diploma.for, w / 2, 450, 700, 28);

    ctx.font = "18px system-ui, sans-serif";
    ctx.fillStyle = "#14532d";
    ctx.fillText(
      `${t.diploma.places}: ${visitedCount} / ${totalPlaces}   ·   ${t.diploma.quiz}: ${quizScore ?? "—"} / ${quizTotal}`,
      w / 2,
      560
    );

    ctx.fillStyle = "#64748b";
    ctx.font = "16px system-ui, sans-serif";
    ctx.fillText(`${t.diploma.date}: ${dateStr}`, w / 2, 620);

    ctx.fillStyle = "#166534";
    ctx.font = "italic 18px Georgia, serif";
    ctx.fillText(t.modal.quote, w / 2, 700);

    const a = document.createElement("a");
    a.download = `dyplom-tayamnisy-${lang}.png`;
    a.href = canvas.toDataURL("image/png");
    a.click();
  }, [name, lang, t, visitedCount, totalPlaces, quizScore, quizTotal]);

  if (!open) return null;

  const displayName = name.trim() || "………………";
  const dateStr = new Date().toLocaleDateString(
    lang === "be" ? "be-BY" : "ru-RU"
  );

  return (
    <div className="fixed inset-0 z-[3000] flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-forest-950/70 backdrop-blur-sm"
        aria-label={t.diploma.close}
        onClick={onClose}
      />
      <div className="relative z-10 max-h-[92svh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-cream shadow-2xl">
        <div className="flex items-center justify-between border-b border-forest-100 px-5 py-3">
          <h2 className="font-display text-lg font-bold text-forest-900">
            {t.diploma.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-forest-600 hover:bg-forest-100"
            aria-label={t.diploma.close}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          {!eligible ? (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-center">
              <Award className="mx-auto mb-2 h-10 w-10 text-amber-700" />
              <p className="font-semibold text-forest-900">{t.diploma.locked}</p>
              <p className="mt-2 text-sm text-forest-600">
                {t.diploma.lockedHint}
              </p>
              <p className="mt-3 text-sm text-forest-700">
                {t.diploma.places}: {visitedCount}/{totalPlaces}
                {quizScore != null && (
                  <>
                    {" · "}
                    {t.diploma.quiz}: {quizScore}/{quizTotal}
                  </>
                )}
              </p>
            </div>
          ) : (
            <>
              <label className="block text-sm font-medium text-forest-700">
                {t.diploma.nameLabel}
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.diploma.namePlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-forest-200 bg-white px-3 py-2.5 text-forest-900 outline-none focus:border-forest-500 focus:ring-2 focus:ring-forest-500/20"
                />
              </label>

              <div
                id="diploma-print"
                className="relative overflow-hidden rounded-2xl border-4 border-double border-forest-700 bg-gradient-to-br from-[#f7f4ef] via-white to-emerald-50 p-8 text-center shadow-inner"
              >
                <div className="pointer-events-none absolute inset-3 rounded-xl border border-forest-200/80" />
                <div className="relative">
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-forest-700 to-emerald-600 text-white shadow-lg">
                    <Award className="h-7 w-7" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest-600">
                    {t.diploma.subtitle}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-bold text-forest-950">
                    {t.diploma.title}
                  </h3>
                  <p className="mt-6 text-sm text-forest-600">
                    {t.diploma.awarded}
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold text-forest-900">
                    {displayName}
                  </p>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-forest-700">
                    {t.diploma.for}
                  </p>
                  <div className="mx-auto mt-6 grid max-w-sm grid-cols-2 gap-3 text-left text-sm">
                    <div className="rounded-xl bg-white/80 px-3 py-2 ring-1 ring-forest-100">
                      <p className="text-xs text-forest-500">
                        {t.diploma.places}
                      </p>
                      <p className="font-bold text-forest-900">
                        {visitedCount} / {totalPlaces}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/80 px-3 py-2 ring-1 ring-forest-100">
                      <p className="text-xs text-forest-500">{t.diploma.quiz}</p>
                      <p className="font-bold text-forest-900">
                        {quizScore ?? "—"} / {quizTotal}
                      </p>
                    </div>
                  </div>
                  <p className="mt-6 text-xs text-forest-500">
                    {t.diploma.date}: {dateStr}
                  </p>
                  <p className="mt-4 text-xs italic text-forest-600">
                    {t.modal.quote}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={downloadPng}
                  className="inline-flex items-center gap-2 rounded-xl bg-forest-700 px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <Download className="h-4 w-4" />
                  {t.diploma.download}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-xl border border-forest-200 bg-white px-4 py-2.5 text-sm font-semibold text-forest-800"
                >
                  <Printer className="h-4 w-4" />
                  {t.diploma.print}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split(" ");
  let line = "";
  let yy = y;
  for (const word of words) {
    const test = line + word + " ";
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line.trim(), x, yy);
      line = word + " ";
      yy += lineHeight;
    } else line = test;
  }
  ctx.fillText(line.trim(), x, yy);
}
