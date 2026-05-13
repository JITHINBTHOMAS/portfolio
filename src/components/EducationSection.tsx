import PixelReveal from './PixelReveal';

const EducationSection = () => {
  return (
    <section className="education" id="education">
      <div className="container">
        <PixelReveal delay={100}>
          <span className="section-label">// education</span>
          <h2 className="section-title">Where I studied</h2>
          <div className="education-card">
            <div className="education-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c0 1.657 2.686 3 6 3s6-1.343 6-3v-5" />
              </svg>
            </div>
            <div className="education-content">
              <h3 className="education-degree">
                Bachelor of Technology
              </h3>
              <p className="education-field">
                Computer Science and Engineering
              </p>
              <p className="education-school">
                College of Engineering Perumon — Kollam, Kerala
              </p>
              <div className="education-meta">
                <span className="education-gpa">GPA: 8.2</span>
                <span className="education-year">2020 — 2024</span>
              </div>
            </div>
          </div>
        </PixelReveal>
      </div>
    </section>
  );
};

export default EducationSection;
