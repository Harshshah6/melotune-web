import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Head from "next/head";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Melotune - A clean, ad-free Android music streaming app",
  description: "Melotune - A clean, ad-free Android music streaming app powered by the unofficial JioSaavn API.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Head>
        <meta property="og:site_name" content="Melotune" />
        <meta property="og:title" content="Melotune" />
        <meta property="og:url" content="https://melotune.org" />
        <meta
          property="og:description"
          content="Melotune - A clean, ad-free Android music streaming app powered by the unofficial JioSaavn API. Inspired by Spotify's minimal interface, this app enables users to search, stream, and enjoy music seamlessly — all without login or tracking."
        />
        <meta property="og:image" itemProp="image" content="favicon.ico" />
        <meta property="og:type" content="website" />
        <meta property="og:updated_time" content="1440432930" />
        <meta
          name="description"
          content="Melotune - A clean, ad-free Android music streaming app powered by the unofficial JioSaavn API. Inspired by Spotify's minimal interface, this app enables users to search, stream, and enjoy music seamlessly — all without login or tracking."
        />
      </Head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
