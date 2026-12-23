import Circles from "@/components/atom/Circles";
import SectionLayout from "@/components/atom/SectionLayout";
import SectionTitle from "@/components/atom/SectionTitle";
import { portfoliosList } from "@/public/data/portfoliosList";
import Image from "next/image";
import { FaBriefcase, FaTools } from "react-icons/fa";

export default function About() {
  return (
    <>
      <SectionLayout className="grid gap-8 md:grid-cols-2 lg:gap-16">
        <picture className="md:sticky md:top-24 md:self-start">
          <source media="(prefers-reduced-motion: reduce)" srcSet="/img/network-still.webp" />
          <img src="/img/network.webp" alt="" width={777} height={437} className="w-full rounded-2xl" />
        </picture>
        <div className="space-y-5 lg:text-lg">
          {paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </SectionLayout>
      <div className="bg-slate-100 dark:bg-zinc-800">
        <SectionLayout>
          <SectionTitle icon={<FaTools />} text="And much more.">I use</SectionTitle>
          <div className="grid grid-cols-5 gap-3 sm:grid-cols-8 lg:grid-cols-[repeat(16,minmax(0,1fr))]">
            {Array.from({ length: 32 }, (_, i) => (
              <Image
                key={i}
                src={`/img/iuse/${i}.png`}
                alt=""
                width={96}
                height={96}
                className="aspect-square w-full rounded-full border border-gray-300 bg-white object-contain p-2"
              />
            ))}
          </div>
        </SectionLayout>
      </div>
      <SectionLayout>
        <SectionTitle icon={<FaBriefcase />}>Portfolios</SectionTitle>
        <Circles folder="myportfolios" list={portfoliosList} />
      </SectionLayout>
    </>
  );
}

const paragraphs = [
  "I am Abdallah Moubarak, a Lebanese national, deeply rooted in academia with a robust academic background in Biomedical Engineering and a Master's degree in Healthcare Information Technology. My unwavering passion lies in the realm of design and innovation, where I excel in crafting solutions that drive meaningful impact.",
  "My professional expertise spans programming, UI design, and web development, but it extends far beyond technical prowess. I am well-versed in project management, branding, and business analysis, offering a holistic approach to problem-solving.",
  "I am resolutely committed to continuous growth, currently pursuing an MBA to further refine my business acumen. My ultimate aspiration is to leverage my extensive skill set and experience to catalyze innovation within dynamic organizations. My ability to navigate complex challenges and drive results, coupled with my knack for creative thinking, positions me as a catalyst for business success.",
  "Collaborating with me means accessing a reservoir of innovative ideas and a strong commitment to results. By combining my technical expertise with my strategic vision, I'm dedicated to bringing businesses to new heights of success. I invite you to reach out to me on social media or WhatsApp to explore how we can embark on transformative projects and chart a course to prosperity. Together, we can turn your vision into reality and propel your business towards unprecedented success.",
];
