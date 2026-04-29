import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KinCal | Kindred Calendar",
  description: "Create a small calendar for family and cultural celebrations across the countries you care about."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
