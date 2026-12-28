import type { Metadata } from "next";
import { AppearanceProvider } from "./theme";
import "./globals.css";
import "./theme.css";
import "./pwa.css";
import "./study.css";

export const metadata: Metadata = {
  title: "Trilha90 · Painel de estudos",
  description: "Organize o edital, pratique com questões e acompanhe a evolução até a prova.",
  icons: { icon: "/favicon.svg", apple: "/icons/apple-touch-icon.png" }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR" suppressHydrationWarning>
    <head>
      <link rel="manifest" href="/manifest.webmanifest" crossOrigin="use-credentials" />
      <meta name="theme-color" content="#6544e9" />
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-title" content="Trilha90" />
    </head>
    <body><AppearanceProvider>{children}</AppearanceProvider></body>
  </html>
}
