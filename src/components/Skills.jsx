import { Code2, Database, Server, Wrench } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';
import SplitText from './SplitText';

const ICONS = {
  Code2,
  Server,
  Database,
  Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <span className="section-label reveal">02 / TECHNOLOGIES</span>
        <SplitText as="h2" className="section-title" text="Tools behind the experience." />
        <p className="skills-intro reveal" style={{ '--stagger': 2 }}>
          Technologies, backend foundations, databases, and workflow tools behind the digital
          experiences I build.
        </p>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group, index) => {
            const IconComponent = ICONS[group.icon] || Code2;
            return (
              <div
                key={group.id}
                className={`skill-group reveal ${group.isLearning ? 'skill-group--learning' : ''}`}
                style={{ '--stagger': index % 2 === 0 ? 1 : 2 }}
              >
                <div className="skill-group__header">
                  <div className="skill-group__title-wrap">
                    <IconComponent className="skill-group__icon" aria-hidden="true" />
                    <h3 className="skill-group__title">{group.title}</h3>
                  </div>
                  <span className="skill-group__badge">{group.badge}</span>
                </div>

                <ul className="skill-group__list">
                  {group.items.map((item, itemIndex) => (
                    <li
                      key={item}
                      className="skill-group__item"
                      style={{ '--item-index': itemIndex }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
