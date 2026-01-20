import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portal HUT RSMS ke-36 | Informasi & Registrasi Lomba",
  description: "Portal resmi informasi dan registrasi lomba dalam rangka HUT RSMS (Rumah Sakit) ke-36. Daftar sekarang dan ikuti berbagai lomba menarik!",
  keywords: ["HUT RSMS", "lomba", "registrasi", "rumah sakit", "event", "kegiatan"],
  authors: [{ name: "webinstant.id" }],
  openGraph: {
    title: "Portal HUT RSMS ke-36",
    description: "Daftar lomba dan kegiatan HUT RSMS ke-36",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
