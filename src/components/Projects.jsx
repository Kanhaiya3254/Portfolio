export default function Projects() {
  return (
    <section className="projects">
      <h2 className="projects-title">Projects</h2>

      <div className="projects-icon">
        <i className="bi bi-exclamation-lg"></i>
      </div>

      {/* PROJECT 1 */}
      <div className="project-card">
        <div className="project-left">
          <h3>Office Employee Management System</h3>

          <div className="tech">
            <span>Python</span>
            <span>Django</span>
            <span>SQL</span>
            <span>Bootstrap</span>
          </div>

          <p>
            Engineered a robust full-stack CRUD application using Django and SQL
            to automate employee record tracking and advanced filtering.
            Designed and deployed an intuitive dashboard with Bootstrap to
            maximize data visibility and streamline administrative workflows.
          </p>

          <div className="project-buttons">
            <a
              href="https://github.com/Kanhaiya3254"
              target="_blank"
              rel="noopener noreferrer"
              className="primary"
            >
              View Github
            </a>
            <a href="#" className="outline">View project ↗</a>
          </div>
        </div>

        <div className="project-right">
          <img src="/project1.png" alt="Employee Management System" />
        </div>
      </div>

      {/* PROJECT 2 */}
      <div className="project-card reverse">
        <div className="project-left">
          <h3>Construction Service Website</h3>

          <div className="tech">
            <span>React</span>
            <span>JavaScript</span>
            <span>HTML</span>
            <span>CSS</span>
          </div>

          <p>
            Developed a high-performance business platform using React,
            integrating service booking, project showcases, and professional
            portfolio sections. Enhanced user engagement through responsive UI
            design and user-friendly contact forms.
          </p>

          <div className="project-buttons">
            <a
              href="https://github.com/Kanhaiya3254"
              target="_blank"
              rel="noopener noreferrer"
              className="primary"
            >
              View Github
            </a>
            <a 
              href="https://construction-service-website-wuyn.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="outline"
            >
              View project ↗
            </a>
          </div>
        </div>

        <div className="project-right">
          <img src="/project2.png" alt="Construction Website" />
        </div>
      </div>

      {/* PROJECT 3 */}
      <div className="project-card">
        <div className="project-left">
          <h3>Hospital Management System</h3>

          <div className="tech">
            <span>React</span>
            <span>Node.js</span>
            <span>MySQL</span>
            <span>REST API</span>
          </div>

          <p>
            Built a responsive full-stack Hospital Management System for
            managing patients, doctors, and appointments. Implemented secure
            admin authentication using JWT and bcrypt-based password hashing
            to ensure protected system access.
          </p>

          <div className="project-buttons">
            <a
              href="https://github.com/Kanhaiya3254"
              target="_blank"
              rel="noopener noreferrer"
              className="primary"
            >
              View Github
            </a>
            <a href="#" className="outline">View project ↗</a>
          </div>
        </div>

        <div className="project-right">
          <img src="/project3.png" alt="Hospital Management System" />
        </div>
      </div>

      {/* PROJECT 4 */}
      <div className="project-card reverse">
        <div className="project-left">
          <h3>Weather Monitoring Application</h3>

          <div className="tech">
            <span>JavaScript</span>
            <span>HTML</span>
            <span>CSS</span>
            <span>API</span>
          </div>

          <p>
            Leveraged real-time weather APIs to deliver live temperature and
            humidity updates for global locations. Optimized data fetching
            pipelines to ensure a fast, interactive, and seamless user
            experience.
          </p>

          <div className="project-buttons">
            <a
              href="https://github.com/Kanhaiya3254"
              target="_blank"
              rel="noopener noreferrer"
              className="primary"
            >
              View Github
            </a>
            <a 
              href="https://weather-monitoring-app-mu.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="outline"
            >
              View project ↗
            </a>
          </div>
        </div>

        <div className="project-right">
          <img src="/project4.png" alt="Weather Monitoring App" />
        </div>
      </div>
    </section>
  );
}
