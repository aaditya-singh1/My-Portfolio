import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aaditya Singh — Developer Portfolio",
  description: "Portfolio of Aaditya Singh, final-year Computer Science and Engineering student.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
