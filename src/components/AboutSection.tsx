import PixelReveal from './PixelReveal';

const skills = {
  Languages: ['Python', 'SQL'],
  'Web & Tools': ['FastAPI', 'Git', 'Docker', 'CI/CD', 'Pandas', 'Playwright'],
  'AI & Frameworks': ['Agentic AI', 'LangGraph', 'LangChain', 'Azure OpenAI'],
  Integrations: ['REST APIs', 'MCP Architecture', 'Jenkins', 'Jira API', 'Bitbucket API'],
};

const AboutSection = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <PixelReveal delay={100}>
          <span className="section-label">// about</span>
          <h2 className="section-title">Who I am</h2>
          <div className="about-grid">
            <div className="about-text">
              <p>
                Software Engineer with 1 year and 7 months of experience in backend
                development and API development within the technology sector. Proven
                expertise in designing AI-enhanced solutions, aligning with the
                demands of software development and artificial intelligence.
              </p>
              <p>
                Strong background in developing robust backend systems and REST
                APIs, making a significant contribution to AI systems. Currently
                at UST Global, building intelligent automation platforms.
              </p>
            </div>
            <div className="about-skills">
              {Object.entries(skills).map(([category, items]) => (
                <div className="skill-group" key={category}>
                  <h3 className="skill-category">{category}</h3>
                  <div className="skill-tags">
                    {items.map((skill) => (
                      <span className="skill-tag" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </PixelReveal>
      </div>
    </section>
  );
};

export default AboutSection;
