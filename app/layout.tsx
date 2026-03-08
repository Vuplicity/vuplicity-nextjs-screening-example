import type { ReactNode } from 'react';

export const metadata = {
  title: 'Vuplicity Next.js Screening Example',
  description: 'Hosted screening session starter for Next.js.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: 'ui-sans-serif, system-ui, sans-serif',
          background: '#f5f1e8',
          color: '#102016',
        }}
      >
        {children}
      </body>
    </html>
  );
}
