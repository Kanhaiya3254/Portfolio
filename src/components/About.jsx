export default function About() {
  return (
    <section className="about">
      <div className="about-left">
        <div className="service">
          <i className="bi bi-laptop icon"></i>
          <p>Website Development</p>
        </div>
        <div className="service">
          <i className="bi bi-phone icon"></i>
          <p>App Development</p>
        </div>
        <div className="service">
          <i className="bi bi-cloud icon"></i>
          <p>Website Hosting</p>
        </div>
      </div>

      <div className="about-right">
        <h2>About me</h2>
        <p>
          I am a Web Developer and B.Tech Computer Science student with hands-on experience building scalable web applications using React, Django, Node.js, and modern databases. I enjoy solving real-world problems and developing secure, responsive, and user-friendly digital solutions that deliver performance, reliability, and real value.
        </p>

        <div className="stats">
          <div>
            <h1>12+</h1>
            <span>Projects Completed</span>
          </div>
          <div>
            <h1>95%</h1>
            <span>Client Satisfaction</span>
          </div>
          <div>
            <h1>1+</h1>
            <span>Years Experience</span>
          </div>
        </div>
      </div>
    </section>
  );
}
