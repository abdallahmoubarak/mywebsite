import { describe, type Service } from "@/lib/estimate";
import { FaMinus, FaPlus } from "react-icons/fa";

const round =
  "flex h-11 w-11 flex-none items-center justify-center rounded-full border border-gray-400 bg-white transition-colors enabled:hover:bg-black enabled:hover:text-white disabled:opacity-40 dark:bg-black dark:enabled:hover:bg-white dark:enabled:hover:text-black";

/** Plus and minus buttons around the quantity of one service. */
export default function Stepper({
  service,
  value,
  onChange,
}: {
  service: Service;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div role="group" aria-label={service.title} className="flex items-center gap-2">
      <button type="button" aria-label="Fewer" disabled={value <= 1} onClick={() => onChange(value - 1)} className={round}>
        <FaMinus aria-hidden />
      </button>
      <span aria-live="polite" className="min-w-[8.5rem] text-center font-bold tabular-nums">
        {describe(service, value)}
      </span>
      <button type="button" aria-label="More" disabled={value >= service.max} onClick={() => onChange(value + 1)} className={round}>
        <FaPlus aria-hidden />
      </button>
    </div>
  );
}
