import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#09090b] px-6 py-16 text-[#f4f4f5] sm:px-8">
      <article className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm text-[#a1a1aa] hover:text-white">
          Zpět na hlavní stránku
        </Link>
        <h1 className="mt-8 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Ochrana osobních údajů
        </h1>

        <section className="mt-10">
          <h2 className="text-xl font-semibold text-white">Správce osobních údajů</h2>
          <p className="mt-3 leading-relaxed text-[#a1a1aa]">
            Správcem osobních údajů je Tomáš Brychta, působící pod značkou Bryslo.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold text-white">Účel zpracování</h2>
          <p className="mt-3 leading-relaxed text-[#a1a1aa]">
            Osobní údaje (jméno, e-mail, telefon) zadané do kontaktního formuláře
            zpracováváme výhradně za účelem vyřízení vaší poptávky a navazující
            komunikace.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold text-white">Doba uchování</h2>
          <p className="mt-3 leading-relaxed text-[#a1a1aa]">
            Osobní údaje uchováváme po dobu 6 měsíců od vyřízení poptávky,
            pokud nedojde k uzavření smlouvy.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold text-white">Vaše práva</h2>
          <p className="mt-3 leading-relaxed text-[#a1a1aa]">
            Máte právo požádat o přístup ke svým osobním údajům, jejich opravu,
            výmaz nebo omezení zpracování. V záležitostech ochrany osobních údajů
            nás kontaktujte na adrese{" "}
            <a href="mailto:bryslo.web@gmail.com" className="underline hover:text-white">
              bryslo.web@gmail.com
            </a>
            .
          </p>
        </section>
      </article>
    </main>
  );
}
