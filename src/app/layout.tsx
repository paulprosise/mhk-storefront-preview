import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Make Him Known | Scripture Apparel & Biblical Resources",
  description:
    "Original scripture apparel and biblical resources from Paul Prosise. Shop Kingdom, Revival, Sent, Abide Women's, and Render Unto Caesar.",
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1F3A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/fonts/fonts.css" />
      </head>
      <body className="antialiased selection:bg-[#C4A35A]/30 selection:text-[#0B1F3A]">
        {children}
      </body>
    </html>
  );
}
