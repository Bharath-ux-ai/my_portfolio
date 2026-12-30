import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, RotateCw } from 'lucide-react';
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
  const [isFlipped, setIsFlipped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleButtonMove = (event) => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    const dx = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
    const dy = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
    target.style.setProperty('--mag-x', `${dx.toFixed(1)}px`);
    target.style.setProperty('--mag-y', `${dy.toFixed(1)}px`);
  };

  const handleButtonLeave = (event) => {
    event.currentTarget.style.setProperty('--mag-x', '0px');
    event.currentTarget.style.setProperty('--mag-y', '0px');
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || isHovered) return undefined;

    const intervalId = window.setInterval(() => {
      setIsFlipped((prev) => !prev);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [isHovered]);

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
            <a
              className="btn btn-primary"
              href="#projects"
              onMouseMove={handleButtonMove}
              onMouseLeave={handleButtonLeave}
            >
              Explore My Work
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a
              className="btn btn-ghost"
              href="#contact"
              onMouseMove={handleButtonMove}
              onMouseLeave={handleButtonLeave}
            >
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

              <div
                ref={tiltRef}
                className="hero__portrait-tilt"
                onClick={() => setIsFlipped((prev) => !prev)}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <div
                  className="hero__portrait-flipper"
                  style={{ '--flip-deg': isFlipped ? '180deg' : '0deg' }}
                >
                  <div className="hero__portrait-face hero__portrait-face--front">
                    <div className="hero__portrait-ring" aria-hidden="true" />
                    <div className="hero__portrait-inner">
                      <picture>
                        <source srcSet="/images/bharath-profile.webp" type="image/webp" />
                        <img
                          className="hero__portrait-img"
                          src="/images/bharath-profile.jpg"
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

                  <div className="hero__portrait-face hero__portrait-face--back">
                    <div className="hero__portrait-ring" aria-hidden="true" />
                    <div className="hero__portrait-inner hero__card-back">
                      <div className="hero__card-back-top">
                        <span className="hero__card-brand">
                          BHARATH<span>.</span>
                        </span>
                      </div>

                      <div className="hero__card-back-main">
                        <span className="hero__card-label">DEVELOPER PROFILE</span>
                        <h2 className="hero__card-name">Bharath Sundaramani</h2>
                        <p className="hero__card-title">Full Stack Developer</p>
                        <p className="hero__card-bio">
                          Building modern web experiences by combining thoughtful design, React
                          frontend engineering, and full-stack development.
                        </p>
                      </div>

                      <dl className="hero__card-specs">
                        <div>
                          <dt>Based In</dt>
                          <dd>Coimbatore, India</dd>
                        </div>
                        <div>
                          <dt>Core Stack</dt>
                          <dd>React.js · TypeScript · CSS3</dd>
                        </div>
                        <div>
                          <dt>Backend &amp; DB</dt>
                          <dd>Node.js · Supabase · MySQL</dd>
                        </div>
                      </dl>

                      <div className="hero__card-back-foot">
                        <a
                          className="btn btn-primary hero__card-cta"
                          href="#contact"
                          onClick={(event) => event.stopPropagation()}
                        >
                          Let&apos;s Talk
                          <ArrowUpRight aria-hidden="true" />
                        </a>
                        <span className="hero__card-hint">
                          <RotateCw size={13} aria-hidden="true" />
                          Flip back
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="hero__portrait-shadow" aria-hidden="true" />

            <div className="hero__portrait-caption fade-up" style={{ '--delay': '1.25s' }}>
              <span>Bharath Sundaramani</span>
              <button
                type="button"
                className="hero__portrait-flip-btn"
                onClick={() => setIsFlipped((prev) => !prev)}
                aria-label={isFlipped ? 'Flip to portrait photo' : 'Flip to profile card'}
              >
                <RotateCw size={12} aria-hidden="true" />
                <span>{isFlipped ? 'View Photo' : 'Tap to Flip'}</span>
              </button>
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
