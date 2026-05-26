import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ParticlesBackground } from "@/components/ui/ParticlesBackground";
import { PageLoader } from "@/components/ui/PageLoader";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Boaz Kipchumba | Software Engineer",
  description:
    "Software Engineer with 2+ years of experience building scalable backend systems, APIs, distributed applications, and data-driven solutions. Based in Kenya.",
  keywords: [
    "Boaz Kipchumba",
    "Software Engineer",
    "Backend Developer",
    "Java",
    "Spring Boot",
    "Python",
    "Kenya",
    "Full Stack",
    "Data Engineering",
  ],
  authors: [{ name: "Boaz Kipchumba" }],
  openGraph: {
    title: "Boaz Kipchumba | Software Engineer",
    description:
      "Building scalable backend systems, APIs, and data-driven applications.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Boaz Kipchumba | Software Engineer",
    description:
      "Backend & full-stack engineer specializing in Java, Spring Boot, Python, and distributed systems.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <ThemeProvider>
          <PageLoader />
          <ParticlesBackground />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
