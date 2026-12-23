import Button from "@/components/atom/Button";
import SectionLayout from "@/components/atom/SectionLayout";
import SectionTitle from "@/components/atom/SectionTitle";
import Image from "next/image";
import { FaLightbulb, FaUser } from "react-icons/fa";

export default function Bio() {
  return (
    <div className="bg-slate-100 dark:bg-zinc-800">
      <SectionLayout className="grid items-center gap-8 md:grid-cols-2 lg:gap-16">
        <div>
          <SectionTitle icon={<FaLightbulb />}>Engineer, founder, builder</SectionTitle>
          <p className="pb-8 lg:text-lg">
            I trained in Biomedical Engineering and Healthcare Information Technology, then founded my own startups.
            Today I build full-stack products, with AI and automation where they help, and I manage the projects behind them.
          </p>
          <Button title="More About Me" icon={<FaUser />} href="/about" />
        </div>
        <Image
          src="/img/hands.png"
          alt=""
          width={2000}
          height={782}
          sizes="(max-width: 767px) 100vw, 50vw"
          className="rounded-2xl bg-black p-4"
        />
      </SectionLayout>
    </div>
  );
}
