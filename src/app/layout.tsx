import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Central Baptist Church | Oyarifa, Accra",
  description:
    "Join Central Baptist Church in Oyarifa, Accra for Christ-centered worship, biblical teaching, discipleship, and fellowship.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
