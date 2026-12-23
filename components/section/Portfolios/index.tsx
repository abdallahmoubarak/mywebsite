import SectionLayout from "@/components/atom/SectionLayout";
import SectionTitle from "@/components/atom/SectionTitle";
import Circles from "@/components/atom/Circles";
import { portfoliosList } from "@/public/data/portfoliosList";

export default function Portfolios() {
  return (
    <SectionLayout>
      <SectionTitle text="Passionate about learning, applying, and leading.">Portfolios</SectionTitle>
      <Circles folder="myportfolios" list={portfoliosList} className="grid-cols-4" />
    </SectionLayout>
  );
}
