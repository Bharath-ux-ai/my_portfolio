import { ArrowUp } from 'lucide-react';
import { CONTACT_LINKS, NAV_ITEMS } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <a className="brand-logo" href="#home" aria-label="Bharath Sundaramani, Home">
              BHARATH<span className="brand-logo__dot">.</span>
            </a>
            <p className="footer__tagline">Building ideas into digital experiences.</p>
          </div>

          <div className="footer__columns">
            <div className="footer__col">
              <span className="footer__col-title">Navigation</span>
              {NAV_ITEMS.slice(0, 4).map((item) => (
                <a key={item.id} href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </div>

            <div className="footer__col">
              <span className="footer__col-title">More</span>
              {NAV_ITEMS.slice(4).map((item) => (
                <a key={item.id} href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </div>

            <div className="footer__col">
              <span className="footer__col-title">Connect</span>
              {CONTACT_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.isExternal ? '_blank' : undefined}
                  rel={item.isExternal ? 'noopener noreferrer' : undefined}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>&copy; {currentYear} Bharath Sundaramani. All rights reserved.</span>
          <button type="button" className="back-to-top" onClick={handleBackToTop}>
            <span>Back to top</span>
            <ArrowUp aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
