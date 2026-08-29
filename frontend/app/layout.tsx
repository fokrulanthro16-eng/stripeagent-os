import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StripeAgent-OS | Autonomous AI Micro-Economic Payment Protocol",
  description: "The World's First Autonomous AI-to-AI Micro-Economic Payment Protocol on Stripe with Gemini multi-agent bargaining and sub-cent escrow settlement.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-[#090C10] text-[#F0F6FC] antialiased min-h-screen overflow-hidden select-none">
        {children}
      </body>
    </html>
  );
}
