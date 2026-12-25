import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const siteUrl = rawSiteUrl ? new URL(rawSiteUrl) : undefined;

const SITE_TITLE =
  "Kit Emprende con Invitaciones Digitales | Más de 1.000 Plantillas en Canva · Nisqakuna";
const SITE_DESCRIPTION =
  "Empieza a vender invitaciones digitales aunque nunca hayas diseñado. Más de 1.000 plantillas editables en Canva, guía de precios, scripts de WhatsApp, ideas de Reels y licencia comercial por $14.90 USD.";

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl, alternates: { canonical: "/" } } : {}),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: "Kit Emprende · Nisqakuna",
  keywords: [
    "invitaciones digitales",
    "plantillas invitaciones canva",
    "kit emprende invitaciones digitales",
    "emprender invitaciones digitales",
    "invitaciones digitales boda canva",
    "invitaciones digitales quinceañero",
    "vender invitaciones por whatsapp",
    "plantillas editables canva",
    "nisqakuna",
  ],
  authors: [{ name: "Nisqakuna" }],
  creator: "Nisqakuna",
  publisher: "Nisqakuna",
  category: "business",
  formatDetection: {
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: "Nisqakuna",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    ...(siteUrl ? { url: "/" } : {}),
    images: [
      {
        url: "/mockups/hero.webp",
        width: 810,
        height: 1440,
        alt: "Kit Emprende con Invitaciones Digitales de Nisqakuna",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/mockups/hero.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FCFAF7" },
    { media: "(prefers-color-scheme: dark)", color: "#121012" },
  ],
  colorScheme: "light dark",
};

// Runs before first paint: saved preference first, otherwise the system preference.
const themeInitScript = `(function(){try{var s=localStorage.getItem("nisqakuna-theme");var d=s==="dark"||(s!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.setAttribute("data-theme",d?"dark":"light");}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${cormorant.variable} ${manrope.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-cream pb-[calc(72px_+_env(safe-area-inset-bottom))] font-sans text-ink antialiased md:pb-0">
        {children}
      </body>
    </html>
  );
}
