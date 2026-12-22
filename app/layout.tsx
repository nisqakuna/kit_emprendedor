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

export const metadata: Metadata = {
  title: "Kit Emprende con Invitaciones Digitales · Nisqakuna",
  description:
    "28 Plantillas Editables en Canva + Guía Práctica para Editar, Fijar Precios y Vender por WhatsApp. Producto digital de Nisqakuna.",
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
