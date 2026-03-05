import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { PrintJobProvider } from '@/contexts/PrintJobContext';
import Header from '@/components/layout/Header';

export const metadata: Metadata = {
  title: 'CampusPrintHub',
  description: 'A smart QR printing system for college students.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased h-full bg-background">
        <PrintJobProvider>
          <div className="flex flex-col h-full">
            <Header />
            <main className="flex-1">
              {children}
            </main>
          </div>
          <Toaster />
        </PrintJobProvider>
      </body>
    </html>
  );
}
