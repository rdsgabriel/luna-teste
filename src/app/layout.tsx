import type { Metadata } from "next";
import { Nunito_Sans } from "next/font/google";
import "./globals.css";

const lunaSans = Nunito_Sans({
  variable: "--font-luna",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Luna | Avaliação Psicossocial e Ergonômica",
  description:
    "SaaS para automatizar COPSOQ III e AET com fluxo pronto para anexar ao PGR conforme NR-1.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <html lang="pt-BR" className={`${lunaSans.variable} h-full antialiased`}><body className="min-h-full flex flex-col">{children}</body></html>;
}
