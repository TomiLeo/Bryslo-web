"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { parsePhoneNumberFromString } from "libphonenumber-js";
import { COMPANY } from "@/lib/company";

const countries = { CZ: "+420", SK: "+421", DE: "+49", AT: "+43", PL: "+48" };

function normalizePhone(value: string, country: keyof typeof countries) {
  const number = parsePhoneNumberFromString(value.trim().replace(/^00/, "+"), {
    defaultCountry: country,
    extract: false,
  });
  if (!number?.country || !(number.country in countries) || number.ext || !number.isValid()) {
    return null;
  }
  return number.number;
}

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "pending" | "error" | "success">("idle");
  const [country, setCountry] = useState<keyof typeof countries>("CZ");
  const result = useRef<HTMLDivElement>(null);
  const phone = useRef<HTMLInputElement>(null);
  const pending = status === "pending";

  useEffect(() => {
    if (status === "success" || status === "error") result.current?.focus();
  }, [status]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || !phone.current) return;

    const data = new FormData(event.currentTarget);
    const value = phone.current.value;
    if (value) {
      const normalized = normalizePhone(value, country);
      if (!normalized) {
        phone.current.setCustomValidity("Zkontrolujte telefonní číslo a předvolbu, nebo nechte pole prázdné.");
        phone.current.reportValidity();
        return;
      }
      data.set("phone", normalized);
    } else {
      data.delete("phone");
    }

    setStatus("pending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
        signal: AbortSignal.timeout(20000),
      });
      const success = response.ok && (await response.json()).success === true;
      setStatus(success ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="min-w-0 rounded-2xl border border-white/15 bg-[#121215] p-5 sm:p-8">
      {status === "success" ? (
        <div ref={result} tabIndex={-1} role="status" className="space-y-4 py-8">
          <CheckCircle2 className="text-emerald-400" size={36}/>
          <h3 className="text-2xl font-semibold">Děkuji za poptávku.</h3>
          <p className="copy">Zpráva byla odeslána. Do 24 hodin se vám ozvu na uvedený e-mail.</p>
        </div>
      ) : (
        <form method="post" onSubmit={submit} className="space-y-5">
          <input type="hidden" name="access_key" value="00e07a8f-0d3b-4fa6-a47f-474325c64751" />
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
          <fieldset disabled={pending} className="grid min-w-0 gap-5 sm:grid-cols-2">
            <legend className="sr-only">Vaše údaje</legend>
            <div>
              <label className="form-label" htmlFor="contact-name">Jméno *</label>
              <input className="field" id="contact-name" name="name" autoComplete="name" required
                pattern={String.raw`.*\S.*`} title="Zadejte své jméno." />
            </div>
            <div>
              <label className="form-label" htmlFor="contact-email">E-mail *</label>
              <input className="field" id="contact-email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="sm:col-span-2">
              <label className="form-label" htmlFor="contact-company">Firma nebo obor <span>(nepovinné)</span></label>
              <input className="field" id="contact-company" name="company" autoComplete="organization" />
            </div>
            <div className="sm:col-span-2">
              <label className="form-label" htmlFor="contact-phone">Telefon <span>(nepovinné)</span></label>
              <div className="flex gap-2">
                <select aria-label="Předvolba země" value={country} className="field w-auto! shrink-0 px-1!"
                  onChange={event => {
                    setCountry(event.target.value as keyof typeof countries);
                    phone.current?.setCustomValidity("");
                  }}>
                  {Object.entries(countries).map(([code, prefix]) => (
                    <option key={code} value={code}>{code} {prefix}</option>
                  ))}
                </select>
                <input ref={phone} className="field flex-1" id="contact-phone" name="phone" type="tel"
                  autoComplete="tel-national" onInput={event => event.currentTarget.setCustomValidity("")} />
              </div>
            </div>
            <div className="sm:col-span-2">
              <label className="form-label" htmlFor="contact-message">Co potřebujete? <span>(nepovinné)</span></label>
              <textarea className="field placeholder:text-zinc-400!" id="contact-message" name="message" rows={3}
                placeholder="Mám autoservis ve Zlíně. Chci ukázat služby a usnadnit zákazníkům objednání…" />
            </div>
          </fieldset>
          {status === "error" && (
            <div ref={result} tabIndex={-1} role="alert" className="text-sm text-rose-200">
              Odeslání se nepodařilo potvrdit. Zkuste to znovu, napište na{" "}
              <a className="underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> nebo volejte{" "}
              <a className="underline" href={COMPANY.phoneHref}>{COMPANY.phone}</a>.
            </div>
          )}
          <button type="submit" className="primary w-full" disabled={pending}>
            <span aria-live="polite">{pending ? "Odesílám…" : "Odeslat nezávaznou poptávku"}</span>
          </button>
          <p className="text-sm leading-relaxed text-zinc-400">
            * Povinná pole. Údaje použiji k vyřízení poptávky.{" "}
            <Link href="/ochrana-osobnich-udaju" className="underline hover:text-white">Ochrana osobních údajů</Link>
          </p>
        </form>
      )}
    </div>
  );
}
