"use client";
import Button from "@/components/atom/Button";
import SectionLayout from "@/components/atom/SectionLayout";
import { whatsapp } from "@/lib/contact";
import { currencies, estimate, services, type Tab } from "@/lib/estimate";
import { useState } from "react";

const groups: { id: Tab; title: string }[] = [
  { id: "development", title: "Development" },
  { id: "marketing", title: "Website & Marketing" },
];

export default function Estimator() {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [currency, setCurrency] = useState(currencies[0]);
  const { low, high } = estimate(quantities, currency.rate);
  const chosen = services.filter((s) => quantities[s.id]);
  const money = (n: number) => `${n.toLocaleString("en-US")} ${currency.code}`;
  const message = `Hello Abdallah, I used your estimator:\n${chosen
    .map((s) => `${s.title}: ${quantities[s.id]} ${s.unit}`)
    .join("\n")}\nEstimate: ${money(low)} to ${money(high)}`;

  return (
    <SectionLayout className="grid gap-8 md:grid-cols-[1fr_20rem] md:items-start lg:grid-cols-[1fr_24rem] lg:gap-16">
      <div className="space-y-12">
        {groups.map((group) => (
          <fieldset key={group.id} className="min-w-0">
            <legend className="pb-4 text-2xl font-bold">{group.title}</legend>
            {services
              .filter((s) => s.tab === group.id)
              .map((s) => {
                const value = quantities[s.id] ?? 0;
                return (
                  <label key={s.id} className="block border-t border-gray-300 py-4 dark:border-blackgray">
                    <span className="flex justify-between gap-4 text-lg">
                      {s.title}
                      <span className={`tabular-nums ${value ? "font-bold" : "text-gray-600 dark:text-gray-400"}`}>
                        {value} {s.unit}
                      </span>
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={s.max}
                      value={value}
                      aria-valuetext={`${value} ${s.unit}`}
                      onChange={(e) => setQuantities({ ...quantities, [s.id]: Number(e.target.value) })}
                      className="h-11 w-full cursor-pointer accent-black dark:accent-white"
                    />
                  </label>
                );
              })}
          </fieldset>
        ))}
      </div>
      <aside className="sticky bottom-3 rounded-2xl border border-gray-300 bg-white p-5 shadow-xl dark:border-blackgray dark:bg-zinc-800 md:bottom-auto md:top-24 md:p-6 md:shadow-none">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-bold md:text-xl">Your estimate</h2>
          <select
            aria-label="Currency"
            value={currency.code}
            onChange={(e) => setCurrency(currencies.find((c) => c.code === e.target.value)!)}
            className="h-11 rounded-full border border-gray-400 bg-transparent px-3 dark:bg-zinc-800">
            {currencies.map((c) => (
              <option key={c.code}>{c.code}</option>
            ))}
          </select>
        </div>
        <p aria-live="polite" className="py-2 text-xl font-bold tabular-nums md:py-4 md:text-2xl">
          {high ? `${money(low)} to ${money(high)}` : "Move a slider to start"}
        </p>
        {high > 0 && (
          <>
            <ul className="hidden space-y-1 pb-4 md:block">
              {chosen.map((s) => (
                <li key={s.id} className="flex justify-between gap-4">
                  {s.title}
                  <span className="tabular-nums">
                    {quantities[s.id]} {s.unit}
                  </span>
                </li>
              ))}
            </ul>
            <Button primary title="Send on WhatsApp" href={`${whatsapp}?text=${encodeURIComponent(message)}`} className="w-full" />
          </>
        )}
        <p className="hidden pt-4 text-sm text-gray-600 dark:text-gray-400 md:block">
          Project management adds 20%. Maintenance is 2% of the project cost per month.
        </p>
      </aside>
      <p className="text-sm text-gray-600 dark:text-gray-400 md:hidden">
        Project management adds 20%. Maintenance is 2% of the project cost per month.
      </p>
    </SectionLayout>
  );
}
