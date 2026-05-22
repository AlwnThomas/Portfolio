import { motion } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import SectionHeader from './components/SectionHeader.jsx';
import DataPipelineField from './components/DataPipelineField.jsx';
import { credibility, focusAreas, heroSkills, projects, skillGroups } from './data/portfolio.js';

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0 },
};

function SkillMarquee() {
  const repeatedSkills = [...heroSkills, ...heroSkills];

  return (
    <div className="skill-marquee" aria-label="Core technical skills">
      <div className="skill-marquee-track">
        {repeatedSkills.map((skill, index) => (
          <span key={`${skill}-${index}`}>{skill}</span>
        ))}
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="app" id="top">
      <Navbar />

      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <DataPipelineField />
          <div className="hero-content page-shell">
            <motion.div
              className="hero-copy"
              initial="hidden"
              animate="visible"
              transition={{ staggerChildren: 0.12, delayChildren: 0.1 }}
            >
              <motion.p className="hero-kicker" variants={fadeUp}>
                Alwin Thomas · Data & Applied AI Engineer
              </motion.p>
              <motion.h1 id="hero-title" variants={fadeUp}>
                Building intelligent systems.
              </motion.h1>
              <motion.p className="hero-lede" variants={fadeUp}>
                I design practical data systems, analytical workflows, and AI-powered tools with a focus on clarity, reliability, and real-world use.
              </motion.p>
              <motion.div className="hero-actions" variants={fadeUp}>
                <a className="button button-primary" href="#projects">
                  View Projects
                  <span aria-hidden="true">→</span>
                </a>
                <a className="button button-secondary" href="#work">
                  Explore Work
                </a>
              </motion.div>
            </motion.div>
          </div>
          <SkillMarquee />
        </section>

        <section className="section page-shell" id="work">
          <SectionHeader
            eyebrow="Work"
            title="Data systems, applied AI, and operational clarity."
            description="A focused technical portfolio built around practical systems: how data is structured, how insight is produced, and how AI can support useful outcomes."
          />
          <div className="focus-grid">
            {focusAreas.map((area, index) => (
              <motion.article
                className="focus-card"
                key={area.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                variants={fadeUp}
              >
                <span className="card-number">0{index + 1}</span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <div className="tag-list">
                  {area.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section section-soft" id="projects">
          <div className="page-shell">
            <SectionHeader
              eyebrow="Projects"
              title="Selected work with practical technical value."
              description="Projects are presented as systems, not isolated code samples — each one shows a useful combination of data, software, and applied intelligence."
            />
            <div className="projects-grid">
              {projects.map((project, index) => (
                <motion.article
                  className="project-card"
                  key={project.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.07 }}
                  variants={fadeUp}
                >
                  <p className="project-eyebrow">{project.eyebrow}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="impact-box">
                    <strong>Technical value</strong>
                    <span>{project.impact}</span>
                  </div>
                  <div className="tag-list">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="section page-shell" id="skills">
          <SectionHeader
            eyebrow="Technical toolkit"
            title="A minimal stack for building useful systems."
            description="Core tools across data, backend development, analytics, and applied machine learning."
          />
          <div className="skills-grid compact">
            {skillGroups.map((group) => (
              <article className="skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section credibility-section page-shell">
          <SectionHeader
            eyebrow="Experience"
            title="Technical work grounded in real operational experience."
            description="Alongside AI and software foundations, my experience includes leading people, handling systems, managing processes, and making decisions where accuracy and reliability matter."
          />
          <div className="credibility-grid">
            {credibility.map((item) => (
              <article className="credibility-card" key={item.stat}>
                <h3>{item.stat}</h3>
                <p>{item.label}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="page-shell contact-card">
            <p className="eyebrow">Contact</p>
            <h2>Let’s connect around data, AI, and software systems.</h2>
            <p>
              This portfolio showcases the kind of technical work I’m building: structured data systems, practical AI features, and clean software experiences. For collaboration, technical conversations, or professional enquiries, reach me directly.
            </p>
            <div className="contact-actions">
              <a className="button button-primary" href="mailto:alwnthomas@gmail.com">Email</a>
              <a className="button button-secondary" href="https://www.linkedin.com/in/AlwnThomas" target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="button button-secondary" href="https://github.com/AlwnThomas" target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>© 2026 Alwin Thomas</span>
        <span>Data · AI · Software Systems</span>
      </footer>
    </div>
  );
}

export default App;
