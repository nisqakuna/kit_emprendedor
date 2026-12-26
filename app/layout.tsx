import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { META_PIXEL_ID, SITE_URL } from "@/data/site";
import { CookieNotice } from "@/components/CookieNotice";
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

const SITE_TITLE = "Kit Emprende: vende invitaciones digitales en Canva";
const SITE_DESCRIPTION =
  "Aprende a vender invitaciones digitales: +1.000 plantillas en Canva, guía de precios y scripts de WhatsApp. Pago único $14.90.";

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  alternates: { canonical: "/" },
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
    url: "/",
    images: [
      {
        url: "/og/og-kit-emprende.png",
        width: 1200,
        height: 630,
        alt: "Kit Emprende con Invitaciones Digitales de Nisqakuna: más de 1.000 plantillas editables en Canva",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og/og-kit-emprende.png"],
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

// Meta Pixel (sends PageView on load; no extra PageView is fired from React).
const pixelScript = `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`;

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
        {/* Meta Pixel Code */}
        <script dangerouslySetInnerHTML={{ __html: pixelScript }} />
        {/* End Meta Pixel Code */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-cream pb-[calc(72px_+_env(safe-area-inset-bottom))] font-sans text-ink antialiased md:pb-0">
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          />
        </noscript>
        {children}
        <CookieNotice />
      </body>
    </html>
  );
}
