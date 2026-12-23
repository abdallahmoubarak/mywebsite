"use client";
import { useEffect, useRef, useState } from "react";
import { FaArrowDown, FaArrowUp } from "react-icons/fa";
import type { CityScene } from "@/lib/city/scene";
import { progressAt } from "@/lib/city/progress";

/** Scroll position (in px) at which each stop is centered. */
const middle = (el: HTMLElement) => {
  const box = el.getBoundingClientRect();
  return box.top + scrollY + (box.height - innerHeight) / 2;
};

export default function CityStage({ places, children }: { places: string[]; children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(0);

  const stops = () => [...root.current!.querySelectorAll<HTMLElement>("[data-stop]")];
  const go = (index: number) => scrollTo({ top: middle(stops()[index]) });

  useEffect(() => {
    const el = root.current!;
    let scene: CityScene | undefined;
    let gone = false;

    const read = () => {
      const ranges = stops().map((s) => {
        const top = s.getBoundingClientRect().top;
        return [top, top + s.offsetHeight - innerHeight] as const;
      });
      const progress = progressAt(ranges);
      setActive(Math.round(progress));
      el.style.setProperty("--lit", String(progress / (places.length - 1)));
      scene?.setProgress(progress);
    };
    read();
    addEventListener("scroll", read, { passive: true });
    addEventListener("resize", read);

    const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches || saveData;
    // The text is already readable, so the 3D code waits until the browser has nothing better to do.
    const load = async () => {
      try {
        const { createCity } = await import("@/lib/city/scene");
        if (gone) return;
        scene = await createCity(canvas.current!, { onPick: go });
        if (gone) return scene.dispose();
        read();
        el.dataset.live = "";
      } catch (error) {
        console.warn("3D city unavailable, showing the still image.", error);
      }
    };
    const timer = still ? undefined : setTimeout(() => ("requestIdleCallback" in window ? requestIdleCallback(load, { timeout: 1500 }) : load()), 100);

    return () => {
      gone = true;
      clearTimeout(timer);
      removeEventListener("scroll", read);
      removeEventListener("resize", read);
      delete el.dataset.live;
      scene?.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="city" ref={root}>
      <div className="stage" aria-hidden="true">
        <picture>
          <source media="(max-width: 859px) and (orientation: portrait)" srcSet="/img/city-tall.webp" />
          <img src="/img/city.webp" alt="" fetchPriority="high" />
        </picture>
        <canvas ref={canvas} />
      </div>
      <div className="stops">{children}</div>
      <div className="guide" role="group" aria-label="Move through the city">
        <button type="button" aria-label="Previous place" disabled={active === 0} onClick={() => go(active - 1)}><FaArrowUp aria-hidden /></button>
        <span aria-live="polite">{places[active]}</span>
        <button type="button" aria-label="Next place" disabled={active === places.length - 1} onClick={() => go(active + 1)}><FaArrowDown aria-hidden /></button>
      </div>
    </div>
  );
}
