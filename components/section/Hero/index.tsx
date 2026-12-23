"use client";
import Button from "@/components/atom/Button";
import { calendly, whatsapp } from "@/lib/contact";
import Image from "next/image";
import { useState } from "react";
import { FaDownload } from "react-icons/fa";

export default function Hero() {
  // Each theme has its own portrait. A tap on the photo shows the other one.
  const [swapped, setSwapped] = useState(false);

  return (
    <section className="mx-auto max-w-7xl px-4 md:grid md:grid-cols-[58fr_42fr] md:grid-rows-2 md:pt-6 lg:px-12">
      <div className="pt-3 text-center md:self-end md:pt-0 md:text-left">
        <h1 className="whitespace-nowrap text-[calc(.4rem+7.3vw)] font-bold leading-tight md:text-5xl lg:text-6xl xl:text-7xl">
          Abdallah Moubarak
        </h1>
        <p className="text-[calc(.7rem+1.2vw)] tracking-wide md:text-xl lg:text-3xl">
          Business & Information Systems Developer
        </p>
      </div>
      {/* On phones the portrait fills the rest of the first screen and fades out behind the buttons. */}
      <div
        onClick={() => setSwapped(!swapped)}
        className="relative mx-auto mt-4 h-[calc(100svh-11.5rem)] max-h-[150vw] min-h-[22rem] max-w-md md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0 md:h-auto md:max-h-none md:max-w-none">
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
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-offwhite from-25% to-transparent dark:from-black md:hidden" />
      </div>
      <div className="relative -mt-20 md:mt-0">
        <p className="hidden max-w-lg pt-6 text-gray-600 dark:text-gray-300 md:block lg:text-xl">
          I build apps, business systems and connected devices, from the first idea to daily use.
        </p>
        <div className="mx-auto flex max-w-md gap-3 md:mx-0 md:max-w-none md:pt-10">
          <Button primary title="Contact Me" href={whatsapp} className="flex-1 px-3 md:flex-none md:px-10" />
          <Button title="Book A Slot" href={calendly} className="flex-1 px-3 md:flex-none md:px-10" />
          <a
            href="/data/AbdallahMoubarak.vcf"
            aria-label="Save Contact"
            title="Save Contact"
            className="flex h-12 w-12 flex-none items-center justify-center gap-3 whitespace-nowrap rounded-full border border-black transition-colors hover:bg-black hover:text-white dark:border-white dark:hover:bg-white dark:hover:text-black lg:w-auto lg:px-6">
            <FaDownload aria-hidden />
            <span className="hidden font-bold lg:inline">Save Contact</span>
          </a>
        </div>
      </div>
    </section>
  );
}
