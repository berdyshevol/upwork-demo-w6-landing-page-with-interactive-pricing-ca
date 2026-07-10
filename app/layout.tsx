import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "GymStack — Run every gym location on one platform",
  description:
    "Membership, scheduling, and billing for multi-location gyms, with transparent volume pricing. Interactive pricing calculator demo.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-900 antialiased">{children}</body>
    </html>
  );
}
