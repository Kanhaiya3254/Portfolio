import { useState } from "react";

export default function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message submitted successfully!");

    // 🟢 Reset form after submit
    setFormData({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <section className="contact">
      <div className="contact-container">

        {/* LEFT */}
        <div className="contact-left">
          <span className="contact-tag">Contact</span>

          <h2>
            Have a project <br />
            or opportunity?
            <br />
            Let’s talk.
          </h2>

          <p>
            I’m a motivated software developer with 1 year of hands-on
            experience in building full-stack and frontend applications.
            Currently seeking entry-level or junior developer opportunities
            where I can contribute to real-world projects, learn from
            experienced teams, and grow professionally.
          </p>
        </div>

        {/* RIGHT */}
        <div className="contact-right">
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Message"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit">Submit</button>
          </form>
        </div>
      </div>

      {/* FOOTER */}
      <div className="contact-footer">
        <p className="name">Kanhaiya Kumar</p>
        <p className="small-text">
          Designed with love. © All rights reserved.
        </p>

        <div className="socials">
          <a href="mailto:kanhaiya.kr.cse@gmail.com" title="Email me">
            <i className="bi bi-envelope"></i>
          </a>

          <a
            href="https://github.com/Kanhaiya3254"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
          >
            <i className="bi bi-github"></i>
          </a>

          <a
            href="https://www.linkedin.com/in/kanhaiya-kumar-399959296"
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
          >
            <i className="bi bi-linkedin"></i>
          </a>
        </div>
      </div>
    </section>
  );
}
