import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import SplitText from './SplitText';

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <span className="section-label reveal">04 / WHAT I DO</span>
        <SplitText as="h2" className="section-title" text="From concept to creation." />

        <div className="services-list">
          {SERVICES.map((service, index) => (
            <div
              key={service.number}
              className="service-row reveal"
              style={{ '--stagger': index }}
            >
              <span className="service-row__num">{service.number}</span>
              <h3 className="service-row__title">{service.title}</h3>
              <p className="service-row__desc">{service.description}</p>
              <ArrowUpRight className="service-row__arrow" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
