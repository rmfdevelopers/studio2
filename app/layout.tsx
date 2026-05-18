import { Playfair_Display, Outfit } from 'next/font/google';
import './globals.css';

const headingFont = Playfair_Display({ 
  subsets: ['latin'], 
  variable: '--font-heading',
  weight: ['400', '700', '900'] 
});

const bodyFont = Outfit({ 
  subsets: ['latin'], 
  variable: '--font-body',
  weight: ['300', '400', '500', '600', '700'] 
});

export const metadata = {
  title: 'Studio2 | Capturing Moments. Defining Legacies.',
  description: 'Lagos-based luxury creative agency specializing in high-end photography and cinematic storytelling.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${headingFont.variable} ${bodyFont.variable} font-sans bg-black text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}