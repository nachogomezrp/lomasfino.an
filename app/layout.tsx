import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Lomas Fino",
  description: "Cosas ricas para la merienda",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={nunito.variable}>
      <body className="min-h-dvh bg-background font-sans text-foreground">
        <Header />
        <main className="min-h-[calc(100dvh-64px)]">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
