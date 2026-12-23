import SectionLayout from "@/components/atom/SectionLayout";
import SectionTitle from "@/components/atom/SectionTitle";
import Preview from "@/components/section/City/Preview";
import { publications, websites, workList, type Work } from "@/public/data/work";
import { FaFlask, FaLaptopCode, FaUserTie } from "react-icons/fa";
import WorkCard from "./WorkCard";

const sections: [string, React.ReactNode, Work[]][] = [
  ["Websites & Apps", <FaLaptopCode key="i" />, [...websites].reverse()],
  ["Publications & Projects", <FaFlask key="i" />, publications],
  ["I worked as", <FaUserTie key="i" />, workList],
];

export default function Mywork() {
  return (
    <>
      <SectionLayout className="pb-0 lg:pb-0">
        <Preview />
      </SectionLayout>
      {sections.map(([title, icon, list]) => (
        <SectionLayout key={title} className="pb-0 last:pb-16 lg:pb-0">
          <SectionTitle icon={icon}>{title}</SectionTitle>
          <ul className="grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
            {list.map((work) => (
              <WorkCard key={work.title} work={work} />
            ))}
          </ul>
        </SectionLayout>
      ))}
    </>
  );
}
