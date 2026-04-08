import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wall Calendar — Interactive Calendar Component",
  description: "A premium, interactive wall calendar component with day range selection, integrated notes, seasonal themes, and page-flip animations.",
  keywords: ["calendar", "wall calendar", "interactive", "date range", "notes", "react", "next.js"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
