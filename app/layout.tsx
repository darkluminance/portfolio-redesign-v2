import type { Metadata } from "next";
import { Libre_Caslon_Display } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import { LayoutWrapper } from "@/components/layout-wrapper";

const avantGarde = localFont({
  variable: "--font-avant-garde",
  src: [
    { path: "./fonts/AVGARDN_2.woff", weight: "400", style: "normal" },
    { path: "./fonts/AVGARDD_2.woff", weight: "600", style: "normal" },
    { path: "./fonts/AVGARDDO_2.woff", weight: "600", style: "italic" },
  ],
});

const libreCaslon = Libre_Caslon_Display({
  variable: "--font-libre-caslon",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Raiyan Abrar",
  description: "Raiyan Abrar's Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="[scrollbar-gutter:stable] motion-safe:scroll-smooth"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body
        className={`${avantGarde.variable} ${libreCaslon.variable} antialiased`}
      >
        <ThemeProvider>
          <LayoutWrapper buildYear={new Date().getFullYear()}>{children}</LayoutWrapper>
          <ThemeToggle />
        </ThemeProvider>
      </body>
    </html>
  );
}
