
import type { Metadata } from "next";
import "@/styles/globals.scss";
import Navbar from "@/components/Navbar/Navbar";
import Preloader from "@/components/Preloader/Preloader";
import Contact from "@/components/Contact/Contact";
import MusicPlayer from "@/components/MusicPlayer/MusicPlayer";
import SmoothScroll from "@/components/SmoothScroll/SmoothScroll";
import Cursor from "@/components/Cursor/Cursor";
import { Viewport } from "next";

export const metadata: Metadata = {
  // ... existing metadata
  title: "IGNITIA 2K26 | Unleash the Future",
  description: "Join us at Ignitia 2k26, the premier futuristic festival. Experience music, art, and technology like never before.",
  icons: {
    icon: '/images/icon.png',
    shortcut: '/images/icon.png',
    apple: '/images/icon.png',
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap" rel="stylesheet" />
      </head>
      <body>
        <SmoothScroll>
          <Preloader />
          <Navbar />
          {children}
          <Contact />
          <MusicPlayer />
        </SmoothScroll>
      </body>
    </html>
  );
}
