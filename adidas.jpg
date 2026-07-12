import './globals.css';
import React from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'my-estore | Premium Shopping Store',
  description: 'A clean, modern e-commerce web application built with Next.js, TypeScript, and elegant CSS.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <CartProvider>
          <div className="layout-container">
            {/* Navigation Header */}
            <Navbar />

            {/* Core View Stage */}
            <main className="main-content">
              {children}
            </main>

            {/* Footer */}
            <footer className="footer">
              <div className="container footer-inner">
                <div className="brand-logo">
                  <span>
                    my-<span className="brand-accent">estore</span>
                  </span>
                </div>
                <p className="footer-copy">
                  &copy; {new Date().getFullYear()} my-estore. All rights reserved. Clean, lightweight Next.js App Router design.
                </p>
              </div>
            </footer>
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
