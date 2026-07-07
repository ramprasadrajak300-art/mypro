import "./Footer.css";
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
  FaChevronUp,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <h2>Ram Prasad Dhobi</h2>

      <p className="footer-desc">
        B.Tech in Information Technology • Web Developer • Python Enthusiast • Data Analyst
      </p>

      <div className="footer-social">
        <a
          href="https://github.com/ramprasadrajak300-art"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/ramprasad-rajak-6ab39241b/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin />
        </a>

        <a
          href="https://facebook.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaFacebook />
        </a>

        <a
          href="https://instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram />
        </a>
      </div>

      <a href="#home" className="top-btn">
  <FaChevronUp />
</a>
      <div className="footer-line"></div>

      <p className="copyright">
        © 2026 Ram Prasad Dhobi | Designed with ❤️ using React
      </p>

    </footer>
  );
}

export default Footer;