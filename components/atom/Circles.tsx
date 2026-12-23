import { cn } from "@/lib/utils";
import Image from "next/image";

/** Round logos with their names. Entries without a url are not links. */
export default function Circles({
  folder,
  list,
  className,
}: {
  folder: string;
  list: { img: string; name: string; url?: string }[];
  className?: string;
}) {
  return (
    <ul className={cn("grid grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-4 lg:grid-cols-9", className)}>
      {list.map(({ img, name, url }) => {
        const content = (
          <>
            <Image
              src={`/img/${folder}/${img}.png`}
              alt=""
              height={128}
              width={128}
              className="mx-auto aspect-square w-full max-w-[6rem] rounded-full border border-gray-300 bg-white object-contain p-1 transition-transform group-hover:scale-105 motion-reduce:transition-none lg:max-w-[7rem]"
            />
            <span className="block pt-3 text-center text-sm underline-offset-4 group-hover:underline">{name}</span>
          </>
        );
        return <li key={name}>{url ? <a href={url} className="group block">{content}</a> : content}</li>;
      })}
    </ul>
  );
}
