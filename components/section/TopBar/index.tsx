import Link from "next/link";
import Logo from "@/public/svg/logo";
import ModeSwitcher from "@/components/atom/ModeSwitcher";
import { FaBriefcase, FaCalculator, FaCity, FaGift, FaHome, FaUser } from "react-icons/fa";
import Menu from "./Menu";

export default function TopBar({ active }: { active: string }) {
  return (
    <header className="sticky top-0 z-20 whitespace-nowrap bg-offwhite/85 backdrop-blur-xl dark:bg-black/85">
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between px-4 lg:px-12">
        <Menu active={active} navItems={navItems} />
        <Link href="/" aria-label="Abdallah Moubarak, home" className="h-11 w-11">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-5 md:flex lg:gap-6 xl:gap-10 lg:text-lg">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              aria-current={item.name === active ? "page" : undefined}
              className={`flex items-center gap-2 border-b-2 py-2 transition-colors ${
                item.name === active
                  ? "border-current font-bold"
                  : "border-transparent hover:border-gray-400"
              }`}>
              <span aria-hidden className="hidden text-base lg:block">{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </nav>
        <ModeSwitcher />
      </div>
    </header>
  );
}

const navItems = [
  { path: "/", name: "Home", icon: <FaHome /> },
  { path: "/about", name: "About Me", icon: <FaUser /> },
  { path: "/mywork", name: "My Work", icon: <FaBriefcase /> },
  { path: "/city", name: "Smart City", icon: <FaCity /> },
  { path: "/foryou", name: "For You", icon: <FaGift /> },
  { path: "/estimator", name: "Estimator", icon: <FaCalculator /> },
];
