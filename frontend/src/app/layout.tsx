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
  metadataBase: new URL("https://momentum-productivity-suite.vercel.app"),
  title: {
    default: "Momentum — A calmer way to make progress",
    template: "%s | Momentum",
  },
  description:
    "Momentum brings tasks, habits, focus sessions, and reflection into one thoughtful productivity workspace.",
  applicationName: "Momentum",
  keywords: ["productivity", "task management", "habit tracking", "focus timer"],
  openGraph: {
    title: "Momentum — A calmer way to make progress",
    description:
      "A focused workspace for turning intention into consistent progress.",
    type: "website",
    siteName: "Momentum",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
