"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronDown } from "lucide-react";

const COUNTRY_CODES = [
  { code: "+420", label: "CZ" },
  { code: "+421", label: "SK" },
  { code: "+49", label: "DE" },
  { code: "+43", label: "AT" },
  { code: "+48", label: "PL" },
];

export default function ContactForm() {
  const [selectedCountry, setSelectedCountry] = useState(COUNTRY_CODES[0]);
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const countryDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!countryDropdownOpen) return;

    const handleMouseDown = (event: MouseEvent) => {
      if (event.target instanceof Node && !countryDropdownRef.current?.contains(event.target)) {
        setCountryDropdownOpen(false);
      }
    };

    window.addEventListener("mousedown", handleMouseDown);
    return () => window.removeEventListener("mousedown", handleMouseDown);
  }, [countryDropdownOpen]);

  const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFormError("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const phone = formData.get("phone");
    formData.set("phone", `${selectedCountry.code} ${phone}`);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result: { success: boolean; message?: string } = await response.json();

      if (!response.ok || !result.success) {
        setFormError(result.message || "Poptávku se nepodařilo odeslat. Zkuste to prosím znovu.");
        return;
      }

      form.reset();
      setSelectedCountry(COUNTRY_CODES[0]);
      setFormSubmitted(true);
    } catch {
      setFormError("Při odesílání došlo k chybě. Zkontrolujte připojení a zkuste to znovu.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="lg:col-span-7">
      <div className="rounded-2xl border border-[#27272a] bg-[#121215] p-8 sm:p-10 shadow-2xl">
        {formSubmitted ? (
          <div className="py-12 text-center space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#22c55e]/10 text-[#22c55e]">
              <CheckCircle2 size={36} />
            </div>
            <h3 className="text-2xl font-bold text-white">Poptávka byla úspěšně odeslána!</h3>
            <p className="text-sm text-[#a1a1aa] max-w-md mx-auto">
              Děkujeme za váš zájem. Vaši poptávku zpracujeme a ozveme se vám do 24 hodin na uvedený telefon či e-mail.
            </p>
          </div>
        ) : (
          <form onSubmit={handleFormSubmit} className="space-y-6">
            <input type="hidden" name="access_key" value="00e07a8f-0d3b-4fa6-a47f-474325c64751" />
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="min-w-0">
                <label htmlFor="contact-name" className="block text-xs font-medium text-[#a1a1aa] mb-2">
                  Jméno a příjmení *
                </label>
                <input
                  id="contact-name"
                  required
                  name="name"
                  type="text"
                  placeholder="Jan Novák"
                  className="w-full rounded-xl border border-[#27272a] bg-[#18181b] px-4 py-3 text-sm text-white placeholder-[#a1a1aa] focus:border-[#e11d48] focus:outline-none focus:ring-1 focus:ring-[#e11d48]"
                />
              </div>

              <div className="min-w-0">
                <label htmlFor="contact-email" className="block text-xs font-medium text-[#a1a1aa] mb-2">
                  E-mail *
                </label>
                <input
                  id="contact-email"
                  required
                  name="email"
                  type="email"
                  placeholder="jan@email.cz"
                  className="w-full rounded-xl border border-[#27272a] bg-[#18181b] px-4 py-3 text-sm text-white placeholder-[#a1a1aa] focus:border-[#e11d48] focus:outline-none focus:ring-1 focus:ring-[#e11d48]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-company" className="block text-xs font-medium text-[#a1a1aa] mb-2">
                Název firmy / Obor *
              </label>
              <input
                id="contact-company"
                required
                name="company"
                type="text"
                placeholder="Autoservis Novák s.r.o."
                className="w-full rounded-xl border border-[#27272a] bg-[#18181b] px-4 py-3 text-sm text-white placeholder-[#a1a1aa] focus:border-[#e11d48] focus:outline-none focus:ring-1 focus:ring-[#e11d48]"
              />
            </div>

            <div>
              <label htmlFor="contact-phone" className="block text-xs font-medium text-[#a1a1aa] mb-2">
                Telefonní číslo *
              </label>
              <div className="flex w-full min-w-0 gap-2">
                <div ref={countryDropdownRef} className="relative shrink-0">
                  <button
                    type="button"
                    onClick={() => setCountryDropdownOpen(!countryDropdownOpen)}
                    aria-label="Předvolba země"
                    aria-expanded={countryDropdownOpen}
                    aria-controls="country-code-options"
                    className="flex h-full items-center gap-1.5 rounded-xl border border-[#27272a] bg-[#18181b] px-3.5 py-3 text-sm text-white hover:border-[#3f3f46] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e11d48]"
                  >
                    <span className="font-mono text-xs">{selectedCountry.label} {selectedCountry.code}</span>
                    <ChevronDown size={14} className="text-[#a1a1aa]" />
                  </button>

                  {countryDropdownOpen && (
                    <div
                      id="country-code-options"
                      role="listbox"
                      aria-label="Předvolba země"
                      className="absolute top-full left-0 z-20 mt-1 w-32 rounded-xl border border-[#27272a] bg-[#18181b] p-1 shadow-xl"
                    >
                      {COUNTRY_CODES.map((country) => (
                        <button
                          key={country.code}
                          type="button"
                          role="option"
                          aria-selected={selectedCountry.code === country.code}
                          onClick={() => {
                            setSelectedCountry(country);
                            setCountryDropdownOpen(false);
                          }}
                          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-white hover:bg-[#27272a]"
                        >
                          <span>{country.label} {country.code}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <input
                  id="contact-phone"
                  required
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  pattern="[0-9 ]{9,15}"
                  title="Zadejte 9 až 15 číslic; mezery jsou povolené."
                  placeholder="777 123 456"
                  className="box-border w-full min-w-0 max-w-full flex-1 rounded-xl border border-[#27272a] bg-[#18181b] px-4 py-3 text-sm text-white placeholder-[#a1a1aa] focus:border-[#e11d48] focus:outline-none focus:ring-1 focus:ring-[#e11d48]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-[#a1a1aa] mb-2">
                O jaký web máte zájem / poznámka
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Potřebujeme nový jednostránkový web pro naši autodílnu s přehledem služeb a okamžitým voláním..."
                className="w-full rounded-xl border border-[#27272a] bg-[#18181b] px-4 py-3 text-sm text-white placeholder-[#a1a1aa] focus:border-[#e11d48] focus:outline-none focus:ring-1 focus:ring-[#e11d48]"
              />
            </div>

            <div aria-live="polite">
              {formError && (
                <p role="alert" className="text-sm text-red-400">
                  {formError}
                </p>
              )}
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-[#be123c] py-4 text-sm font-bold text-white shadow-xl shadow-[#e11d48]/25 transition-all duration-300 hover:bg-[#9f1239] hover:shadow-2xl hover:shadow-[#e11d48]/35 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Odesílám..." : "Odeslat nezávaznou poptávku"}
            </button>
            <p className="text-center text-xs text-[#a1a1aa]">
              Odesláním formuláře souhlasíte se zpracováním{" "}
              <Link href="/ochrana-osobnich-udaju" className="underline hover:text-white">
                osobních údajů
              </Link>{" "}
              pro vyřízení poptávky.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
