import SplitText from './SplitText';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <span className="section-label reveal">05 / EXPERIENCE</span>
        <SplitText as="h2" className="section-title" text="Where I've worked." />

        <div className="timeline">
          <article className="timeline__item reveal" style={{ '--stagger': 2 }}>
            <span className="timeline__node" aria-hidden="true" />
            <SplitText
              as="h3"
              className="timeline__role"
              staggerMs={60}
              text="Full Stack Developer"
            />
            <p className="timeline__company">Tec Tha Consultancy Services</p>
            <span className="timeline__duration">Duration: 4 Months</span>
            <p className="timeline__desc">
              Worked on client website development projects, including e-commerce websites and
              industrial business websites. Gained practical experience in frontend development,
              responsive design, client requirements, and website delivery.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
