import Button from "@/components/atom/Button";
import SectionLayout from "@/components/atom/SectionLayout";
import SectionTitle from "@/components/atom/SectionTitle";
import { places } from "@/lib/city/places";
import Link from "next/link";
import CityStage from "./CityStage";

const whatsapp = "https://wa.me/96170097533";

export default function City() {
  return (
    <>
      <CityStage places={["The city", ...places.map((p) => p.place), "The city at night"]}>
        <section className="stop hero" data-stop>
          <div className="view">
            <h1>A smart city, built from the bottom up</h1>
            <p>Warshe is the platform I am building. It starts with the water on one roof, then grows street by street.</p>
          </div>
        </section>
        {places.map((p) => (
          <section key={p.slug} className="stop" data-stop>
            <div className="view">
              <article className="card">
                <h2>{p.name}</h2>
                <p>{p.line}</p>
                <a href={`#${p.slug}`}>
                  What I built<span className="sr-only">: {p.name}</span>
                </a>
              </article>
            </div>
          </section>
        ))}
        <section className="stop" data-stop>
          <div className="view">
            <h2 className="finale">One roof at a time, the whole city comes on</h2>
            <div className="flex flex-wrap gap-4 max-w-md">
              <Link className="flex-auto flex" href={whatsapp}>
                <Button title="Contact Me" />
              </Link>
              <Link className="flex-auto flex" href="https://calendly.com/abdallah-moubarak/business">
                <Button title="Book A Slot" toggle={true} />
              </Link>
            </div>
          </div>
        </section>
      </CityStage>

      <SectionLayout>
        <SectionTitle>What runs in this city</SectionTitle>
        <div className="grid gap-4 py-4 md:grid-cols-2">
          {places.map((p) => (
            <article key={p.slug} id={p.slug} className="scroll-mt-24 rounded-xl border border-blackgray p-4 md:p-6 md:text-lg first:md:col-span-2">
              <h2 className="text-xl lg:text-2xl font-bold">{p.name}</h2>
              <p className="py-3 max-w-prose">{p.about}</p>
              <ul className="list-disc pl-5 space-y-1 max-w-prose">
                {p.built.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {p.url && (
                <a className="inline-block pt-4 underline underline-offset-4" href={p.url}>
                  Visit the website<span className="sr-only">: {p.name}</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </SectionLayout>
    </>
  );
}
