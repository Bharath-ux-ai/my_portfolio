import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { CONTACT_LINKS } from '../data/portfolioData';
import SplitText from './SplitText';

const EMAIL_ADDRESS = 'bharathsundaramani@gmail.com';

const ICONS = {
  Mail,
  Linkedin,
  Github,
  MessageCircle,
};

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(EMAIL_ADDRESS);
      } else {
        const input = document.createElement('input');
        input.value = EMAIL_ADDRESS;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <span className="section-label reveal">06 / LET&apos;S CONNECT</span>
        <SplitText
          as="h2"
          className="contact-heading"
          staggerMs={75}
          text="Have something worth building?"
        />
        <div className="contact-intro reveal" style={{ '--stagger': 2 }}>
          <p className="contact-copy">
            I&apos;m open to freelance opportunities, collaborations, and exciting projects.
            Let&apos;s turn your ideas into something meaningful.
          </p>
          <button
            type="button"
            className={`contact-copy-btn ${copied ? 'is-copied' : ''}`}
            onClick={handleCopyEmail}
          >
            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            <span>{copied ? 'Email Copied' : `Copy ${EMAIL_ADDRESS}`}</span>
          </button>
        </div>

        <a
          className="contact-cta-row reveal"
          style={{ '--stagger': 3 }}
          href={`mailto:${EMAIL_ADDRESS}`}
        >
          <span>Say Hello</span>
          <ArrowUpRight aria-hidden="true" />
        </a>

        <div className="contact-channels reveal" style={{ '--stagger': 4 }}>
          {CONTACT_LINKS.map((item) => {
            const IconComponent = ICONS[item.icon] || Mail;
            return (
              <a
                key={item.id}
                className="contact-channel"
                href={item.href}
                target={item.isExternal ? '_blank' : undefined}
                rel={item.isExternal ? 'noopener noreferrer' : undefined}
              >
                <span className="contact-channel__top">
                  <IconComponent aria-hidden="true" />
                  <span>{item.label}</span>
                </span>
                <span className="contact-channel__hint">{item.hint}</span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
