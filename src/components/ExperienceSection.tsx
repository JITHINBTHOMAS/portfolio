import PixelReveal from './PixelReveal';

const experiences = [
  {
    role: 'Developer I (Software Engineer)',
    company: 'UST Global',
    location: 'Trivandrum, India',
    period: 'Sep 2024 — Present',
    highlights: [
      'Built a Python-based multi-agent platform to automate engineering workflows, integrating Jenkins, Bitbucket, Jira, ServiceNow, Splunk, and Veracode through API-driven services.',
      'Built and delivered a Python-based AI automation platform for Scrum and DevOps workflows by integrating Jira, Bitbucket, Confluence, and Jenkins.',
      'Developed an intelligent Excel formatter that executes multi-step transformation plans using AI agents.',
      'Designed and implemented modular backend components (FastAPI + configuration-driven architecture) for extensibility and faster feature delivery.',
      'Built end-to-end AI and agent-driven solutions including data acquisition and LangGraph orchestration.',
      'Developed REST APIs and Streamlit-based internal tooling to streamline CI/CD-related tasks.',
      'Developed backend services and event-driven handlers to enhance pull request management and automate team notifications.',
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section className="experience" id="experience">
      <div className="container">
        <PixelReveal delay={100}>
          <span className="section-label">// experience</span>
          <h2 className="section-title">Where I've worked</h2>
          <div className="experience-timeline">
            {experiences.map((exp, i) => (
              <div className="experience-item" key={i}>
                <div className="experience-header">
                  <div>
                    <h3 className="experience-role">{exp.role}</h3>
                    <p className="experience-company">{exp.company}</p>
                  </div>
                  <div className="experience-meta">
                    <span className="experience-period">{exp.period}</span>
                    <span className="experience-location">{exp.location}</span>
                  </div>
                </div>
                <ul className="experience-highlights">
                  {exp.highlights.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </PixelReveal>
      </div>
    </section>
  );
};

export default ExperienceSection;
