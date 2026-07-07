import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">


      <ul className="nav-links">
        <li><a href="#home">Home</a></li><br />
        <li><a href="#about">About</a></li><br />
        <li><a href="#education">Education</a></li><br />
        <li><a href="#skills">Skills</a></li><br />
        <li><a href="#skills">Projects</a></li><br />
        <li><a href="#contact">Contact</a></li><br />
      </ul>

      <div className="empty"></div>

    </nav>
  );
}

export default Navbar;