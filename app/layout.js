
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE = {
  name: "FARMACIA SALUD",
  title: "FARMACIA SALUD | Tu salud, nuestra prioridad",
  description:
    "Medicamentos, productos de salud, cuidado personal y atención farmacéutica para acompañarte en cada etapa.",
  url: "https://pagina-farmacia-gamma.vercel.app/",
  locale: "es_AR",
  image: "/icon.svg",
};

export const metadata = {
  metadataBase: new URL(SITE.url),

  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },

  description: SITE.description,

  applicationName: SITE.name,

  keywords: [
    "FARMACIA SALUD",
    "Farmacia",
    "Medicamentos",
    "Productos de salud",
    "Cuidado personal",
    "Atención farmacéutica",
    "Bienestar",
    "Higiene personal",
  ],

  authors: [{ name: "Bonafo" }],
  creator: "Bonafo",
  publisher: SITE.name,

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: SITE.locale,
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    images: [
      {
        url: SITE.image,
        alt: "Logo de FARMACIA SALUD",
      },
    ],
  },

  twitter: {
    card: "summary",
    title: SITE.title,
    description: SITE.description,
    images: [SITE.image],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
