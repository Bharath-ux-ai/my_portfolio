import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0, opacity: 0 });

  const linkRefs = useRef({});
  const progressRef = useRef(null);

  const updateIndicator = useCallback((id) => {
    const target = linkRefs.current[id];
    if (!target) return;
    setIndicatorStyle({
      left: target.offsetLeft + 12,
      width: Math.max(0, target.offsetWidth - 24),
      opacity: 1,
    });
  }, []);

  useEffect(() => {
    let rafId = 0;
    const updateScrollState = () => {
      rafId = 0;
      const y = window.scrollY;
      setIsScrolled(y > 28);
      if (progressRef.current) {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? Math.min(1, Math.max(0, y / scrollable)) : 0;
        progressRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-42% 0px -52% 0px',
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    updateIndicator(activeId);
    const handleResize = () => updateIndicator(activeId);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeId, updateIndicator]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleMobileLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`navbar ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a className="brand-logo" href="#home" aria-label="Bharath Sundaramani, Home">
            BHARATH<span className="brand-logo__dot">.</span>
          </a>

          <div className="navbar__right">
            <nav className="navbar__links" aria-label="Primary Navigation">
              {NAV_ITEMS.map((item, index) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  ref={(el) => {
                    linkRefs.current[item.id] = el;
                  }}
                  style={{ '--nav-index': index }}
                  className={`navbar__link ${activeId === item.id ? 'is-active' : ''}`}
                  aria-current={activeId === item.id ? 'page' : undefined}
                >
                  {item.label}
                </a>
              ))}
              <span
                className="navbar__indicator"
                style={{
                  left: `${indicatorStyle.left}px`,
                  width: `${indicatorStyle.width}px`,
                  opacity: indicatorStyle.opacity,
                }}
                aria-hidden="true"
              />
            </nav>

            <a className="btn btn-primary navbar__cta" href="#contact">
              Let&apos;s Talk
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            className="navbar__burger"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="navbar__burger-line navbar__burger-line--top" />
            <span className="navbar__burger-line navbar__burger-line--bottom" />
          </button>
        </div>
        <span ref={progressRef} className="navbar__progress" aria-hidden="true" />
      </header>

      <div
        id="mobile-navigation-drawer"
        className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        aria-hidden={!menuOpen}
      >
        <nav className="mobile-menu__nav" aria-label="Mobile Primary Navigation">
          {NAV_ITEMS.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              style={{ '--index': index }}
              className={`mobile-menu__link ${activeId === item.id ? 'is-active' : ''}`}
              onClick={handleMobileLinkClick}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span className="mobile-menu__index">0{index + 1}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="mobile-menu__footer">
          <a
            className="btn btn-primary"
            href="#contact"
            onClick={handleMobileLinkClick}
            tabIndex={menuOpen ? 0 : -1}
          >
            Let&apos;s Talk
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </>
  );
}
