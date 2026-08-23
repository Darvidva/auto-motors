import './globals.css';
import type { Metadata } from 'next';
import { absoluteUrl, siteConfig } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: 'DX STAR EMPORIUM | Car Sales, Machinery & Logistics in Nigeria',
    template: `%s | ${siteConfig.name}`,
  },
  description:
    'DX STAR EMPORIUM - Premium Car Sales, Construction Machinery Sales, Machinery Sales, Machinery Rental, Shipping & Logistics, and Equipment Trading in Nigeria.',
  applicationName: siteConfig.name,
  keywords: [
    'car sales Nigeria',
    'construction machinery sales Lagos',
    'machinery sales Nigeria',
    'machinery rental Lagos',
    'shipping and logistics Nigeria',
    'equipment trading Lagos',
    'heavy machines Lagos',
  ],
  icons: {
    icon: '/icon.svg',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    title: 'DX STAR EMPORIUM | Car Sales, Machinery & Logistics in Nigeria',
    description:
      'DX STAR EMPORIUM - Premium Car Sales, Construction Machinery Sales, Machinery Sales, Machinery Rental, Shipping & Logistics, and Equipment Trading in Nigeria.',
    locale: siteConfig.locale,
    images: [
      {
        url: absoluteUrl('/images/og-image.jpg'),
        width: 1200,
        height: 630,
        alt: 'DX STAR EMPORIUM - Car Sales, Construction Machinery & Shipping',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DX STAR EMPORIUM | Car Sales, Machinery & Logistics in Nigeria',
    description:
      'DX STAR EMPORIUM - Premium Car Sales, Construction Machinery Sales, Machinery Sales, Machinery Rental, Shipping & Logistics, and Equipment Trading in Nigeria.',
    images: [absoluteUrl('/images/og-image.jpg')],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  category: 'Automotive',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
