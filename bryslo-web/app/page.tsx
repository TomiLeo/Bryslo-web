import { ArrowRight, Check, Mail, MapPin, Phone, Plus } from "lucide-react";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Navbar from "@/components/Navbar";
import PortfolioSection from "@/components/PortfolioSection";
import { COMPANY } from "@/lib/company";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/",
  "Weby pro lokální firmy a živnostníky | Bryslo",
  "Tomáš Brychta ze Zlínského kraje. Vytvořím vám jednostránkový web se službami, fotkami a snadným kontaktem. Úvodní návrh zdarma, spolupráce po celé ČR.",
);

const steps = [
  ["Úvodní návrh zdarma", "Během krátkého hovoru probereme vaše služby a zákazníky. Připravím první grafický návrh a rozpočet. Pak se rozhodnete, jestli do toho půjdeme."],
  ["Tvorba a připomínky", "Po schválení nabídky zpracuji obsah a pošlu vám odkaz na náhled. Projdete si ho v mobilu i na počítači a doladíme detaily."],
  ["Spuštění a předání", "Ověříme odkazy i doručení poptávky. Připojím doménu, předám vám kód i obsah a ukážu, jak řešit další úpravy."],
];

const questions = [
  ["Co si mám připravit?", "Na první rozhovor stačí vědět, co nabízíte a jak vás mají zákazníci kontaktovat. Pokud máte logo, fotky nebo starý web, ukážete mi je. V nabídce si upřesníme, kdo připraví zbývající podklady."],
  ["Jak dlouho tvorba trvá?", "U jednoduchého webu počítejte obvykle se 7 až 14 dny od schválení zadání a dodání podkladů. Termín si domluvíme předem podle rozsahu práce."],
  ["Můžu si nechat svou doménu?", "Ano. Budeme potřebovat přístup k nastavení domény. Při připojení webu zkontrolujeme i nastavení vaší firemní pošty."],
  ["Co když budu chtít změnit služby nebo ceník?", "Stačí mi napsat, co chcete upravit. Předem vám řeknu, co pokryje domluvená správa a kolik by stály další změny."],
  ["Co uděláte pro viditelnost na Googlu?", "Připravím názvy a popisy stránek, přehledné nadpisy a mapu webu pro vyhledávače. Umístění ovlivňuje i vaše lokalita, konkurence a obsah firemního profilu."],
];

export default function Home() {
  return (
    <>
      <a href="#obsah" className="sr-only z-50 bg-white text-black focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:p-3">
        Přejít na obsah
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Tvorba webů pro lokální firmy a živnostníky",
          url: COMPANY.url,
          areaServed: "Česká republika",
          provider: {
            "@type": "Person",
            name: "Tomáš Brychta",
            email: COMPANY.email,
            telephone: COMPANY.phone,
            brand: { "@type": "Brand", name: COMPANY.name },
          },
        }) }}
      />
      <Navbar />
      <main id="obsah">
        <section className="hero">
          <div className="wrap flex flex-col items-center py-14 text-center sm:py-20 lg:py-24">
            <p className="eyebrow">Pro lokální firmy a živnostníky</p>
            <h1 className="max-w-5xl text-[clamp(2.4rem,5.7vw,5.25rem)] leading-[1.05] font-bold tracking-[-.05em] text-balance">
              Web, ze kterého vám<br className="hidden sm:block" />{" "}
              zákazníci <span className="bg-linear-to-r from-rose-500 to-rose-300 bg-clip-text text-transparent">snadno zavolají.</span>
            </h1>
            <p className="copy mt-6 max-w-2xl text-lg sm:text-xl">
              Vytvořím vám přehledný web, kde lidé najdou služby, otevírací dobu
              i cestu k vám. Z mobilu rovnou zavolají nebo pošlou poptávku.
            </p>
            <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:flex-row">
              <a className="primary" href="#kontakt">Poptat web <ArrowRight size={18}/></a>
              <a className="secondary" href="#portfolio">Prohlédnout ukázky</a>
            </div>
            <p className="mt-5 flex max-w-lg items-start gap-2 text-sm leading-relaxed text-balance text-zinc-300">
              <Check className="mt-0.5 shrink-0 text-rose-400" size={18}/>
              Po krátkém hovoru dostanete zdarma první grafický návrh a rozpočet. Pak se rozhodnete, jestli spolu budeme pokračovat.
            </p>
          </div>
        </section>

        <PortfolioSection />

        <section className="section" id="vyhody">
          <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-18">
            <div>
              <p className="eyebrow">Služby a cena</p>
              <h2 className="heading">Kolik stojí web a jeho provoz?</h2>
              <p className="copy mt-5 max-w-lg">
                Cenu spočítám podle rozsahu webu, dostupných podkladů a funkcí, které potřebujete. Předem se dozvíte, kolik zaplatíte jednorázově za tvorbu webu a kolik každý rok za jeho provoz.
              </p>
              <a className="mt-6 inline-flex items-center gap-2 font-semibold text-rose-300 hover:underline" href="#kontakt">
                Získat cenovou nabídku <ArrowRight size={18} />
              </a>
            </div>
            <div className="divide-y divide-white/15">
              {[
                ["Tvorba webu", "Jednorázově", "Návrh a vytvoření stránky pro mobil i počítač, přehled služeb, telefon, poptávkový formulář, základní nastavení pro vyhledávače a spuštění na doméně."],
                ["Provoz a správa", "Ročně", "Doména, hosting a technická údržba za pevný roční poplatek. Změnila se vám otevírací doba nebo ceník? Stačí mi napsat. Úpravy, které máme domluvené v rámci správy, udělám za vás. V nabídce přesně vyjmenuji, které úpravy obsahu cena zahrnuje."],
                ["Funkce navíc", "Podle zadání", "Potřebujete rezervace, galerii nebo napojení na tabulku? Domluvíme se na podrobnostech a v nabídce uvidíte cenu každé funkce zvlášť."],
              ].map(([label, price, text]) => (
                <div key={label} className="py-6 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl font-semibold">{label}</h3>
                    <span className="text-sm text-rose-300">{price}</span>
                  </div>
                  <p className="copy mt-2">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="jak-pracujeme" className="section bg-zinc-900/40">
          <div className="wrap">
            <p className="eyebrow">Jak to probíhá</p>
            <h2 className="heading">Od první domluvy ke spuštění</h2>
            <ol className="mt-9 grid gap-7 md:grid-cols-3">
              {steps.map(([title, text], index) => (
                <li key={title} className="border-t border-white/15 pt-5">
                  <h3 className="text-xl font-semibold">
                    <span className="mr-3 text-base text-rose-400" aria-hidden>0{index + 1}</span>{title}
                  </h3>
                  <p className="copy mt-3">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="o-mne" className="section">
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-18">
            <div>
              <p className="eyebrow">Kdo stojí za Bryslo</p>
              <h2 className="heading">Jsem Tomáš Brychta.</h2>
              <p className="copy mt-5 max-w-lg">
                Pod značkou Bryslo tvořím weby pro malé firmy a živnostníky.
                Od prvního hovoru po spuštění jednáte přímo se mnou. Společně si ujasníme,
                co u vás zákazníci hledají nejčastěji, a podle toho navrhnu stránku.
              </p>
              <p className="mt-5 flex items-center gap-2 text-sm text-zinc-300"><MapPin size={18} className="text-rose-400"/> Zlínský kraj a online po celé ČR</p>
            </div>
            <div>
              <h2 className="mb-3 text-2xl font-semibold">Časté otázky</h2>
              {questions.map(([question, answer]) => (
                <details key={question} className="group border-b border-white/15">
                  <summary className="flex items-center justify-between gap-4 py-4 font-medium hover:text-rose-300">
                    {question}<Plus size={19} className="shrink-0 text-rose-400 group-open:rotate-45" />
                  </summary>
                  <p className="copy pb-5">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="kontakt" className="section hero">
          <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-18">
            <div>
              <p className="eyebrow">Nezávazná poptávka</p>
              <h2 className="heading">S čím vám má web pomoct?</h2>
              <p className="copy mt-5 max-w-md">
                Napište mi pár vět o své firmě. Do 24 hodin se vám ozvu a domluvíme se na dalším postupu.
              </p>
              <div className="mt-6 flex flex-col items-start gap-2">
                <a className="flex items-center gap-3 py-2 font-semibold hover:underline" href={COMPANY.phoneHref}>
                  <Phone size={20} className="text-rose-400"/>{COMPANY.phone}
                </a>
                <a className="flex items-center gap-3 py-2 font-semibold hover:underline" href={`mailto:${COMPANY.email}`}>
                  <Mail size={20} className="text-rose-400"/>{COMPANY.email}
                </a>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="border-t border-white/10">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-zinc-400">
          <p>© {new Date().getFullYear()} Bryslo · Provozovatel Tomáš Brychta</p>
          <Link className="underline hover:text-white" href="/ochrana-osobnich-udaju">Ochrana osobních údajů</Link>
        </div>
      </footer>
    </>
  );
}
