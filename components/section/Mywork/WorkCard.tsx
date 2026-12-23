import type { Work } from "@/public/data/work";
import Image from "next/image";
import { FaCalendarAlt, FaChevronDown, FaExternalLinkAlt, FaFilePdf, FaInfoCircle } from "react-icons/fa";

export default function WorkCard({ work }: { work: Work }) {
  const pdf = work.link?.includes("drive.google.com");
  return (
    <li className="flex gap-4 rounded-2xl border border-gray-300 bg-white p-4 dark:border-blackgray dark:bg-transparent lg:gap-5 lg:p-5">
      <Image
        src={`/img/mywork/${work.img}.png`}
        alt=""
        width={80}
        height={80}
        className="h-16 w-16 flex-none rounded-full border border-gray-300 bg-white object-contain lg:h-20 lg:w-20"
      />
      <div className="min-w-0 flex-1">
        <h3 className="text-lg font-bold leading-snug">{work.title}</h3>
        {work.date && (
          <p className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <FaCalendarAlt aria-hidden className="flex-none" /> {work.date}
          </p>
        )}
        {work.body && <p className="pt-2">{work.body}</p>}
        {(work.list || work.dImg) && (
          <details className="group pt-2">
            <summary className="flex cursor-pointer list-none items-center gap-2 py-2 font-bold [&::-webkit-details-marker]:hidden">
              <FaInfoCircle aria-hidden /> Details
              <FaChevronDown aria-hidden className="text-sm transition-transform group-open:rotate-180" />
            </summary>
            {work.list && (
              <ul className="list-disc space-y-1 pl-5">
                {work.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {work.dImg && (
              <Image src={`/img/mywork/${work.dImg}.png`} alt={`${work.title}: document`} width={800} height={1500} className="h-auto w-full" />
            )}
          </details>
        )}
        {work.link && (
          <a href={work.link} className="inline-flex items-center gap-2 py-3 font-bold underline underline-offset-4">
            {pdf ? "Read the PDF" : "Visit the website"}
            <span className="sr-only">: {work.title}</span>
            {pdf ? <FaFilePdf aria-hidden /> : <FaExternalLinkAlt aria-hidden className="text-sm" />}
          </a>
        )}
      </div>
    </li>
  );
}
