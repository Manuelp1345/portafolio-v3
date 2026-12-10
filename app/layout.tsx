import "@/styles/globals.css";
import { Metadata } from "next";
import { Providers } from "./providers";
import { Navbar } from "@/components/navbar";
import { VoidCanvas } from "@/components/VoidCanvas";
import { ScrollDepthRail } from "@/components/ScrollDepthRail";

export const metadata: Metadata = {
  title: {
    default: "Manuel Puente — Full Stack JavaScript Developer",
    template: "%s — Manuel Puente",
  },
  description:
    "Full Stack JavaScript Developer specializing in Node.js RESTful APIs, React, Next.js, TypeScript, Shopify, and Stripe.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700;12..96,800&family=JetBrains+Mono:wght@400;500;600&family=Manrope:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-void font-sans text-ink antialiased">
        <Providers>
          <VoidCanvas />
          <ScrollDepthRail />
          <Navbar />
          <main className="relative z-10">{children}</main>
          <footer className="relative z-10 border-t border-white/10 bg-void/80 py-8">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-xs text-ink-subtle sm:flex-row sm:px-8">
              <p className="font-mono">
                © {new Date().getFullYear()} Manuel Puente
              </p>
              <p className="font-mono">
                Next.js · TypeScript · Tailwind CSS · Framer Motion
              </p>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
