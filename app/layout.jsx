import './globals.css';
import { StoreProvider } from '../src/context/StoreContext';
import { GlobalModals } from '../src/components/SiteChrome';

export const metadata = {
  title: 'LuxeHub London | Buy • Sell • Trade Luxury Jewellery & Watches — Hatton Garden EC1N',
  description:
    'LuxeHub London by Suleman Shaikh — 15+ years experience in Hatton Garden, London EC1N. Buy, Sell & Trade Luxury Jewellery and Watches. Call 07352 893835. Not affiliated with any brands sold.',
  icons: {
    icon: '/luxehub/luxehub-logo.jpg',
    shortcut: '/luxehub/luxehub-logo.jpg',
    apple: '/luxehub/luxehub-logo.jpg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Montserrat:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        <StoreProvider>
          {children}
          <GlobalModals />
        </StoreProvider>
      </body>
    </html>
  );
}
