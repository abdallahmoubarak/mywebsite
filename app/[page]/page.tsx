import About from "@/components/section/About";
import Estimator from "@/components/section/Estimator";
import Footer from "@/components/section/Footer";
import ForYou from "@/components/section/ForYou";
import Mywork from "@/components/section/Mywork";
import TopBar from "@/components/section/TopBar";
import type { Metadata } from "next";

const pages = {
  about: { title: "About Me", text: "Engineer by training, founder by choice.", Content: About },
  mywork: { title: "My Work", text: "Products, client websites, research and the jobs that shaped me.", Content: Mywork },
  foryou: { title: "For You", text: "Books and links I keep going back to.", Content: ForYou },
  estimator: { title: "Estimator", text: "Move the sliders to get a rough price for your project.", Content: Estimator },
};
type Props = { params: { page: keyof typeof pages } };

// Any other address is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(pages).map((page) => ({ page }));
export const generateMetadata = ({ params: { page } }: Props): Metadata => ({
  title: `${pages[page].title} | Abdallah Moubarak`,
  description: pages[page].text,
});

export default function Page({ params: { page } }: Props) {
  const { title, text, Content } = pages[page];
  return (
    <>
      <TopBar active={title} />
      <main className="min-h-screen">
        <div className="mx-auto max-w-7xl px-4 pt-8 lg:px-12 lg:pt-14">
          <h1 className="text-4xl font-bold lg:text-6xl">{title}</h1>
          <p className="pt-3 text-gray-600 dark:text-gray-400 lg:text-xl">{text}</p>
        </div>
        <Content />
      </main>
      <Footer />
    </>
  );
}
