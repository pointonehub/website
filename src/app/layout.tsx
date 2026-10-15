import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Point One | Elite Advisory & Business Architecture",
  description: "The quiet mechanism behind extraordinary business transformation.",
  icons: {
    icon: "/point-one-logo.png",
    shortcut: "/point-one-logo.png",
    apple: "/point-one-logo.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
