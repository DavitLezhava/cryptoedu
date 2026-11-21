import type { Metadata } from "next";
import { PreferencesProvider } from "@/lib/preferences";
import "./globals.css";

export const metadata: Metadata = {
  title: "CryptoEdu",
  description: "Discover cryptocurrency, blockchain, and Web3 through simple education.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased transition-colors">
        <PreferencesProvider>{children}</PreferencesProvider>
      </body>
    </html>
  );
}