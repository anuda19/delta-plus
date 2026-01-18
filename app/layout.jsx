import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

export const metadata = {
  title: 'DeltaPlus | Professional Trading Education',
  description: 'Learn trading with discipline and data-driven strategies. Master stocks, crypto, price action, and risk management.',
  keywords: ['trading', 'stocks', 'crypto', 'forex', 'technical analysis', 'trading education'],
};

/**
 * Root layout component
 * Wraps all pages with consistent layout and providers
 */
export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow pt-16">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
