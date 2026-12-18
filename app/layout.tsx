import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "THE UNMADE® — A museum of things that never existed",
  description: "An archive of impossible objects, unfinished ideas, and alternate realities.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
