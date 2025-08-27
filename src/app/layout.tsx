import "./../styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Leônidas AI — Apostas Inteligentes",
  description: "Seu agent de IA inteligência que analise e envia as melhores dicas para faturar alto.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
