import Link from "next/link";
import { COMPANY } from "@/lib/company";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/ochrana-osobnich-udaju",
  "Ochrana osobních údajů | Bryslo",
  "Jak Tomáš Brychta zpracovává údaje z poptávek na webu Bryslo a jak můžete uplatnit svá práva.",
);

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-8 px-6 py-14 leading-relaxed text-zinc-300 [&_a]:underline [&_a:hover]:text-white [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-white">
      <Link href="/">Zpět na hlavní stránku</Link>
      <h1 className="heading text-white">Ochrana osobních údajů</h1>
      <section>
        <h2>Kdo údaje zpracovává</h2>
        <p>Správcem údajů je Tomáš Brychta, působící pod značkou Bryslo. S dotazy a žádostmi mi můžete napsat na{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
        </p>
      </section>
      <section>
        <h2>Jaké údaje potřebuji a proč</h2>
        <p>Formulář vyžaduje jméno a e-mail, abych mohl odpovědět na vaši poptávku.
          Dobrovolně můžete doplnit firmu nebo obor, telefon a zprávu. Údaje používám
          k vyřízení poptávky a navazující komunikaci. Pokud na vaši žádost připravuji
          nabídku před uzavřením smlouvy s vámi, je právním základem čl. 6 odst. 1 písm. b) GDPR.</p>
      </section>
      <section>
        <h2>Jak se ke mně zpráva dostane</h2>
        <p>Formulář předává zadané údaje službě{" "}
          <a href="https://web3forms.com/privacy">Web3Forms</a> od Web3Creative, která zprávu doručí e-mailem.
          Pro e-mailovou komunikaci používám službu{" "}
          <a href="https://policies.google.com/privacy?hl=cs">Gmail od společnosti Google</a>.
        </p>
        <p className="mt-3">Web3Forms působí v Indii a k provozu používá servery v různých regionech.
          Pro předávání údajů mimo Evropský hospodářský prostor uvádí mimo jiné
          standardní smluvní doložky. Podrobnosti najdete ve{" "}
          <a href="https://web3forms.com/dpa">smlouvě o zpracování údajů Web3Forms</a>.
        </p>
      </section>
      <section>
        <h2>Doba uchování</h2>
        <p>Pokud spolu neuzavřeme smlouvu, uchovávám e-mailovou komunikaci po dobu šesti měsíců od vyřízení poptávky.</p>
        <p className="mt-3">Web3Forms ve svých zásadách uvádí, že údaje z formuláře uchovává
          nejvýše tři roky od odeslání. Tuto dobu může zkrátit použitý tarif nebo dřívější smazání zprávy.</p>
      </section>
      <section>
        <h2>Vaše práva</h2>
        <p>Můžete požádat o přístup k údajům, jejich opravu, výmaz nebo omezení zpracování.
          Za podmínek stanovených GDPR máte také právo na přenositelnost údajů nebo vznesení námitky.
          Stížnost můžete podat u{" "}
          <a href="https://uoou.gov.cz/">Úřadu pro ochranu osobních údajů</a>.
        </p>
      </section>
    </main>
  );
}
