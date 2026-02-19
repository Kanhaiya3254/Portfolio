export default function Hero() {

  const openResume = () => {
    window.open("/Kanhaiya(R).pdf", "_blank");
  };

  return (
    <section className="hero">
      <div className="hero-left">
        <h4>Hello<span className="dot">,</span></h4>
        <h2>I'm Kanhaiya</h2>
        <h1>Web Developer</h1>

        <div className="buttons">
          <button className="primary">Got a project?</button>

          <button className="outline" onClick={openResume}>
            My Resume
          </button>
        </div>
      </div>

      <div className="hero-right">
        <div className="circle"></div>
        <img src="/profile.png" alt="profile" className="profile-img" />
      </div>
    </section>
  );
}
