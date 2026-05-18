import { Inter } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';
import { SmoothScrollProvider } from '@/context/SmoothScrollContext';
import CustomCursor from '@/components/ui/CustomCursor';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600'],
});

/* Syne via Google Fonts for display headings */
import { Syne } from 'next/font/google';
const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

import { JetBrains_Mono } from 'next/font/google';
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
  weight: ['400', '500'],
});

export const metadata = {
  title: 'Kannan Thangavel — UI/UX & Product Designer',
  description:
    'UI/UX & Product Designer focused on scalable SaaS experiences, recruitment platforms, and business-aware design thinking. Based in Tamil Nadu, India.',
  keywords: [
    'UI UX Designer',
    'Product Designer',
    'SaaS Designer',
    'Kannan Thangavel',
    'Tamil Nadu',
    'CareerConnect AI',
  ],
  authors: [{ name: 'Kannan Thangavel' }],
  openGraph: {
    title: 'Kannan Thangavel — UI/UX & Product Designer',
    description:
      'UI/UX & Product Designer focused on scalable SaaS, recruitment platforms, and business-aware design.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${syne.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-canvas-0 text-white antialiased overflow-x-hidden">
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
