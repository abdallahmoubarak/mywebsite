"use client";
import Button from "@/components/atom/Button";
import SectionLayout from "@/components/atom/SectionLayout";
import { calendly, whatsapp } from "@/lib/contact";
import { currencies, describe, estimate, groups, services, type Service } from "@/lib/estimate";
import { cn } from "@/lib/utils";
import { useState } from "react";
import {
  FaCalendarAlt, FaCheck, FaCode, FaComments, FaFileInvoice, FaGlobe, FaImages, FaInfoCircle, FaMagic, FaMobileAlt,
  FaNetworkWired, FaPalette, FaPencilRuler, FaPlus, FaRobot, FaRocket, FaSearch, FaStar, FaWhatsapp,
} from "react-icons/fa";
import Stepper from "./Stepper";

const icons: Record<string, typeof FaGlobe> = {
  build: FaCode,
  app: FaMobileAlt,
  system: FaNetworkWired,
  website: FaGlobe,
  landing: FaRocket,
  feature: FaStar,
  ai: FaRobot,
  assistant: FaComments,
  automation: FaMagic,
  documents: FaFileInvoice,
  knowledge: FaSearch,
  design: FaPalette,
  uiux: FaPencilRuler,
  brand: FaPalette,
  post: FaImages,
};
const aiIds = groups.find((g) => g.id === "ai")!.services.map((s) => s.id);

export default function Estimator() {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [currency, setCurrency] = useState(currencies[0]);

  const set = (id: string, quantity: number) => setQuantities((q) => ({ ...q, [id]: quantity }));
  const chosen = services.filter((s) => quantities[s.id]);
  const { low, high } = estimate(quantities, currency.rate);
  const money = (n: number) => `${n.toLocaleString("en-US")} ${currency.code}`;
  const price = (s: Service) => money(estimate({ [s.id]: quantities[s.id] }, currency.rate).high);
  const message = `Hello Abdallah, I used your estimator:\n${chosen
    .map((s) => `${s.title}: ${describe(s, quantities[s.id])}`)
    .join("\n")}\nEstimate: ${money(low)} to ${money(high)}`;

  const row = (s: Service) => {
    const Icon = icons[s.id];
    const value = quantities[s.id] ?? 0;
    const size = s.sizes?.find((x) => x.quantity === value);
    // Interface design normally covers the same screens as the app.
    const start = (s.id === "uiux" && quantities.app) || s.start;
    return (
      <li
        key={s.id}
        className={cn(
          "rounded-2xl border bg-white transition-colors [&:has(input[type=checkbox]:focus-visible)]:outline [&:has(input[type=checkbox]:focus-visible)]:outline-2 [&:has(input[type=checkbox]:focus-visible)]:outline-offset-2 dark:bg-transparent",
          value
            ? "border-black ring-1 ring-black dark:border-white dark:bg-zinc-800 dark:ring-white"
            : "border-gray-300 hover:border-gray-500 dark:border-blackgray dark:hover:border-gray-400",
        )}>
        <label className="flex cursor-pointer items-center gap-4 p-4">
          <input type="checkbox" checked={!!value} onChange={() => set(s.id, value ? 0 : start)} className="sr-only" />
          <Icon aria-hidden className="w-7 flex-none text-2xl" />
          <span className="flex-1">
            <span className="block font-bold lg:text-lg">{s.title}</span>
            <span className="block text-sm text-gray-600 dark:text-gray-400">{s.text}</span>
          </span>
          <span
            aria-hidden
            className={cn(
              "flex h-7 w-7 flex-none items-center justify-center rounded-full border text-xs",
              value ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black" : "border-gray-400",
            )}>
            {value ? <FaCheck /> : <FaPlus />}
          </span>
        </label>
        {value > 0 && (
          <div className="space-y-3 px-4 pb-4">
            {s.hint && <p className="text-sm text-gray-600 dark:text-gray-400">{s.hint}</p>}
            {s.sizes && (
              <div role="group" aria-label={`${s.title} size`} className="flex flex-wrap gap-2">
                {s.sizes.map((x) => (
                  <button
                    key={x.name}
                    type="button"
                    aria-pressed={x === size}
                    onClick={() => set(s.id, x.quantity)}
                    className={cn(
                      "h-11 flex-auto whitespace-nowrap rounded-full border px-3 text-sm font-bold transition-colors",
                      x === size
                        ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
                        : "border-gray-400 hover:border-black dark:hover:border-white",
                    )}>
                    {x.name}
                  </button>
                ))}
              </div>
            )}
            {size && <p className="text-sm text-gray-600 dark:text-gray-400">For example: {size.example}</p>}
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              {!s.levels && s.max > 1 && <Stepper service={s} value={value} onChange={(n) => set(s.id, n)} />}
              <p className="ml-auto whitespace-nowrap font-bold tabular-nums">up to {price(s)}</p>
            </div>
          </div>
        )}
      </li>
    );
  };

  return (
    <SectionLayout className="grid gap-8 md:grid-cols-[1fr_18rem] md:items-start lg:grid-cols-[1fr_24rem] lg:gap-16 lg:py-12">
      <div className="min-w-0 space-y-10">
        {groups.map((g) => {
          const Icon = icons[g.id];
          return (
            <section key={g.id} aria-labelledby={g.id}>
              <h2 id={g.id} className="flex items-center gap-3 pb-4 text-2xl font-bold lg:text-3xl">
                <Icon aria-hidden className="text-[0.85em]" /> {g.title}
              </h2>
              <ul className="grid gap-3">{g.services.map(row)}</ul>
            </section>
          );
        })}
        <div className="text-gray-600 dark:text-gray-400">
          <p className="flex items-center gap-2 pb-1 font-bold text-black dark:text-white">
            <FaInfoCircle aria-hidden /> Not in this price
          </p>
          <p>Project management adds 20%. Maintenance is 2% of the project cost per month.</p>
          {aiIds.some((id) => quantities[id]) && <p>AI providers charge for usage separately, every month.</p>}
          <p className="pt-3">This is a rough range. You get the exact price after we talk about the details.</p>
        </div>
      </div>

      <aside className="sticky bottom-3 rounded-2xl border border-gray-300 bg-white p-3 shadow-xl dark:border-blackgray dark:bg-zinc-800 md:bottom-auto md:top-24 md:p-6 md:shadow-none">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Your estimate</p>
            <p aria-live="polite" className="text-lg font-bold tabular-nums lg:text-2xl">
              {high ? `${low.toLocaleString("en-US")} to ${high.toLocaleString("en-US")}` : "Choose what you need"}
            </p>
          </div>
          <select
            aria-label="Currency"
            value={currency.code}
            onChange={(e) => setCurrency(currencies.find((c) => c.code === e.target.value)!)}
            className="h-11 rounded-full border border-gray-400 bg-white px-3 dark:bg-zinc-800">
            {currencies.map((c) => (
              <option key={c.code}>{c.code}</option>
            ))}
          </select>
        </div>
        {chosen.length > 0 && (
          <>
            <ul className="hidden max-h-[40vh] space-y-1 overflow-y-auto pt-4 md:block">
              {chosen.map((s) => (
                <li key={s.id} className="flex justify-between gap-4">
                  {s.title}
                  <span className="text-right tabular-nums">{describe(s, quantities[s.id])}</span>
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-2 gap-3 pt-3 md:grid-cols-1 md:pt-5">
              <Button primary title="WhatsApp" icon={<FaWhatsapp />} href={`${whatsapp}?text=${encodeURIComponent(message)}`} className="px-2 max-[374px]:[&>span]:hidden" />
              <Button title="Book A Slot" icon={<FaCalendarAlt />} href={calendly} className="px-2 max-[374px]:[&>span]:hidden" />
            </div>
          </>
        )}
      </aside>
    </SectionLayout>
  );
}
