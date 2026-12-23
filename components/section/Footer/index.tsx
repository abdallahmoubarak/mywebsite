import Button from "@/components/atom/Button";
import { calendly, whatsapp } from "@/lib/contact";
import Logo from "@/public/svg/logo";
import { FaCalendarAlt, FaWhatsapp } from "react-icons/fa";
import { MdOutlineMailOutline, MdPhoneIphone } from "react-icons/md";
import SocialMedia from "./SocialMedia";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-100 dark:border-blackgray dark:bg-zinc-800">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-[1fr_auto] md:items-end lg:px-12 lg:py-16">
        <div>
          <h2 className="max-w-[16em] text-3xl font-bold leading-tight lg:text-5xl">
            Want your business to take a great stride? Let&apos;s talk.
          </h2>
          <div className="flex flex-wrap gap-3 pt-8">
            <Button primary title="Contact Me" icon={<FaWhatsapp />} href={whatsapp} />
            <Button title="Book A Slot" icon={<FaCalendarAlt />} href={calendly} />
          </div>
        </div>
        <address className="not-italic">
          <a href="tel:+96170097533" className="flex items-center gap-3 py-2 underline-offset-4 hover:underline">
            <MdPhoneIphone aria-hidden /> +961 7009 7533
          </a>
          <a
            href="mailto:abdallah.moubarak92@gmail.com"
            className="flex items-center gap-3 py-2 underline-offset-4 hover:underline">
            <MdOutlineMailOutline aria-hidden /> abdallah.moubarak92@gmail.com
          </a>
          <SocialMedia />
        </address>
      </div>
      <div className="mx-auto flex max-w-7xl items-center gap-4 border-t border-slate-300 px-4 py-6 text-sm dark:border-blackgray lg:px-12">
        <div className="h-10 w-10">
          <Logo />
        </div>
        © Abdallah Moubarak. All rights reserved since 2015.
      </div>
    </footer>
  );
}
