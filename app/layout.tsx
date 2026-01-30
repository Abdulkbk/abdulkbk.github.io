import type { Metadata } from "next";
import { JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abdulbasit Khalid | Software Engineer",
  description:
    "Personal portfolio of Abdulbasit Khalid - Software Engineer specializing in full stack development and distributed systems.",
  keywords: [
    "software engineer",
    "full stack developer",
    "web developer",
    "open source",
    "portfolio",
  ],
  authors: [{ name: "Abdulbasit Khalid" }],
  openGraph: {
    type: "website",
    title: "Abdulbasit Khalid | Software Engineer",
    description:
      "Personal portfolio of Abdulbasit Khalid - Software Engineer specializing in full stack development and distributed systems.",
    siteName: "abdulkbk.dev",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${jetbrainsMono.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
