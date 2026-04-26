import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "VakilDesk | AI Contract Review",
  description: "AI-powered contract analysis for Indian advocates under Indian law",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-gradient-to-b from-slate-900 to-slate-800`}>
        {children}
      </body>
    </html>
  );
}
