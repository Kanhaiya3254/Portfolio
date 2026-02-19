export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="experience-container">
        <h2 className="experience-title">
          <i className="bi bi-briefcase-fill exp-icon"></i>Experience
        </h2>

        <div className="experience-card">
          <div className="exp-header">
            <div>
              <h3>Web Developer Intern</h3>
              <p className="company">APPZ Global Tech</p>
            </div>
            <span className="duration">August 2025 – Present</span>
          </div>

          <ul>
            <li>
              Designed and developed responsive user interfaces using React.js,
              improving cross-device compatibility and user engagement.
            </li>
            <li>
              Built scalable backend services using Python and Django,
              integrating RESTful APIs for efficient data handling.
            </li>
            <li>
              Optimized database queries and application performance,
              contributing to smoother system execution.
            </li>
            <li>
              Collaborated in an agile team environment, ensuring clean,
              maintainable, and production-ready code delivery.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
