import { cn } from "@/lib/utils";
import { ButtonProps } from "@/types/Button.type";

export default function Button({ title, href, primary, icon, className }: ButtonProps) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-black px-6 text-base font-bold transition-colors dark:border-white",
        primary
          ? "bg-black text-white hover:bg-blackgray dark:bg-white dark:text-black dark:hover:bg-gray-300"
          : "bg-white hover:bg-black hover:text-white dark:bg-black dark:hover:bg-white dark:hover:text-black",
        className,
      )}>
      {icon && <span aria-hidden className="flex-none text-lg">{icon}</span>}
      {title}
    </a>
  );
}
