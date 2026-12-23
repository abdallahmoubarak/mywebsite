import Bio from "@/components/section/Bio";
import Brands from "@/components/section/Brands";
import Footer from "@/components/section/Footer";
import Hero from "@/components/section/Hero";
import Portfolios from "@/components/section/Portfolios";
import Preview from "@/components/section/City/Preview";
import SectionLayout from "@/components/atom/SectionLayout";
import TopBar from "@/components/section/TopBar";

export default function Home() {
  return (
    <>
      <TopBar active="Home" />
      <main>
        <Hero />
        <SectionLayout>
          <Preview />
        </SectionLayout>
        <Brands />
        <Bio />
        <Portfolios />
      </main>
      <Footer />
    </>
  );
}
