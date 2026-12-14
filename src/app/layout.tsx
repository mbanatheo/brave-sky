import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BRAVE SKY — Client Portal & Study Abroad Guidance",
  description:
    "Study and career guidance for East Africa. Sign in to access your BRAVE SKY client portal, application checklist, and next steps.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
