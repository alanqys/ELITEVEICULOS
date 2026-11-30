import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const fonteSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const fonteMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Elite Veículos",
  description: "Catálogo de veículos e simulação de financiamento",
};

export default function LayoutRaiz({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${fonteSans.variable} ${fonteMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
