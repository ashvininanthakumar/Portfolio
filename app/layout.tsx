import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body"
});

const headingFont = Inter({
  subsets: ["latin"],
  variable: "--font-heading"
});


export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bodyFont.variable} ${headingFont.variable}`}>
      <body className="min-h-screen font-[var(--font-body)] text-[var(--foreground)] antialiased">
        {children}
      </body>
    </html>
  );
}