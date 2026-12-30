import SplitText from './SplitText';

const EXPERIENCE_TAGS = [
  'Client Websites',
  'E-Commerce',
  'Industrial Business',
  'Responsive Design',
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <span className="section-label reveal">05 / EXPERIENCE</span>
        <SplitText as="h2" className="section-title" text="Where I've worked." />

        <div className="timeline reveal">
          <article className="timeline__item reveal" style={{ '--stagger': 2 }}>
            <span className="timeline__node" aria-hidden="true" />
            <SplitText
              as="h3"
              className="timeline__role"
              staggerMs={60}
              text="Full Stack Developer"
            />
            <p className="timeline__company">Tectha Consultancy Services</p>
            <span className="timeline__duration">Duration: 6 Months</span>
            <p className="timeline__desc">
              Worked on client website development projects, including e-commerce websites and
              industrial business websites. Gained practical experience in frontend development,
              responsive design, client requirements, and website delivery.
            </p>
            <div className="timeline__tags" aria-label="Experience focus areas">
              {EXPERIENCE_TAGS.map((tag) => (
                <span key={tag} className="project-card__tag">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
