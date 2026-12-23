import City from "@/components/section/City";
import Footer from "@/components/section/Footer";
import TopBar from "@/components/section/TopBar";
import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./city.css";

const nunito = Nunito({ weight: ["400", "700"], subsets: ["latin"] });
const title = "A smart city, built from the bottom up | Abdallah Moubarak";
const description = "Warshe is a smart city platform that starts with the water on one roof and grows street by street. Walk through it in 3D.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images: ["https://www.abdallah.mobi/img/city-share.jpg"] },
  twitter: { card: "summary_large_image" },
};

/** Always dark: the city goes from dusk to night. */
export default function Page() {
  return (
    <div className={`city-page dark bg-black text-white ${nunito.className}`}>
      <TopBar active="Smart City" />
      <City />
      <Footer />
    </div>
  );
}
