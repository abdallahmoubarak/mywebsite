import Button from "@/components/atom/Button";
import SectionLayout from "@/components/atom/SectionLayout";
import SectionTitle from "@/components/atom/SectionTitle";
import { places } from "@/lib/city/places";
import { calendly, whatsapp } from "@/lib/contact";
import {
  FaArrowDown, FaCalendarAlt, FaCheck, FaCity, FaExternalLinkAlt, FaStore, FaTint, FaTruck, FaUmbrellaBeach, FaUtensils, FaWhatsapp,
} from "react-icons/fa";
import CityStage from "./CityStage";

const icons: Record<string, typeof FaCity> = {
  roof: FaTint,
  street: FaStore,
  road: FaTruck,
  restaurant: FaUtensils,
  coast: FaUmbrellaBeach,
};

function Name({ slug, name }: { slug: string; name: string }) {
  const Icon = icons[slug] ?? FaCity;
  return (
    <span className="flex items-center gap-3">
      <Icon aria-hidden className="flex-none text-[0.9em]" />
      {name}
    </span>
  );
}

export default function City() {
  return (
    <>
      <CityStage places={["The city", ...places.map((p) => p.place), "The city at night"]}>
        <section className="stop hero" data-stop>
          <div className="view">
            <h1>A smart city, built from the bottom up</h1>
            <p>Water Monster is the sensor on the roof. Warshe is the platform that connects it to the street, the stores and the city.</p>
          </div>
        </section>
        {places.map((p) => (
          <section key={p.slug} className="stop" data-stop>
            <div className="view">
              <article className="card">
                <h2><Name {...p} /></h2>
                <p>{p.line}</p>
                <a href={`#${p.slug}`} className="inline-flex items-center gap-2">
                  What I built<span className="sr-only">: {p.name}</span>
                  <FaArrowDown aria-hidden className="text-sm" />
                </a>
              </article>
            </div>
          </section>
        ))}
        <section className="stop" data-stop>
          <div className="view">
            <h2 className="finale">One roof at a time, the whole city comes on</h2>
            <div className="flex flex-wrap gap-4 max-w-md">
              <Button primary title="Contact Me" icon={<FaWhatsapp />} href={whatsapp} />
              <Button title="Book A Slot" icon={<FaCalendarAlt />} href={calendly} />
            </div>
          </div>
        </section>
      </CityStage>

      <SectionLayout>
        <SectionTitle icon={<FaCity />}>What runs in this city</SectionTitle>
        <div className="grid gap-4 py-4 md:grid-cols-2">
          {places.map((p) => (
            <article key={p.slug} id={p.slug} className="scroll-mt-24 rounded-xl border border-blackgray p-4 md:p-6 md:text-lg first:md:col-span-2">
              <h3 className="text-xl lg:text-2xl font-bold"><Name {...p} /></h3>
              <p className="py-3 max-w-prose">{p.about}</p>
              <ul className="space-y-1 max-w-prose">
                {p.built.map((item) => (
                  <li key={item} className="flex gap-3">
                    <FaCheck aria-hidden className="mt-1.5 flex-none text-sm" />
                    {item}
                  </li>
                ))}
              </ul>
              {p.url && (
                <a className="inline-flex items-center gap-2 pt-4 underline underline-offset-4" href={p.url}>
                  Visit the website<span className="sr-only">: {p.name}</span>
                  <FaExternalLinkAlt aria-hidden className="text-sm" />
                </a>
              )}
            </article>
          ))}
        </div>
      </SectionLayout>
    </>
  );
}
