


const projects = [
  {
    name: "NairaFlow",
    category: "FINANCIAL MANAGEMENT APPLICATION",
    description:
      "A financial management application designed for individuals, entrepreneurs and small businesses. It helps users track income and expenses, manage transactions, monitor cash flow and gain better visibility into their financial activities. Built with a focus on usability, organisation and practical financial management.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],
    status: "In development",
    number: "01",
  },
  {
    name: "Bright Future Academy",
    category: "SCHOOL WEBSITE",
    description:
      "A responsive school website demo designed to showcase a modern online presence for an educational institution. It features school information, admission details and contact options, with a focus on accessibility and mobile-friendly design.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],
    status: "Completed",
    number: "02",
    liveUrl: "https://school-website-demo-seven.vercel.app/",
    githubUrl: "https://github.com/afolabi-ade/school-website-demo",
  },
  {
    name: "Nova Digital Agency",
    category: "DIGITAL AGENCY WEBSITE",
    description:
      "A modern, responsive digital agency landing page showcasing web development, branding, digital marketing and business growth services. Features a mobile-friendly navigation menu, service sections, testimonials and contact call-to-action.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],
    status: "Completed",
    number: "03",
    liveUrl: "https://nova-digital-landing-rust.vercel.app/",
    githubUrl: "https://github.com/afolabi-ade/nova-digital-landing",
  },
];




const skillCategories = [
  {
    title: "Frontend Development",
    description: "Building responsive websites and modern user interfaces.",
    status: "Core Skills",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "Development Tools",
    description: "Tools I use to write, manage and maintain code.",
    status: "Tools",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "npm",
    ],
  },
  {
    title: "Backend Development",
    description: "Expanding my knowledge of server-side programming.",
    status: "Currently Learning",
    skills: [
      "Python",
      "Backend Fundamentals",
      "Server-side Programming",
    ],
  },
];

export default function Home() {
  return (
    <main>
      {/* Navigation */}
      <header className="site-header">
        <nav className="container navigation">
          <a href="#" className="logo">
            AA<span>.</span>
          </a>

         <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </div>

          
          <a href="#contact" className="nav-contact">
            Let's Talk <span>↗</span>
          </a>
        </nav>
      </header>

      {/* Hero */}
      
      <section className="hero container" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="availability-dot" />
            FRONTEND DEVELOPER | LEARNING BACKEND DEVELOPMENT
          </div>

          <p className="eyebrow">HELLO, WORLD! I'M</p>

          <h1>
            Afolabi
            <br />
            <span>Ademolu.</span>
          </h1>

          <h2>
            I build digital experiences that make a difference.
          </h2>

          <p className="hero-description">
            I'm a frontend developer passionate about building modern,
            responsive websites and web applications. With a foundation
            in React, Next.js and TypeScript, I'm expanding into backend
            development with Python as I work towards becoming a
            full-stack developer.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              Explore My Work <span>↗</span>
            </a>

            <a href="#contact" className="button button-secondary">
              Get In Touch
            </a>
          </div>

          <div className="hero-social-links">
          <a
            href="https://github.com/afolabi-ade"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/afolabi-ademolu-0984ab171/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>

          <div className="hero-social">
            <span>BASED IN NIGERIA</span>
            <span className="social-divider" />
            <span>AVAILABLE FOR GLOBAL OPPORTUNITIES</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <div className="visual-top">
              <span>MY DEVELOPMENT JOURNEY</span>
              <span className="visual-indicator">●</span>
            </div>

            <div className="code-window">
              <div className="code-dots">
                <i />
                <i />
                <i />
              </div>

              <p className="code-comment">// Building today, growing every day</p>
              <p>
                <span className="code-purple">const</span> developer = {"{"}
              </p>
              <p className="code-indent">
                name: <span className="code-green">"Afolabi"</span>,
              </p>
              <p className="code-indent">
                frontend: <span className="code-green">"React, Next.js"</span>,
              </p>
              <p className="code-indent">
                backend: <span className="code-green">"Python (Learning)"</span>,
              </p>
              <p className="code-indent">
                goal: <span className="code-green">"Full-Stack Developer"</span>
              </p>
              <p>{"};"}</p>
              <br />
              <p>
                <span className="code-purple">developer</span>.
                <span className="code-yellow">build</span>();
              </p>
            </div>

            <div className="visual-footer">
              <span>CREATIVE THINKING</span>
              <span>×</span>
              <span>CONTINUOUS GROWTH</span>
            </div>
          </div>

          <div className="floating-tag tag-one">{"{ }"} React</div>
          <div className="floating-tag tag-two">Python ↗</div>
        </div>
      </section>

      {/* Technologies */}
      <section className="tech-strip">
        <div className="container tech-content">
          <span>TECHNOLOGIES I WORK WITH</span>
          <div>
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>React</span>
            <span>Next.js</span>
            <span>TypeScript</span>
          </div>
        </div>
      </section>

      {/* About */}
      
      <section className="section container" id="about">
        <p className="section-label">01 / ABOUT ME</p>

        <div className="section-heading">
          <h2>
            More than writing code.
            <br />
            <span>I build solutions.</span>
          </h2>

          <p>
            I am a frontend developer focused on building modern,
            responsive and user-friendly websites and web applications.

            I work with HTML, CSS, JavaScript, React, Next.js and
            TypeScript to create clean interfaces and practical digital
            solutions. I also have experience working with Git and
            GitHub for version control and project management.

            Currently, I am expanding my skills into backend development
            with Python as I work towards becoming a full-stack developer.

            I enjoy solving problems, learning new technologies and
            turning ideas into functional applications. I am open to
            collaborating with individuals, businesses and development
            teams worldwide, including remote opportunities.
          </p>

        </div>

        <div className="about-bottom">
          <div className="about-item">
            <span>01</span>
            <h3>Problem Solving</h3>
            <p>
              Breaking down challenges and creating practical,
              user-focused solutions through code.
            </p>
          </div>

          <div className="about-item">
            <span>02</span>
            <h3>Frontend Development</h3>
            <p>
              Building responsive, accessible and engaging
              interfaces with modern web technologies.
            </p>
          </div>

          <div className="about-item">
            <span>03</span>
            <h3>Continuous Learning</h3>
            <p>
              Exploring new technologies and developing
              my skills towards full-stack engineering.
            </p>
          </div>
        </div>

      </section>

      {/* Projects */}
      <section className="projects-section" id="projects">
        <div className="container section">
          <p className="section-label">02 / SELECTED WORK</p>

          <div className="projects-heading">
            <h2>
              Projects that
              <br />
              <span>bring ideas to life.</span>
            </h2>
            <p>
              A selection of digital products and practical projects
              I've been working on.
            </p>
          </div>

          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-preview">
                {project.name === "NairaFlow" ? (
                  <div className="dashboard-preview">
                    <div className="dashboard-sidebar">
                      <strong>NF.</strong>
                      <span>Dashboard</span>
                      <span>Transactions</span>
                      <span>Reports</span>
                      <span>Settings</span>
                    </div>

                    <div className="dashboard-main">
                      <div className="dashboard-title">
                        <span>Overview</span>
                        <span>November 2026</span>
                      </div>

                      <div className="dashboard-cards">
                        <div>
                          <small>Total Balance</small>
                          <strong>₦2,450,000</strong>
                        </div>
                        <div>
                          <small>Income</small>
                          <strong>₦650,000</strong>
                        </div>
                        <div>
                          <small>Expenses</small>
                          <strong>₦185,000</strong>
                        </div>
                      </div>

                      <div className="dashboard-chart">
                        <span>Financial overview</span>
                        <div className="chart-bars">
                          {[35, 60, 45, 75, 52, 90, 65, 80, 55, 95, 70, 85].map(
                            (height, index) => (
                              <i key={index} style={{ height: `${height}%` }} />
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : project.name === "Nova Digital Agency" ? (
                <div className="nova-preview">
                  <div className="nova-preview-header">
                    <strong>NOVA.</strong>
                    <span>HOME</span>
                    <span>SERVICES</span>
                    <span>ABOUT</span>
                    <span>CONTACT</span>
                  </div>

                  <div className="nova-preview-content">
                    <small>CREATIVE DIGITAL SOLUTIONS</small>
                    <h3>We Build Brands That Grow.</h3>
                    <p>Creative strategies. Powerful digital experiences.</p>
                    <span className="nova-preview-button">
                      START YOUR PROJECT ↗
                    </span>
                  </div>
                </div>
              ) : (
                <div className="school-preview">
                    <div className="school-preview-header">
                      <strong>BFA.</strong>
                      <span>HOME</span>
                      <span>ABOUT</span>
                      <span>ADMISSIONS</span>
                      <span>CONTACT</span>
                    </div>

                    <div className="school-preview-content">
                      <small>WELCOME TO BRIGHT FUTURE ACADEMY</small>
                      <h3>Building a Brighter Future</h3>
                      <p>Inspiring young minds through quality education.</p>
                      <span className="school-preview-button">
                        ENROL TODAY ↗
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="project-info">
                <div className="project-topline">
                  <span>{project.category}</span>
                  <span className="project-status">{project.status}</span>
                </div>

                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="project-links">
                  {"liveUrl" in project && "githubUrl" in project ? (
                    <>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-note"
                      >
                        View Source Code ↗
                      </a>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-coming-soon"
                      >
                        Live Demo ↗
                      </a>
                    </>
                  ) : (
                    <>
                      <span className="project-note">
                        Currently in development
                      </span>

                      <span className="project-coming-soon">
                        Live demo coming soon
                      </span>
                    </>
                  )}
                </div>
              </div>
            </article>
          ))}

        
        </div>
      </section>

      {/* Skills */}
     
      <section className="section container" id="skills">
        <p className="section-label">03 / MY TOOLKIT</p>
        
      <div className="section-heading">
        <h2>
          My skills are growing.
          <br />
          <span>My toolkit evolves.</span>
        </h2>

        <p>
          Beyond frontend development, I am expanding my
          technical capabilities through development tools
          and backend programming with Python as I work
          towards becoming a full-stack developer.
        </p>
      </div>

        <div className="skills-categories">
          {skillCategories.map((category, categoryIndex) => (
            <div className="skill-category" key={category.title}>
              <div className="skill-category-heading">
                <div>
                  <span className="skill-category-number">
                    0{categoryIndex + 1}
                  </span>

                  <h3>{category.title}</h3>
                </div>

                <span className="skill-status">
                  {category.status}
                </span>
              </div>

              <p className="skill-category-description">
                {category.description}
              </p>

              <div className="skills-grid">
                {category.skills.map((skill, index) => (
                  <div className="skill-item" key={skill}>
                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <strong>{skill}</strong>

                    <span>↗</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* Contact */}
      
      <section className="contact-section" id="contact">
        <div className="container contact-content">
          <p className="section-label">04 / LET'S CONNECT</p>

          <h2>
            Have a project in mind?
            <br />
            <span>Let's build something meaningful.</span>
          </h2>

          <p>
            I'm open to frontend development opportunities,
            freelance projects, collaborations and meaningful
            technology-driven ideas.

            Whether you're a recruiter, business owner or fellow
            developer, I'd love to hear from you.
          </p>

          <div className="contact-actions">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=ademolulanre@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="button button-primary"
            >
              Send Me an Email <span>↗</span>
            </a>

            <a
              href="https://www.linkedin.com/in/afolabi-ademolu-0984ab171/"
              target="_blank"
              rel="noopener noreferrer"
              className="button button-secondary"
            >
              LinkedIn Profile <span>↗</span>
            </a>

            <a
            href="https://wa.me/2348036140015"
            target="_blank"
            rel="noopener noreferrer"
            className="button button-secondary"
          >
            WhatsApp Me <span>↗</span>
          </a>
          </div>
        </div>
      </section>


      {/* Footer */}
     
    <footer className="site-footer">
      <div className="container footer-content">
        <a href="#" className="logo">
          AA<span>.</span>
        </a>

        <p>
          Designed and built by Afolabi Ademolu | Frontend Developer.
          <br />
          Frontend Developer | Building for the Web.
        </p>

        <span>© 2026 All rights reserved.</span>

        <a href="#home" className="back-to-top">
          Back to Top ↑
        </a>
      </div>
    </footer>

    </main>
  );
}
