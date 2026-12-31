import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import '@/styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Prince — Web Designer & Full-Stack Developer',
    template: '%s | Prince Portfolio',
  },
  description:
    'Freelance Web Designer and Full-Stack Developer crafting high-performance, visually refined websites, UI/UX systems, and digital products.',
  keywords: [
    'Prince',
    'Web Designer',
    'Web Developer',
    'UI/UX Design',
    'Next.js',
    'Full-Stack Developer',
    'Portfolio',
  ],
  openGraph: {
    title: 'Prince — Web Designer & Full-Stack Developer',
    description:
      'Designing Digital Experiences That Stand Out. Freelance UI/UX Design, Website Design, and Full-Stack Website Development.',
    type: 'website',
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
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#09090D] font-sans text-[#F4F4F6] antialiased">
        {children}
      </body>
    </html>
  );
}
