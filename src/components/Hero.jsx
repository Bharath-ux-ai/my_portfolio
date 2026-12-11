import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import SplitText from './SplitText';

const HEADING_LINES = [
  [
    { text: 'Crafting', accent: false, delay: '0.42s' },
    { text: 'Digital', accent: true, delay: '0.52s' },
  ],
  [{ text: 'Experiences.', accent: true, delay: '0.62s' }],
  [
    { text: 'Building', accent: false, delay: '0.72s' },
    { text: "What's", accent: false, delay: '0.82s' },
    { text: 'Next.', accent: true, delay: '0.92s' },
  ],
];

export default function Hero() {
  const tiltRef = useRef(null);
  const stageRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const canHover = window.matchMedia('(hover: hover)').matches;

    const handleMouseMove = (event) => {
      if (!canHover || !tiltRef.current) return;
      const rect = tiltRef.current.getBoundingClientRect();
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      const mx = ((event.clientX - rect.left) / rect.width) * 100;
      const my = ((event.clientY - rect.top) / rect.height) * 100;

      tiltRef.current.style.setProperty('--px', `${(nx * -10).toFixed(2)}px`);
      tiltRef.current.style.setProperty('--py', `${(ny * -8).toFixed(2)}px`);
      tiltRef.current.style.setProperty('--rx', `${(ny * -4.5).toFixed(2)}deg`);
      tiltRef.current.style.setProperty('--ry', `${(nx * 5).toFixed(2)}deg`);
      tiltRef.current.style.setProperty('--mx', `${Math.max(0, Math.min(100, mx)).toFixed(1)}%`);
      tiltRef.current.style.setProperty('--my', `${Math.max(0, Math.min(100, my)).toFixed(1)}%`);
    };

    const handleMouseLeave = () => {
      if (!tiltRef.current) return;
      tiltRef.current.style.setProperty('--px', '0px');
      tiltRef.current.style.setProperty('--py', '0px');
      tiltRef.current.style.setProperty('--rx', '0deg');
      tiltRef.current.style.setProperty('--ry', '0deg');
      tiltRef.current.style.setProperty('--mx', '50%');
      tiltRef.current.style.setProperty('--my', '35%');
    };

    const handleScroll = () => {
      if (!stageRef.current) return;
      const progress = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
      stageRef.current.style.setProperty('--scroll-shift', `${(progress * 26).toFixed(2)}px`);
      stageRef.current.style.setProperty('--scroll-scale', (1 - progress * 0.035).toFixed(4));
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section id="home" className="hero">
      <div className="hero__ambient" aria-hidden="true" />

      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__tag fade-up" style={{ '--delay': '0.45s' }}>
            <span className="hero__tag-bar" aria-hidden="true" />
            FULL STACK DEVELOPER / COIMBATORE, INDIA
          </p>

          <h1 className="hero__title" aria-label="Crafting Digital Experiences. Building What's Next.">
            {HEADING_LINES.map((line, lineIndex) => (
              <span className="line-mask" key={lineIndex} aria-hidden="true">
                {line.map((word, wordIndex) => (
                  <span key={word.text}>
                    <span
                      className={`word-reveal ${word.accent ? 'hero__title-accent' : ''}`}
                      style={{ '--delay': word.delay }}
                    >
                      {word.text}
                    </span>
                    {wordIndex < line.length - 1 ? ' ' : ''}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <SplitText
            as="p"
            className="hero__description"
            mode="hero"
            baseDelayMs={880}
            staggerMs={26}
            text="I develop modern web experiences that bring ideas to life — from intuitive interfaces to functional digital solutions."
          />

          <div className="hero__actions fade-up" style={{ '--delay': '1.22s' }}>
            <a className="btn btn-primary" href="#projects">
              Explore My Work
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a className="btn btn-ghost" href="#contact">
              Let&apos;s Connect
            </a>
          </div>

          <div className="hero__availability fade-up" style={{ '--delay': '1.38s' }}>
            <span className="hero__availability-dot" aria-hidden="true" />
            <span>Open to Freelance Opportunities</span>
          </div>
        </div>

        <div className="hero__portrait-col">
          <div ref={stageRef} className="hero__portrait-stage">
            <div className="hero__portrait-float">
              <div className="hero__portrait-aura" aria-hidden="true" />

              <div ref={tiltRef} className="hero__portrait-tilt">
                <div className="hero__portrait-flipper">
                  <div className="hero__portrait-face hero__portrait-face--front">
                    <div className="hero__portrait-ring" aria-hidden="true" />
                    <div className="hero__portrait-inner">
                      <picture>
                        <source srcSet="/images/bharath-profile.webp" type="image/webp" />
                        <img
                          className="hero__portrait-img"
                          src="/images/bharath-profile.png"
                          alt="Full studio portrait of Bharath Sundaramani wearing a black formal suit and white shirt"
                          width="768"
                          height="1024"
                          fetchPriority="high"
                        />
                      </picture>
                      <span className="hero__portrait-spotlight" aria-hidden="true" />
                      <span className="hero__portrait-sheen" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="hero__portrait-shadow" aria-hidden="true" />

            <div className="hero__portrait-caption fade-up" style={{ '--delay': '1.25s' }}>
              <span>Bharath Sundaramani</span>
              <span className="hero__portrait-role">Full Stack Developer</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__scroll fade-up" style={{ '--delay': '1.55s' }} aria-hidden="true">
        <span>SCROLL</span>
        <span className="hero__scroll-line" />
      </div>
    </section>
  );
}
