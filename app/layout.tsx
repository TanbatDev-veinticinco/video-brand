import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Video Branding Tool",
  description: "Add your brand to videos with ease",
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
