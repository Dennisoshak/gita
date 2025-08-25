import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: 'Art & CBT Therapy | Healing Through Creative Expression',
    template: '%s | Art & CBT Therapy',
  },
  description: 'Professional art and cognitive behavioral therapy services to help you achieve mental well-being and personal growth through creative expression and evidence-based techniques.',
  keywords: ['art therapy', 'CBT', 'cognitive behavioral therapy', 'mental health', 'therapy', 'counseling', 'art therapy for anxiety', 'art therapy for depression'],
  authors: [{ name: 'Your Name' }],
  creator: 'Your Name',
  publisher: 'Your Name',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://your-therapy-website.com',
    siteName: 'Art & CBT Therapy',
    title: 'Art & CBT Therapy | Healing Through Creative Expression',
    description: 'Professional art and cognitive behavioral therapy services for mental well-being and personal growth.',
    images: [
      {
        url: 'https://your-therapy-website.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Art & CBT Therapy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Art & CBT Therapy | Healing Through Creative Expression',
    description: 'Professional art and cognitive behavioral therapy services for mental well-being and personal growth.',
    images: ['https://your-therapy-website.com/twitter-image.jpg'],
    creator: '@yourtwitterhandle',
  },
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#1a202c' },
  ],
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
