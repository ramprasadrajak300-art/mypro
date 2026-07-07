import "./Skills.css";

function Skills() {
  return (
    <section className="skills" id="skills">

      <h2 className="section-title">
        My <span>Skills</span>
      </h2>

      <div className="skills-container">

        <div className="skill-card">
          <h3>HTML</h3>
          <div className="progress">
            <div className="progress-bar html">95%</div>
          </div>
        </div>

        <div className="skill-card">
          <h3>CSS</h3>
          <div className="progress">
            <div className="progress-bar css">90%</div>
          </div>
        </div>

        <div className="skill-card">
          <h3>JavaScript</h3>
          <div className="progress">
            <div className="progress-bar js">85%</div>
          </div>
        </div>

        <div className="skill-card">
          <h3>React</h3>
          <div className="progress">
            <div className="progress-bar react">80%</div>
          </div>
        </div>

        <div className="skill-card">
          <h3>Python</h3>
          <div className="progress">
            <div className="progress-bar python">90%</div>
          </div>
        </div>

        <div className="skill-card">
          <h3>Data Analysis</h3>
          <div className="progress">
            <div className="progress-bar data">75%</div>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Skills;