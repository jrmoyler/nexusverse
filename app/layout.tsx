import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const poppins = Poppins({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
});

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'http://localhost:3000'),
  title: 'NexusVerse - Discover 150+ AI Tools',
  description: 'Explore our curated collection of 150+ cutting-edge AI tools for every need. Find the perfect AI solution for your business.',
  keywords: ['AI tools', 'artificial intelligence', 'AI directory', 'machine learning', 'productivity'],
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  openGraph: {
    title: 'NexusVerse - Discover 150+ AI Tools',
    description: 'Explore our curated collection of 150+ cutting-edge AI tools for every need',
    images: ['/og-image.png'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NexusVerse - Discover 150+ AI Tools',
    description: 'Explore our curated collection of 150+ cutting-edge AI tools',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script src="https://apps.abacus.ai/chatllm/appllm-lib.js" async />
      </head>
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased bg-gray-950 text-gray-100`} suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}