import Link from 'next/link';
import './globals.css';

export const metadata = { title: 'Parenting Path', description: 'Practical tips for raising happy, healthy children.' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <header>
          <div className="header-inner">
            <Link href="/" className="logo">Parenting Path</Link>
            <nav className="main-nav" aria-label="Main navigation">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="footer-inner">
            <div className="footer-col">
              <h3>Parenting Path</h3>
              <p>Practical tips for raising happy, healthy children — because every parent deserves support.</p>
            </div>
            <div className="footer-col">
              <h3>Quick Links</h3>
              <nav aria-label="Footer navigation">
                <Link href="/">Home</Link>
                <Link href="/about">About</Link>
                <Link href="/contact">Contact</Link>
              </nav>
            </div>
            <div className="footer-col">
              <h3>Disclaimer</h3>
              <p>Some links on this site are affiliate links. We may earn a small commission at no extra cost to you.</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Parenting Path. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
