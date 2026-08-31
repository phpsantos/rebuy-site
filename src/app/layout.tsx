import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import CookieConsent from "@/components/CookieConsent";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata = {
  title: "Rebuy — Faça seus clientes voltarem a comprar",
  description:
    "Campanhas automáticas de WhatsApp, cupons rastreáveis e um dashboard de recorrência para transformar clientes ocasionais em clientes fiéis.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body
        className={`${jakarta.variable} font-body bg-cream text-ink antialiased`}
        suppressHydrationWarning
      >
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
