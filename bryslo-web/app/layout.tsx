import { Geist } from "next/font/google";
import { COMPANY } from "@/lib/company";
import "./globals.css";

export const metadata = { metadataBase: new URL(COMPANY.url) };

const geist = Geist({ subsets: ["latin", "latin-ext"] });

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="cs" className={geist.className}>
      <body>{children}</body>
    </html>
  );
}
