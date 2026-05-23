import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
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
  title: "Naing Aung Lwin | Full-Stack Software Engineer Portfolio",
  description:
    "Explore the full-stack developer portfolio of Naing Aung Lwin. Discover high-performance web applications built with Next.js, Go, TypeScript, PostgreSQL, and AWS.",
  keywords: [
    "Naing Aung Lwin",
    "Full-Stack Developer",
    "Software Engineer",
    "Next.js Portfolio",
    "React Engineer",
    "Node.js Developer",
    "Golang Developer"
  ],
  authors: [{ name: "Naing Aung Lwin" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

