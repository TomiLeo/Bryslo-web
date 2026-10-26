import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Code2,
  Mail,
  MapPin,
  MessageSquare,
  PenTool,
  Phone,
  Rocket,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import Link from "next/link";
import ContactForm from "../components/ContactForm";
import Navbar from "../components/Navbar";
import PortfolioSection from "../components/PortfolioSection";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#09090b] font-sans antialiased text-[#f4f4f5] selection:bg-[#e11d48] selection:text-white">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[#e11d48]/10 blur-[130px]" />
        <div className="absolute right-[-10%] top-[35%] h-[450px] w-[550px] rounded-full bg-[#dc2626]/8 blur-[150px]" />
        <div className="absolute bottom-[20%] left-[-10%] h-[500px] w-[500px] rounded-full bg-[#e11d48]/8 blur-[160px]" />
      </div>

      <Navbar />

      <section className="relative z-10 pb-20 pt-36 sm:pb-28 sm:pt-44">
        <div className="mx-auto max-w-7xl px-6 text-center sm:px-8">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#27272a] bg-[#18181b]/70 px-4 py-1.5 text-xs font-medium text-[#e4e4e7] backdrop-blur-md sm:text-sm">
            <Sparkles className="h-4 w-4 text-[#e11d48]" />
            <span>Moderní weby na míru pro lokální firmy</span>
          </div>

          <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Stavíme rychlé weby, které vám přivedou{" "}
            <span className="bg-gradient-to-r from-[#e11d48] to-[#fb7185] bg-clip-text text-transparent">
              reálné zákazníky
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#a1a1aa] sm:text-xl">
            Jednostránkové weby optimalizované pro mobily a okamžité volání. Žádné zdlouhavé agenturní procesy ani pomalý WordPress – hotovo na klíč do 7 až 14 dnů.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#kontakt"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#be123c] px-8 py-4 text-base font-semibold text-white shadow-xl shadow-[#e11d48]/25 transition-all duration-300 hover:bg-[#9f1239] hover:shadow-2xl hover:shadow-[#e11d48]/35 active:scale-95 sm:w-auto"
            >
              <span>Chci nezávazný návrh</span>
              <ArrowRight size={18} />
            </a>
            <a
              href="#portfolio"
              className="inline-flex w-full items-center justify-center rounded-xl border border-[#27272a] bg-[#18181b]/50 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-[#3f3f46] hover:bg-[#18181b] active:scale-95 sm:w-auto"
            >
              Prohlédnout ukázky
            </a>
          </div>

          <div className="mx-auto mt-16 grid w-full max-w-4xl grid-cols-1 gap-4 sm:mt-24 sm:gap-6 md:grid-cols-3">
            {[
              { title: "Blesková rychlost na mobilu", desc: "Optimalizováno pro rychlé načtení" },
              { title: "Web je váš", desc: "Kód i obsah patří vám" },
              { title: "Rychlé spuštění", desc: "Od zadání po živou doménu" },
            ].map((stat) => (
              <div key={stat.title} className="flex h-full flex-col rounded-xl border border-[#27272a] bg-[#121215]/60 p-4 text-left backdrop-blur-sm sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-sm font-semibold text-white sm:text-base">{stat.title}</span>
                    <p className="mt-1 text-xs text-[#a1a1aa]">{stat.desc}</p>
                  </div>
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#e11d48]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="vyhody" className="relative z-10 border-t border-[#27272a]/60 bg-[#0c0c0e] py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#e11d48]">Proč zvolit Bryslo</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Web, který za vás pracuje
            </h2>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            <div className="group rounded-2xl border border-[#27272a] bg-[#121215] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#e11d48]/50">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e11d48]/10 text-[#e11d48] transition-colors group-hover:bg-[#e11d48] group-hover:text-white">
                <Zap size={24} />
              </div>
              <h3 className="mt-6 text-xl font-bold text-white">Bleskový výkon na mobilu</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa]">
                Zákazníci z mobilu nečekají. Váš web naběhne okamžitě a rovnou jim nabídne jedno velké tlačítko pro přímé vytočení čísla nebo otevření navigace k vám na pobočku.
              </p>
              <div className="mt-6 inline-flex rounded-full bg-[#e11d48]/10 px-3 py-1 text-xs font-semibold text-[#e11d48]">
                Rychlé načítání
              </div>
            </div>

            <div className="group rounded-2xl border border-[#27272a] bg-[#121215] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#e11d48]/50">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e11d48]/10 text-[#e11d48] transition-colors group-hover:bg-[#e11d48] group-hover:text-white">
                <Code2 size={24} />
              </div>
              <h3 className="mt-6 text-xl font-bold text-white">Moderní kód bez šablon</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa]">
                Žádný zabugovaný a nafouknutý WordPress s 30 pluginy, které se každý měsíc lámou. Stavíme na čistém a moderním Next.js kódu, který se vám nikdy nerozbije.
              </p>
              <div className="mt-6 inline-flex rounded-full bg-[#e11d48]/10 px-3 py-1 text-xs font-semibold text-[#e11d48]">
                Čistý kód
              </div>
            </div>

            <div className="group rounded-2xl border border-[#27272a] bg-[#121215] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#e11d48]/50">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e11d48]/10 text-[#e11d48] transition-colors group-hover:bg-[#e11d48] group-hover:text-white">
                <ShieldCheck size={24} />
              </div>
              <h3 className="mt-6 text-xl font-bold text-white">Férová cena a bezstarostný provoz</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa]">
                Za vývoj webu platíte jednorázově. O následný hosting, technickou správu a údržbu domény se postaráme my za fixní roční poplatek. Vy neřešíte žádnou techniku, web prostě běží.
              </p>
              <div className="mt-6 inline-flex rounded-full bg-[#e11d48]/10 px-3 py-1 text-xs font-semibold text-[#e11d48]">
                Jasná fixní cena
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="jak-pracujeme" className="relative z-10 border-t border-[#27272a]/60 py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#e11d48]">Transparentní proces</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Váš nový web bez stresu a složitého vysvětlování
            </h2>
          </div>

          <div className="relative mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                num: "01",
                icon: MessageSquare,
                title: "Grafický koncept zdarma",
                desc: "Zavoláme si na 15 minut, zjistíme, co potřebujete, a připravíme vám hrubý grafický návrh. Přesně vidíte výsledek předem a bez rizika.",
              },
              {
                num: "02",
                icon: PenTool,
                title: "Rychlý vývoj na míru",
                desc: "Jakmile si odsouhlasíme koncept, web napíšeme a zoptimalizujeme pro telefony, rychlost i vyhledávače. Všechno odbavíme během pár dnů.",
              },
              {
                num: "03",
                icon: Rocket,
                title: "Spuštění do 7 až 14 dnů",
                desc: "Napojíme vaši doménu, nastavíme formuláře a telefonní čísla na váš mobil. Web je živý a připravený přijímat zakázky od nových zákazníků.",
              },
            ].map((step) => (
              <div
                key={step.num}
                className="group relative overflow-hidden rounded-2xl border border-[#27272a] bg-[#121215]/80 p-8 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#e11d48]/50 hover:bg-[#18181b] hover:shadow-xl hover:shadow-[#e11d48]/10"
              >
                <div className="pointer-events-none absolute right-4 top-2 select-none text-7xl font-extrabold text-[#27272a]/30">
                  {step.num}
                </div>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#e11d48]/10 text-[#e11d48] transition-colors group-hover:bg-[#e11d48] group-hover:text-white">
                  <step.icon size={24} />
                </div>
                <h3 className="relative z-10 text-xl font-bold text-white">{step.title}</h3>
                <p className="relative z-10 mt-3 text-sm leading-relaxed text-[#a1a1aa]">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#27272a] bg-[#18181b] px-4 py-1.5 text-xs text-[#a1a1aa]">
              <Clock size={14} className="text-[#e11d48]" />
              Transparentní postup od zadání po spuštění
            </span>
          </div>
        </div>
      </section>

      <PortfolioSection />

      <section id="kontakt" className="relative z-10 border-t border-[#27272a]/60 py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#e11d48]">Nezávazná poptávka</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Pojďme posunout váš byznys na další úroveň
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#a1a1aa]">
                  Vyplňte krátký formulář nebo nám přímo zavolejte. Do 24 hodin se vám ozveme zpět s konkrétním návrhem a cenovou nabídkou bez jakýchkoli závazků.
                </p>

                <div className="mt-8 space-y-5">
                  <div className="flex items-center gap-4 text-[#d4d4d8]">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#27272a] bg-[#18181b] text-[#e11d48]">
                      <Phone size={20} />
                    </div>
                    <div>
                      <span className="block text-xs text-[#a1a1aa]">Přímá telefonní linka</span>
                      <a href="tel:+420608231057" className="font-semibold text-white transition-colors hover:text-[#e11d48]">
                        +420 608 231 057
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-[#d4d4d8]">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#27272a] bg-[#18181b] text-[#e11d48]">
                      <Mail size={20} />
                    </div>
                    <div>
                      <span className="block text-xs text-[#a1a1aa]">Napište nám e-mail</span>
                      <a href="mailto:bryslo.web@gmail.com" className="font-semibold text-white transition-colors hover:text-[#e11d48]">
                        bryslo.web@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-[#d4d4d8]">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#27272a] bg-[#18181b] text-[#e11d48]">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <span className="block text-xs text-[#a1a1aa]">Lokalita</span>
                      <span className="font-semibold text-white">Zlínský kraj &amp; celá ČR online</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-xl border border-[#27272a] bg-[#18181b]/50 p-4">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-[#e11d48]" />
                  <p className="text-xs text-[#a1a1aa]">
                    Garantujeme odpověď a kalkulaci <strong className="text-white">do 24 hodin</strong> od odeslání.
                  </p>
                </div>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#27272a]/60 bg-[#09090b]">
        <div className="flex w-full flex-col items-center justify-center gap-3 py-8 text-center md:flex-row md:gap-8">
          <p className="text-base font-medium text-white">Bryslo | Rychlé weby pro lokální byznys</p>
          <p className="text-sm text-[#a1a1aa]">© 2026 Bryslo.cz. Všechna práva vyhrazena.</p>
          <Link href="/ochrana-osobnich-udaju" className="text-sm text-[#a1a1aa] underline hover:text-white">
            Ochrana osobních údajů
          </Link>
          <p className="text-xs text-[#a1a1aa]">
            Provozovatel: Tomáš Brychta
          </p>
        </div>
      </footer>
    </div>
  );
}
