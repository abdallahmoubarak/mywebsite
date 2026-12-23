"use client";
import { CiDark, CiLight } from "react-icons/ci";
import { useTheme } from "next-themes";

export default function ModeSwitcher() {
  const { setTheme, resolvedTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Switch between light and dark"
      onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
      className="mode-switcher flex h-11 w-11 items-center justify-center rounded-full border border-gray-400 bg-white text-2xl transition-colors hover:bg-gray-200 dark:border-blackgray dark:bg-black dark:hover:bg-blackgray">
      <CiDark className="dark:hidden" />
      <CiLight className="hidden dark:block" />
    </button>
  );
}
