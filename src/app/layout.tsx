import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

export const metadata = {
  title: "Rebuy — Faça seus clientes voltarem a comprar",
  description:
    "Campanhas automáticas de WhatsApp, cupons rastreáveis e um dashboard de recorrência para transformar clientes ocasionais em clientes fiéis.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${jakarta.className} bg-slate-950 text-white antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
