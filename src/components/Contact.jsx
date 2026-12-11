import { ArrowUpRight, Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { CONTACT_LINKS } from '../data/portfolioData';
import SplitText from './SplitText';

const ICONS = {
  Mail,
  Linkedin,
  Github,
  MessageCircle,
};

export default function Contact() {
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
        <p className="contact-copy reveal" style={{ '--stagger': 2 }}>
          I&apos;m open to freelance opportunities, collaborations, and exciting projects.
          Let&apos;s turn your ideas into something meaningful.
        </p>

        <a
          className="contact-cta-row reveal"
          style={{ '--stagger': 3 }}
          href="mailto:bharathsundaramani@gmail.com"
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
