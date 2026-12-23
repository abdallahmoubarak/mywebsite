import SectionLayout from "@/components/atom/SectionLayout";
import SectionTitle from "@/components/atom/SectionTitle";
import { books, libraryCategory, libraryList, links } from "@/public/data/foryou";
import Image from "next/image";
import {
  FaBook, FaBriefcase, FaCalculator, FaChevronDown, FaCode, FaFolder, FaHeartbeat, FaLink, FaMicrochip,
  FaRegFileAlt, FaServer, FaStethoscope, FaWaveSquare, FaXRay,
} from "react-icons/fa";

const categoryIcons: Record<string, typeof FaBook> = {
  "Biomedical Books": FaHeartbeat,
  "Electronic & Electrical circuits": FaMicrochip,
  "Signal Processing": FaWaveSquare,
  "Computer & Programming": FaCode,
  "Medical Books": FaStethoscope,
  "Math & Statistics": FaCalculator,
  "Management Books": FaBriefcase,
  "IT Books": FaServer,
  "Imaging & Image processing": FaXRay,
};

export default function ForYou() {
  return (
    <>
      <SectionLayout className="pb-0 lg:pb-0">
        <SectionTitle icon={<FaBook />}>Important books</SectionTitle>
        <ul className="flex flex-wrap gap-6">
          {books.map((book) => (
            <li key={book.name} className="w-36 lg:w-48">
              <a href={book.link} className="group block">
                <Image
                  src={`/img/foryou/${book.img}`}
                  alt=""
                  width={192}
                  height={256}
                  className="aspect-[3/4] w-full rounded-xl border border-gray-300 object-cover dark:border-blackgray"
                />
                <span className="block pt-3 font-bold underline-offset-4 group-hover:underline">{book.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </SectionLayout>
      <SectionLayout className="pb-0 lg:pb-0">
        <SectionTitle icon={<FaFolder />}>Library</SectionTitle>
        <div className="divide-y divide-gray-300 border-y border-gray-300 dark:divide-blackgray dark:border-blackgray">
          {libraryCategory.map((category) => {
            const files = libraryList.filter((file) => file.category === category);
            const Icon = categoryIcons[category] ?? FaBook;
            return (
              <details key={category} className="group">
                <summary className="flex cursor-pointer list-none items-center gap-4 py-4 text-lg lg:text-xl [&::-webkit-details-marker]:hidden">
                  <Icon aria-hidden className="flex-none text-xl" />
                  <span className="flex-1 group-open:font-bold">{category}</span>
                  <span className="text-base text-gray-600 dark:text-gray-400">{files.length}</span>
                  <FaChevronDown aria-hidden className="text-sm transition-transform group-open:rotate-180" />
                </summary>
                <ul className="pb-4 md:columns-2 md:gap-12">
                  {files.map((file) => (
                    <li key={file.link} className="break-inside-avoid">
                      <a href={file.link} className="flex gap-3 py-2 underline-offset-4 hover:underline">
                        <FaRegFileAlt aria-hidden className="mt-1 flex-none text-gray-600 dark:text-gray-400" />
                        {file.Title}
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            );
          })}
        </div>
      </SectionLayout>
      <SectionLayout>
        <SectionTitle icon={<FaLink />}>Links</SectionTitle>
        <ul className="flex flex-wrap gap-6">
          {links.map((link) => (
            <li key={link.name} className="w-36 lg:w-48">
              <a href={link.link} className="group block">
                <Image
                  src={`/img/foryou/${link.img}`}
                  alt=""
                  width={192}
                  height={192}
                  className="aspect-square w-full rounded-xl border border-gray-300 bg-white object-contain p-2"
                />
                <span className="block pt-3 font-bold underline-offset-4 group-hover:underline">{link.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </SectionLayout>
    </>
  );
}
