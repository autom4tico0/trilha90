import type { Metadata } from "next";
import { AppearanceProvider } from "./theme";
import "./globals.css";
import "./theme.css";
export const metadata: Metadata = {
  title: "Trilha90 · Painel de estudos",
  description: "Organize o edital, pratique com questões e acompanhe a evolução até a prova.",
  icons: {icon: "/favicon.svg"}
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="pt-BR" suppressHydrationWarning><body><AppearanceProvider>{children}</AppearanceProvider></body></html>
}
