import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BCM Salem Kohhran",
  description: "Official digital platform of BCM Salem Kohhran."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
