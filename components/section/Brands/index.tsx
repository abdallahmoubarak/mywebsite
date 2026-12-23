import SectionLayout from "@/components/atom/SectionLayout";
import SectionTitle from "@/components/atom/SectionTitle";
import Circles from "@/components/atom/Circles";
import { brandsList } from "@/public/data/brandList";
import { FaTags } from "react-icons/fa";

export default function Brands() {
  return (
    <SectionLayout>
      <SectionTitle icon={<FaTags />} text="Every brand means a life of experience.">Brands</SectionTitle>
      <Circles folder="mybrands" list={brandsList} />
    </SectionLayout>
  );
}
