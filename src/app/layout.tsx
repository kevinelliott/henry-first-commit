import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "git init - First Commits of Famous Software",
  description: "Explore the very first commits of software that changed the world. See the humble beginnings of Linux, React, Git, and more.",
  keywords: ["git", "first commit", "open source", "software history", "programming", "Linux", "React", "Node.js"],
  openGraph: {
    title: "git init - First Commits of Famous Software",
    description: "Every great project started somewhere. See the humble beginnings of the tools you use every day.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "git init - First Commits of Famous Software",
    description: "Every great project started somewhere. See the humble beginnings of the tools you use every day.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-900 text-white`}
      >
        {children}
      </body>
    </html>
  );
}
