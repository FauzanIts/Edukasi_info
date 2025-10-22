import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Navigation } from "@/components/layout/Navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Edukasi Gizi Seimbang - Puskesmas Tinggede",
  description: "Platform edukasi gizi seimbang untuk mencegah wasting dan malnutrisi pada balita di Puskesmas Tinggede",
  keywords: ["gizi balita", "wasting", "malnutrisi", "puskesmas", "kesehatan anak"],
  authors: [{ name: "Puskesmas Tinggede" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Edukasi Gizi Seimbang - Puskesmas Tinggede",
    description: "Platform edukasi gizi seimbang untuk mencegah wasting dan malnutrisi pada balita",
    url: "https://puskesmas-tinggede-gizi.vercel.app",
    siteName: "Puskesmas Tinggede",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Edukasi Gizi Seimbang - Puskesmas Tinggede",
    description: "Platform edukasi gizi seimbang untuk mencegah wasting dan malnutrisi pada balita",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Navigation />
          <main className="min-h-screen">
            {children}
          </main>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
