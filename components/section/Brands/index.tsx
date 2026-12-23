import SectionLayout from "@/components/atom/SectionLayout";
import SectionTitle from "@/components/atom/SectionTitle";
import Circles from "@/components/atom/Circles";
import { brandsList } from "@/public/data/brandList";

export default function Brands() {
  return (
    <SectionLayout>
      <SectionTitle text="Every brand means a life of experience.">Brands</SectionTitle>
      <Circles folder="mybrands" list={brandsList} />
    </SectionLayout>
  );
}
