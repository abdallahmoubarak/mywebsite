import City from "@/components/section/City";
import Footer from "@/components/section/Footer";
import TopBar from "@/components/section/TopBar";
import type { Metadata } from "next";
import "./city.css";

const title = "A smart city, built from the bottom up | Abdallah Moubarak";
const description = "Water Monster is the sensor on the roof. Warshe is the smart city platform that connects it to the street and the stores. Walk through it in 3D.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images: ["https://www.abdallah.mobi/img/city-share.jpg"] },
  twitter: { card: "summary_large_image" },
};

/** Always dark: the city goes from dusk to night. */
export default function Page() {
  return (
    <div className="city-page dark bg-black text-white">
      <TopBar active="Smart City" />
      <main>
        <City />
      </main>
      <Footer />
    </div>
  );
}
