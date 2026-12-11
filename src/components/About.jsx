import SplitText from './SplitText';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <span className="section-label reveal">01 / ABOUT</span>
        <SplitText as="h2" className="section-title" text="More than just writing code." />

        <div className="about-grid">
          <div>
            <SplitText
              as="p"
              className="about-lead"
              staggerMs={28}
              text="I'm Bharath Sundaramani, a developer based in Coimbatore, India, with an academic background in Computer Science and AI & Data Science."
            />
            <p className="about-supporting reveal" style={{ '--stagger': 2 }}>
              I build modern digital experiences by combining thoughtful design, frontend
              development, and backend technologies.
            </p>
          </div>

          <div className="about-body">
            <p className="reveal" style={{ '--stagger': 2 }}>
              I enjoy transforming ideas into digital experiences through thoughtful design and
              development.
            </p>
            <p className="reveal" style={{ '--stagger': 3 }}>
              My journey includes building websites for different business needs, experimenting with
              modern frontend technologies, and continuously improving my full-stack development
              skills.
            </p>
            <p className="reveal" style={{ '--stagger': 4 }}>
              I&apos;m passionate about learning, solving problems, and building practical digital
              products.
            </p>
          </div>
        </div>

        <div className="about-meta reveal" style={{ '--stagger': 3 }}>
          <div className="about-meta__item">
            <span className="about-meta__label">Location</span>
            <span className="about-meta__value">Coimbatore, Tamil Nadu, India</span>
          </div>
          <div className="about-meta__item">
            <span className="about-meta__label">Academic Background</span>
            <span className="about-meta__value">Computer Science &amp; AI &amp; Data Science</span>
          </div>
          <div className="about-meta__item">
            <span className="about-meta__label">Primary Focus</span>
            <span className="about-meta__value">Full Stack Web Development &amp; React</span>
          </div>
        </div>
      </div>
    </section>
  );
}
