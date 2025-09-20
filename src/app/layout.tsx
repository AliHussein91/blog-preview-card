import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
});



export const metadata: Metadata = {
  title: "Blog preview card",
  description: "A card to preview blog details",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <link rel="shortcut icon" href="/favicon.png" type="image/x-icon" />
      <body
        className={`${figtree.className} antialiased flex justify-center items-center h-screen bg-(--color-yellow)`}
      >
        {children}
      </body>
    </html>
  );
}
