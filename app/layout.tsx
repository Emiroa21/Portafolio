import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import WhatsAppButton from "./WhatsAppButton";

const inter = Inter({ subsets: ["latin"], variable: '--font-inter' });

const azonix = localFont({
  src: './fonts/Azonix.otf', // O .ttf según tu archivo
  variable: '--font-azonix',
});

// 1. CONFIGURACIÓN SEO Y GEO AVANZADA
export const metadata: Metadata = {
  title: "Emiro Andres Avila Piñeiro | Desarrollador Web Full-Stack",
  description: "Ingeniero en Sistemas Computacionales enfocado en construir soluciones robustas a código limpio, optimización de infraestructura y e-commerce.",
  keywords: ["Desarrollo Web", "Ingeniero en Sistemas", "Next.js", "React", "E-commerce", "Creación de páginas web", "México", "CDMX", "EA Web & E-commerce"],
  authors: [{ name: "Emiro Andres Avila Piñeiro" }],
  creator: "Emiro Andres Avila Piñeiro",
  // Cambia esta URL cuando tengas tu dominio final
  metadataBase: new URL("https://tudominio.com"), 
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "https://tudominio.com",
    title: "Emiro Andres | Ingeniería de Software & Gestión Estratégica",
    description: "Transformando requerimientos técnicos complejos en soluciones de software escalables y de alta rentabilidad comercial.",
    siteName: "EA Web & E-commerce",
    images: [
      {
        url: "/og-image.jpg", // Asegúrate de tener esta imagen en tu carpeta /public
        width: 1200,
        height: 630,
        alt: "Portafolio de Emiro Andres",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Emiro Andres | Desarrollador Web",
    description: "Ingeniero en Sistemas Computacionales enfocado en construir soluciones robustas a código limpio.",
    images: ["/og.jpeg"],
  },
  // Configuración GEO (Apunta a Ciudad de México)
  other: {
    "geo.region": "MX-CMX",
    "geo.placename": "Ciudad de México",
    "geo.position": "19.4326;-99.1332",
    "ICBM": "19.4326, -99.1332",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  
  // 2. SCHEMA MARKUP (JSON-LD) PARA GOOGLE
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "mainEntity": {
      "@type": "Person",
      "name": "Emiro Andres Avila Piñeiro",
      "jobTitle": "Ingeniero en Sistemas Computacionales y Desarrollador Web",
      "url": "https://tudominio.com",
      "worksFor": {
        "@type": "Organization",
        "name": "EA Web & E-commerce"
      },
      "alumniOf": {
        "@type": "CollegeOrUniversity",
        "name": "Universidad ICEL"
      },
      "sameAs": [
        "https://github.com/tu-usuario", // Pon tus enlaces reales
        "https://linkedin.com/in/tu-perfil"
      ]
    }
  };

  return (
    <html lang="es" className="scroll-smooth">
      <head>
        {/* Inyección del Schema en el Head */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${azonix.variable} font-sans bg-bg-dark text-light-bg antialiased relative`}>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}