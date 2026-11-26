import type { Metadata, Viewport } from "next";
import { Archivo, Montserrat } from "next/font/google";
import { Navbar } from "@/components/navbar";
import { ThemeToggle, themeScript } from "@/components/theme-toggle";
import "./globals.css";
import "./pointercrate.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

// Fuente del diseño clásico (Pointercrate)
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://demonlist-eldenigas.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Demonlist Eldenigas",
    template: "%s · Demonlist Eldenigas",
  },
  description: "Private demonlist inspired by Pointercrate",
  applicationName: "Demonlist",
  openGraph: {
    title: "Demonlist Eldenigas",
    description: "Private demonlist inspired by Pointercrate",
    url: siteUrl,
    siteName: "Demonlist Eldenigas",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Demonlist Eldenigas",
    description: "Private demonlist inspired by Pointercrate",
  },
  robots: { index: false, follow: false },
  appleWebApp: {
    capable: true,
    title: "Demonlist",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <div className="pc-page">
          <Navbar />
          <main className="pc-shell">{children}</main>
          <footer className="pc-footer pc-caps only-cat">by @miki.ls</footer>
          <ThemeToggle className="theme-fab" />
          <footer className="pcr-footer only-pc">
            <span>Demonlist Eldenigas · by @miki.ls</span>
            <span>Not affiliated with RobTop Games or pointercrate.com</span>
          </footer>
        </div>
      </body>
    </html>
  );
}
