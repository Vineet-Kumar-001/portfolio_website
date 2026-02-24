import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Vineet Kumar · AIML Engineer",
  description:
    "Personal portfolio of Vineet Kumar, an AIML engineer focused on applied machine learning and production-grade systems."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100">
        <Header />
        {children}
      </body>
    </html>
  );
}

