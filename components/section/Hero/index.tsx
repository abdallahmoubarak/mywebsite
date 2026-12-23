"use client";
import Button from "@/components/atom/Button";
import { calendly, whatsapp } from "@/lib/contact";
import Image from "next/image";
import { useState } from "react";
import { FaCalendarAlt, FaDownload, FaWhatsapp } from "react-icons/fa";

export default function Hero() {
  // Each theme has its own portrait. A tap on the photo shows the other one.
  const [swapped, setSwapped] = useState(false);

  return (
    <section className="mx-auto max-w-7xl px-4 md:grid md:grid-cols-[58fr_42fr] md:grid-rows-2 md:pt-6 lg:px-12">
      {/* On phones the portrait stands on the line above the name. A soft studio light sits behind it. */}
      <div
        onClick={() => setSwapped(!swapped)}
        className="mx-auto mt-2 relative isolate before:absolute before:-inset-x-4 before:-top-2 before:bottom-0 before:-z-10 before:bg-[radial-gradient(closest-side_at_50%_40%,#cfccd8,#dcd9e3_35%,#ebe9f0_70%,transparent)] dark:before:bg-[radial-gradient(closest-side_at_50%_40%,#858585,#5c5c5c_35%,#333_70%,transparent)] md:before:-top-6 lg:before:-inset-x-12 h-[calc(100svh-15.5rem)] max-h-[150vw] min-h-[18rem] max-w-md md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0 md:h-auto md:max-h-none md:max-w-none">
        <Image
          alt="Portrait of Abdallah Moubarak"
          src="/img/hero-dark.png"
          width={991}
          height={1499}
          priority
          sizes="(max-width: 767px) 100vw, 42vw"
          className={`h-full w-full object-cover object-top md:h-auto ${swapped ? "dark:hidden" : "hidden dark:block"}`}
        />
        <Image
          alt="Portrait of Abdallah Moubarak"
          src="/img/hero.png"
          width={991}
          height={1499}
          sizes="(max-width: 767px) 100vw, 42vw"
          className={`h-full w-full object-cover object-top md:h-auto ${swapped ? "hidden dark:block" : "dark:hidden"}`}
        />
      </div>
      <div className="relative mx-auto max-w-md border-y border-black py-3 text-center dark:border-white md:mx-0 md:max-w-none md:self-end md:border-0 md:py-0 md:text-left">
        <h1 className="whitespace-nowrap text-[calc(.4rem+7.3vw)] font-bold leading-tight md:text-5xl lg:text-6xl xl:text-7xl">
          Abdallah Moubarak
        </h1>
        <p className="text-[calc(.7rem+1.2vw)] tracking-wide md:text-xl lg:text-3xl">
          Business & Information Systems Developer
        </p>
      </div>
      <div className="mt-4 md:mt-0">
        <p className="hidden max-w-lg pt-6 text-gray-600 dark:text-gray-300 md:block lg:text-xl">
          I build apps, business systems and connected devices, from the first idea to daily use.
        </p>
        <div className="mx-auto flex max-w-md gap-3 md:mx-0 md:max-w-none md:pt-10">
          <Button primary title="Contact Me" icon={<FaWhatsapp />} href={whatsapp} className="flex-1 px-2 max-[374px]:[&>span]:hidden md:flex-none md:px-10" />
          <Button title="Book A Slot" icon={<FaCalendarAlt />} href={calendly} className="flex-1 px-2 max-[374px]:[&>span]:hidden md:flex-none md:px-10" />
          <a
            href="/data/AbdallahMoubarak.vcf"
            aria-label="Save Contact"
            title="Save Contact"
            className="flex h-12 w-12 flex-none items-center justify-center gap-3 whitespace-nowrap rounded-full border border-black bg-white transition-colors hover:bg-black hover:text-white dark:border-white dark:bg-black dark:hover:bg-white dark:hover:text-black lg:w-auto lg:px-6">
            <FaDownload aria-hidden />
            <span className="hidden font-bold lg:inline">Save Contact</span>
          </a>
        </div>
      </div>
    </section>
  );
}
