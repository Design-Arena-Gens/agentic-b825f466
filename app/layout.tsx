import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portrait Generator",
  description: "AI-powered professional portrait generation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
