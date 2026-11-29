import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: 'REPLOG — Training Journal',
  description: 'A personal workout journal and performance tracker.',
  applicationName: 'REPLOG',
  appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'REPLOG' },
};

export const viewport: Viewport = {
  themeColor: '#101210',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body>{children}</body>
    </html>
  );
}
