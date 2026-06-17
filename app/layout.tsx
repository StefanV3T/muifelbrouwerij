import type { Metadata } from "next";
import { Anton, Bricolage_Grotesque, Archivo } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./providers/ThemeProvider";
import { CartProvider } from "./providers/CartProvider";
import { ToastProvider } from "./components/Toast";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AgeGate from "./components/AgeGate";
import RevealObserver from "./components/RevealObserver";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
  variable: "--font-bricolage",
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  title: "Muifelbrouwerij — Ambachtelijk speciaalbier uit Oss",
  description: "Speciaalbier gebrouwen vóór en dóór liefhebbers. Ambachtelijk, eigenwijs en mè karakter — uit 't Brabantse Oss.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${anton.variable} ${bricolage.variable} ${archivo.variable}`}>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <CartProvider>
            <ToastProvider>
              <Header />
              <main>{children}</main>
              <Footer />
<AgeGate />
              <RevealObserver />
            </ToastProvider>
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
