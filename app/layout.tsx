import type { Metadata } from 'next';
import { Inter, Noto_Sans_Bengali } from 'next/font/google';
import { Providers } from '@/components/Providers';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ['bengali'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-bengali',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'HelloCare — Care Today. Healthier Tomorrow.',
  description:
    'A Bangla-first frontend coordination prototype for urgent blood requests in Bangladesh. জরুরি সময়ে, পাশে আছি।',
  icons: {
    icon: [{ url: '/brand/hellocare-logo.svg', type: 'image/svg+xml' }],
    shortcut: '/brand/hellocare-logo.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${notoSansBengali.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="bg-blobs" aria-hidden="true">
          <span className="bg-blob bg-blob-1" />
          <span className="bg-blob bg-blob-2" />
          <span className="bg-blob bg-blob-3" />
        </div>
        <Providers>
          <div className="relative z-10 flex min-h-screen flex-col">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
