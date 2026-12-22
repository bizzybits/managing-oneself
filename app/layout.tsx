import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Managing Oneself — A personal inventory",
  description: "A guided reflection on strengths, working style, values, fit, and contribution, inspired by Peter Drucker.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className="min-h-screen bg-slate-50 text-slate-900">{children}</body></html>;
}
