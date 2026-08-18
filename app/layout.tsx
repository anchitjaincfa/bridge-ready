import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BridgeReady | Synthetic pilot",
  description: "A synthetic demonstration of specialist-operated readiness casework.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
