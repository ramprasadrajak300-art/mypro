import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">


      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#education">Education</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <div className="empty"></div>

    </nav>
  );
}

export default Navbar;