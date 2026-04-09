import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tools Hub',
  description: 'PDF, content, and utility tools with AdSense-ready slots and premium plans.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-gray-50 text-gray-900">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
