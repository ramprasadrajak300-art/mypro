import "./Hero.css";
import {
  FaDownload,
  FaEnvelope,
  FaEye
} from "react-icons/fa";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-left">

        <h4>Hello, I'm 👋</h4>

        <h1>
          Ram Prasad <span>Dhobi</span>
        </h1>

        <h2>B.Tech Information Technology Student</h2>

        <p>
          Passionate about Web Development, Data Analysis, Python,
          React and Artificial Intelligence. I enjoy building modern,
          responsive websites and solving real-world problems through
          software.
        </p>

        <div className="hero-buttons">

          <a
            href="/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-btn view-btn"
          >
            <FaEye />
            View CV
          </a>
<a
  href="/cv.pdf"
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

      <div className="hero-right">

        <div className="image-box">
          <img src="/profile.jpg" alt="Ram Prasad Dhobi" />
        </div>

      </div>

    </section>
  );
}

export default Hero;