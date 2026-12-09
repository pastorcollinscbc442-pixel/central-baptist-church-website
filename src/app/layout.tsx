import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Central Baptist Church, Oyarifa-Accra",
  description: "Central Baptist Church, Oyarifa-Accra — a Bible-believing Baptist church committed to Christ-centred worship, biblical discipleship, and gospel witness.",
  applicationName: "Central Baptist Church Oyarifa",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
