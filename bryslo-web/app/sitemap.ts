import type { MetadataRoute } from "next";
import { COMPANY } from "@/lib/company";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/ochrana-osobnich-udaju"].map(path => ({ url: COMPANY.url + path }));
}
