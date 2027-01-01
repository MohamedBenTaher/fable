import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/nabvar";
import { SiteFooter } from "@/components/site-footer";
import Providers from "@/components/providers";
import "react-loading-skeleton/dist/skeleton.css";
import { Toaster } from "@/components/ui/toaster";
import { PaddleProvider } from "@/components/paddle-provider";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Fable",
  description: "Upload a PDF and ask questions about it.",
  openGraph: {
    title: "Fable",
    description: "Upload a PDF and ask questions about it.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex min-h-dvh flex-col bg-background font-sans text-foreground antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <PaddleProvider>
            <Providers>
              <div className="flex min-h-dvh flex-col">
                <a
                  href="#content"
                  className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-toast focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
                >
                  Skip to content
                </a>
                <Navbar />
                <div id="content" className="flex min-h-0 flex-1 flex-col">
                  {children}
                </div>
                <SiteFooter />
                <Toaster />
              </div>
            </Providers>
          </PaddleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
