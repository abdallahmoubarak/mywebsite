import SectionLayout from "@/components/atom/SectionLayout";
import SectionTitle from "@/components/atom/SectionTitle";
import Preview from "@/components/section/City/Preview";
import { publications, websites, workList, type Work } from "@/public/data/work";
import WorkCard from "./WorkCard";

const sections: [string, Work[]][] = [
  ["Websites & Apps", [...websites].reverse()],
  ["Publications & Projects", publications],
  ["I worked as", workList],
];

export default function Mywork() {
  return (
    <>
      <SectionLayout className="pb-0 lg:pb-0">
        <Preview />
      </SectionLayout>
      {sections.map(([title, list]) => (
        <SectionLayout key={title} className="pb-0 last:pb-16 lg:pb-0">
          <SectionTitle>{title}</SectionTitle>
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
