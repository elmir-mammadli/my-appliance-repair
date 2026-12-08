import type { Metadata } from 'next';
import { BUSINESS, SERVICE_AREA_COUNT, SERVICE_CALL_FEE } from '@/lib/business';
import { Lexend, Source_Sans_3 } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import CookieConsent from '@/components/CookieConsent';
import ConversionTracking from '@/components/ConversionTracking';

const lexend = Lexend({
  subsets: ['latin'],
  variable: '--font-lexend',
  display: 'swap',
});

const sourceSans3 = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-source-sans-3',
  display: 'swap',
});

const serviceDescription = `Appliance repair in ${SERVICE_AREA_COUNT} Connecticut communities. $${SERVICE_CALL_FEE} service call; repair quote provided on-site. Insured technicians, 90-day parts and labor warranty.`;

// Keep the default under 60 characters once the template appends the brand.
const defaultTitle = `Same-Day Appliance Repair in CT | ${BUSINESS.shortName}`;

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.url),
  title: {
    default: defaultTitle,
    template: `%s | ${BUSINESS.shortName}`,
  },
  description:
    serviceDescription,
  authors: [{ name: BUSINESS.name, url: BUSINESS.url }],
  creator: BUSINESS.name,
  publisher: BUSINESS.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: BUSINESS.url,
    siteName: BUSINESS.name,
    title: defaultTitle,
    description:
      serviceDescription,
    images: [
      {
        url: '/images/appliance-repair-connecticut-og.jpg',
        width: 1200,
        height: 630,
        alt: `${BUSINESS.name} - Connecticut Appliance Repair Services`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description:
      serviceDescription,
    images: ['/images/appliance-repair-connecticut-og.jpg'],
  },
  verification: {},
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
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
      className={`h-full antialiased scroll-smooth ${lexend.variable} ${sourceSans3.variable}`}
    >
      <body className="min-h-full flex flex-col bg-blue-50">
        {children}
        <CookieConsent />
        <ConversionTracking />
        {/* Housecall Pro chat bubble. Loads in idle time so it never competes with the hero. */}
        <Script
          id="housecall-pro-chat-bubble"
          src="https://chat.housecallpro.com/proChat.js"
          strategy="lazyOnload"
          data-color="#0057FF"
          data-organization="df1659f3-6394-40e5-8a29-57e343c26b67"
        />
      </body>
    </html>
  );
}
