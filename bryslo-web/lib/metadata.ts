import type { Metadata } from "next";
import { COMPANY } from "./company";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title, description, url: path, siteName: COMPANY.name, locale: "cs_CZ", type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
