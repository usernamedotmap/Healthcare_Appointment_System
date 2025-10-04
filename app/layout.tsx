
import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider"

import { Plus_Jakarta_Sans } from "next/font/google";
import { Merriweather } from 'next/font/google';
import "./globals.css";

import {cn} from "@/lib/utils";

  const plusJakartaSans = Plus_Jakarta_Sans({
    variable: "--font-sans",
    subsets: ["latin"],
    weight: ['300','400', '500', '600', '700']
  });

  const merriWeahter = Merriweather({
    variable: "--font-sans",
    subsets: ["latin"],
    weight: ['300','400', '500', '600', '700']

  });



export const metadata: Metadata = {
  title: "HealthCLiff",
  description: "Health Care System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{colorScheme: "dark"}}>
      <body className={cn('bg-dark-300 font-sans', merriWeahter.variable)}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
