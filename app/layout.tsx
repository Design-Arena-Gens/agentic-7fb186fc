import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Simple AI Agent',
  description: 'A minimal agent with tools'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
