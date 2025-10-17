// ai_marketing_automation/frontend/src/app/layout.tsx

'use client';

import '../styles/globals.css';
import Navbar from '@/components/Navbar';
import ProtectedRoute from '@/components/ProtectedRoute';
import React from 'react';
import { usePathname } from 'next/navigation';
import Head from 'next/head';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const isAuthPage = path === '/login' || path === '/register';

  return (
    <html lang="en">
      <Head>
        <title>Social Scheduler</title>
        <meta name="description" content="Automate social posts — modern UI demo" />
      </Head>
      <body>
        {!isAuthPage && <Navbar />}
        <main className="container">
          <div style={{ marginTop: 18 }}>
            {isAuthPage ? children : <ProtectedRoute>{children}</ProtectedRoute>}
          </div>
        </main>
      </body>
    </html>
  );
}
