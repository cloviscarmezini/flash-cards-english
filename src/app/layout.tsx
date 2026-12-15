import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "English Flashcards — Pratique seu vocabulário",
  description:
    "Aplicação de flashcards interativos para estudo de vocabulário em inglês com pronúncia via áudio.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-slate-50 font-sans text-slate-900 flex flex-col">
        {children}
      </body>
    </html>
  );
}
