import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export default function Preview() {
  return (
    <Link
      href="/city"
      className="group relative block overflow-hidden rounded-3xl bg-gradient-to-b from-black via-[#35393c] to-[#a07c63] text-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img/city.webp"
        alt=""
        loading="lazy"
        width={1600}
        height={1000}
        className="ml-auto w-full transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none md:w-[85%]"
      />
      <div className="p-6 md:absolute md:inset-0 md:flex md:flex-col md:items-start md:justify-center md:bg-gradient-to-r md:from-black/90 md:to-transparent md:to-60% md:p-12">
        <h2 className="max-w-[12em] text-2xl font-bold leading-tight md:text-4xl lg:text-5xl">
          A smart city, built from the bottom up
        </h2>
        <p className="max-w-sm py-4 md:max-w-[15rem] lg:max-w-sm lg:text-lg">
          Water Monster is the sensor on the roof. Warshe is the platform that connects the city. See it in 3D.
        </p>
        <span className="inline-flex items-center gap-3 font-bold underline underline-offset-8">
          Enter the city
          <FaArrowRight aria-hidden className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
