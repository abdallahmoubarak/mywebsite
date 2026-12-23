import SectionLayout from "@/components/atom/SectionLayout";
import SectionTitle from "@/components/atom/SectionTitle";
import Circles from "@/components/atom/Circles";
import { portfoliosList } from "@/public/data/portfoliosList";
import { FaBriefcase } from "react-icons/fa";

export default function Portfolios() {
  return (
    <SectionLayout>
      <SectionTitle icon={<FaBriefcase />} text="Passionate about learning, applying, and leading.">Portfolios</SectionTitle>
      <Circles folder="myportfolios" list={portfoliosList} className="grid-cols-4" />
    </SectionLayout>
  );
}
