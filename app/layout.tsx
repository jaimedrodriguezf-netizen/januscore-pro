import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { JsonLd } from "@/components/seo/json-ld";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#020617",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://januscore.pro"),
  title: {
    default: "Janus Core | Desarrollo Web, SEO/GEO, Automatizaciones con IA y Analítica en Ecuador",
    template: "%s | Janus Core",
  },
  description:
    "Diseñamos páginas web y tiendas online AI Ready, posicionamiento SEO y GEO (Google Maps, Gemini y ChatGPT), automatizaciones con IA y analítica de datos para negocios en Quito y todo Ecuador.",
  keywords: [
    "Janus Core",
    "Desarrollo Web Ecuador",
    "SEO Ecuador",
    "GEO Ecuador",
    "Posicionamiento Google Maps Quito",
    "ChatGPT Gemini posicionamiento",
    "Automatizaciones con IA",
    "Analítica de datos",
    "JanusCore Pro",
    "Agentes de IA",
    "Model Context Protocol",
  ],
  authors: [{ name: "Janus Core", url: "https://januscore.pro" }],
  creator: "Janus Core",
  publisher: "Janus Core",
  applicationName: "Janus Core",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_EC",
    url: "https://januscore.pro",
    title: "Janus Core | Desarrollo Web, SEO/GEO, Automatizaciones con IA y Analítica en Ecuador",
    description:
      "Diseñamos páginas web y tiendas online AI Ready, posicionamiento SEO y GEO (Google Maps, Gemini y ChatGPT), automatizaciones con IA y analítica de datos para negocios en Quito y todo Ecuador.",
    siteName: "Janus Core",
  },
  twitter: {
    card: "summary_large_image",
    title: "Janus Core | Desarrollo Web, SEO/GEO & IA en Ecuador",
    description:
      "Desarrollo Web AI Ready, SEO/GEO, automatizaciones con IA y analítica para negocios en Ecuador.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
