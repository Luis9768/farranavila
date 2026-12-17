import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Farra na Villa | O Restaurante com o Maior Espaço Kids do ABC | Santo André",
  description:
    "Gastronomia e diversão para você e sua família em Santo André. Conheça o maior espaço kids gratuito da região, cortes nobres no rechaud, pratos principais, drinks e nosso mascote Farrinha.",
  keywords: [
    "Farra na Villa",
    "Restaurante com espaço kids Santo André",
    "Maior espaço kids do ABC",
    "Restaurante para família Santo André",
    "Picanha no rechaud",
    "Bairro Jardim Santo André",
    "Farrinha",
  ],
  openGraph: {
    title: "Farra na Villa | O Restaurante com o Maior Espaço Kids do ABC",
    description:
      "Enquanto as crianças se divertem em uma das maiores áreas kids da região, os pais desfrutam da melhor gastronomia e excelentes drinks.",
    url: "https://www.farranavilla.com.br",
    siteName: "Farra na Villa",
    locale: "pt_BR",
    type: "website",
  },
  icons: {
    icon: "/images/original/logo.png",
    apple: "/images/original/logo.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFD000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${plusJakarta.variable} ${dmSans.variable}`}>
      <body className="min-h-[100dvh] flex flex-col bg-ivory-50 text-farra-ink antialiased selection:bg-farra-orange selection:text-white">
        {children}
      </body>
    </html>
  );
}
