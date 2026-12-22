import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jazim Faheem | Cloud Solutions Architect",
  description:
    "Jazim Faheem is a Cloud Solutions Architect and Enterprise IT Consultant specializing in AWS, Azure, Microsoft 365, infrastructure, and DevOps.",
  applicationName: "Jazim Faheem Portfolio",
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
