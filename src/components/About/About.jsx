import "./About.css";

function About() {
  return (
    <section className="about" id="about">

      <div className="about-container">

        <div className="about-content">

         <h2 className="section-title">
  About <span>Me</span>
</h2>
          <p>
            Hello! I'm <strong>Ram Prasad Dhobi</strong>, a passionate B.Tech
            Information Technology student at Lumbini Technological University.
          </p>

          <p>
            I enjoy designing modern websites, solving programming problems,
            learning new technologies, and working on real-world software
            projects. My interests include Web Development, Data Analysis,
            Python, React, and Artificial Intelligence.
          </p>

          <div className="about-info">

            <div className="info-card">
              <h4>🎓 Education</h4>
              <p>B.Tech in Information Technology</p>
            </div>

            <div className="info-card">
              <h4>💻 Skills</h4>
              <p>HTML, CSS, JavaScript, React, Python</p>
            </div>

            <div className="info-card">
              <h4>📍 Location</h4>
              <p>Janaki Gaupalika-4, Banke, Nepal</p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;