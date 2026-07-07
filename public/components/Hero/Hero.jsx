import "./Hero.css";

import {
  FaEye,
  FaDownload,
  FaEnvelope,

} from "react-icons/fa";

function Hero() {
  return (
    <section className="hero" id="home">

      {/* Left Side */}

      <div className="hero-text">

        <h3>Hello, I'm 👋</h3>

        <h1>Ram Prasad Dhobi</h1>

        <h2>B.Tech in Information Technology Student</h2>

        <p>
          Passionate about Web Development, Data Analysis,
          Python, React and Artificial Intelligence.

          I enjoy building responsive websites and solving
          real-world problems through software.
        </p>

        <div className="hero-buttons">

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-btn view-btn"
          >
            <FaEye />
            View CV
          </a>

          <a
            href="/resume.pdf"
            download="Ram_Prasad_Dhobi_CV.pdf"
            className="hero-btn download-btn"
          >
            <FaDownload />
            Download CV
          </a>

          <a
            href="#contact"
            className="hero-btn contact-btn"
          >
            <FaEnvelope />
            Contact Me
          </a>

        </div>

      </div>

      {/* Right Side */}

      <div className="hero-image">

        <img
          src="/profile.jpg"
          alt="Ram Prasad Dhobi"
        />


      </div>

    </section>
  );
}

export default Hero;