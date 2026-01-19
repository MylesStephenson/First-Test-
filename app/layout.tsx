import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stablecoin Dashboard",
  description: "Real-time stablecoin market data and analytics",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
