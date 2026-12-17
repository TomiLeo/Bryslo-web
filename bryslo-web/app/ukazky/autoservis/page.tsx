import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Cog, Disc3, Gauge, Plus, Wrench } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";

export const metadata = {
  ...pageMetadata("/ukazky/autoservis", "Ukázka webu autoservisu | Bryslo", "Ukázkový koncept pro fiktivní autoservis Motor Point."),
  robots: { index: false },
};

const garageServices = [
  { title: "Diagnostika", icon: Gauge, text: "Svítí kontrolka motoru? Načteme paměť závad a vysvětlíme vám, co je potřeba opravit." },
  { title: "Servis brzd", icon: Disc3, text: "Zkontrolujeme kotouče, destičky i brzdovou kapalinu. Před výměnou se domluvíme na ceně." },
  { title: "Údržba vozu", icon: Wrench, text: "Vyměníme olej a filtry podle servisního plánu. Stačí nám značka, model a aktuální nájezd." },
];

export default function Garage() {
  return (
    <main className="min-h-screen bg-stone-100 text-zinc-950">
      <div className="bg-zinc-950 text-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-2 py-4 text-sm">
          <Link href="/#portfolio" className="flex items-center gap-2 hover:underline"><ArrowLeft size={16}/> Zpět na Bryslo</Link>
          <span className="text-zinc-300">Ukázka fiktivního autoservisu</span>
        </div>
      </div>
      <section className="relative isolate bg-black text-white">
        <Image src="/autoservis.webp" fill preload sizes="100vw" className="-z-20 object-cover object-[center_43%]" alt="Mechanik u otevřené kapoty v dílně" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-black/95 via-black/55 to-black/10"/>
        <div className="wrap py-10 md:py-14">
          <div className="flex items-center gap-2 text-xl font-black italic">
            <Cog className="text-amber-400" /> MOTOR <span className="text-amber-400">POINT</span>
          </div>
          <h1 className="mt-16 text-6xl leading-none font-extrabold tracking-tighter md:text-8xl">
            Váš servis<br/>ve Zlíně<span className="text-amber-400">.</span>
          </h1>
          <p className="mt-5 text-lg font-medium">Pondělí až pátek · 7.00–17.00</p>
          <a href="#sluzby" className="mt-8 inline-flex items-center gap-3 rounded-lg bg-amber-400 px-5 py-4 font-bold text-black hover:bg-amber-300">
            Vybrat službu <ArrowUpRight size={19}/>
          </a>
        </div>
      </section>
      <section id="sluzby" className="wrap grid gap-x-8 py-8 md:grid-cols-3">
        {garageServices.map(({ title, icon: Icon, text }) => (
          <details key={title} className="group border-b border-black/20 py-5">
            <summary className="flex items-center gap-3 text-xl font-bold">
              <Icon/> {title} <Plus className="ml-auto group-open:rotate-45" />
            </summary>
            <p className="mt-4 max-w-prose leading-relaxed">{text}</p>
          </details>
        ))}
      </section>
      <div className="wrap pb-12">
        <Link className="primary" href="/#kontakt">Chci podobný web <ArrowUpRight size={18}/></Link>
      </div>
    </main>
  );
}
