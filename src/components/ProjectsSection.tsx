import PixelReveal from './PixelReveal';

const projects = [
  {
    title: 'DevMate AI Chatbot',
    period: 'Jan 2026 — Present',
    description:
      'Built a multi-tool conversational agent integrating Jira, Confluence, Bitbucket, and Jenkins via MCPs. Enabled dynamic task execution including ticket creation, repository insights, and CI/CD monitoring.',
    tags: ['LangGraph', 'MCP', 'FastAPI', 'Agentic AI'],
  },
  {
    title: 'Scrum AI Orchestrator',
    period: 'Jan 2026 — Present',
    description:
      'Engineered a multi-agent orchestration architecture integrating Jira, Bitbucket, SonarQube, and Jenkins. Automated the SDLC: agents interpret Jira context to generate code prompts and trigger CI/CD pipelines.',
    tags: ['Multi-Agent', 'CI/CD', 'Jira API', 'Python'],
  },
  {
    title: 'Patch Impact Analysis',
    period: 'Jul 2025 — Sep 2025',
    description:
      'Engineered multi-agent workflows for automated patch scraping, comparison, and test-case generation. Built a FastAPI backend and React UI for real-time visualization of agentic decision-making.',
    tags: ['FastAPI', 'React', 'AI Agents', 'Testing'],
  },
  {
    title: 'Strategic Reporting Automation',
    period: 'Jun 2025 — Aug 2025',
    description:
      'Built a hybrid system where agents map web workflows and generate optimized Playwright scripts. Implemented self-healing validation with AI recovery agents.',
    tags: ['Playwright', 'Automation', 'Self-Healing', 'Python'],
  },
  {
    title: 'Intelligent Excel Formatter',
    period: 'Jan 2024',
    description:
      'Developed an agent that analyzes unformatted Excel files against templates to determine transformations. Built tool orchestration for column operations via LangGraph-powered planning.',
    tags: ['LangGraph', 'Openpyxl', 'Tool Orchestration'],
  },
];

const ProjectsSection = () => {
  return (
    <section className="projects" id="projects">
      <div className="container">
        <PixelReveal delay={100}>
          <span className="section-label">// projects</span>
          <h2 className="section-title">What I've built</h2>
          <div className="projects-grid">
            {projects.map((project, i) => (
              <article className="project-card" key={i}>
                <div className="project-card-header">
                  <span className="project-number">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="project-period">{project.period}</span>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span className="project-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </PixelReveal>
      </div>
    </section>
  );
};

export default ProjectsSection;
