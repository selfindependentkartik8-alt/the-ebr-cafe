import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
});

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "The EBR Café | Café and Kitchen in Sanjauli, Shimla",
  description:
    "A quieter corner of Shimla since 2018. Momos, pizzas, pasta, kulhad chai, live music, karaoke and air hockey at The EBR Café, Sanjauli.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${display.variable} ${body.variable} bg-[#0F1D20] font-[family-name:var(--font-body)] antialiased`}
      >
        {children}
      </body>
    </html>
  );
}