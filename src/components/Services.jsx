import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import SplitText from './SplitText';

export default function Services() {
  const [expandedNumber, setExpandedNumber] = useState(null);

  const toggleService = (number) => {
    setExpandedNumber((prev) => (prev === number ? null : number));
  };

  return (
    <section id="services" className="section">
      <div className="container">
        <span className="section-label reveal">04 / WHAT I DO</span>
        <SplitText as="h2" className="section-title" text="From concept to creation." />

        <div className="services-list">
          {SERVICES.map((service, index) => {
            const isOpen = expandedNumber === service.number;
            return (
              <div
                key={service.number}
                className={`service-row reveal ${isOpen ? 'is-open' : ''}`}
                style={{ '--stagger': index }}
              >
                <button
                  type="button"
                  className="service-row__trigger"
                  aria-expanded={isOpen}
                  aria-controls={`service-panel-${service.number}`}
                  onClick={() => toggleService(service.number)}
                >
                  <span className="service-row__num">{service.number}</span>
                  <h3 className="service-row__title">{service.title}</h3>
                  <p className="service-row__desc">{service.description}</p>
                  <ArrowUpRight className="service-row__arrow" aria-hidden="true" />
                </button>

                <div
                  id={`service-panel-${service.number}`}
                  className="service-row__panel"
                  aria-hidden={!isOpen}
                >
                  <div className="service-row__panel-inner">
                    <div className="service-row__deliverables">
                      {service.deliverables?.map((item) => (
                        <span key={item} className="project-card__tag">
                          {item}
                        </span>
                      ))}
                    </div>
                    <a
                      className="project-card__cta project-card__cta--primary"
                      href="#contact"
                      tabIndex={isOpen ? 0 : -1}
                    >
                      <span>Discuss {service.title}</span>
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
