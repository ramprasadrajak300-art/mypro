import "./Projects.css";

function Projects() {
  return (
    <section className="projects" id="projects">

      <h2 className="section-title">
        My <span>Projects</span>
      </h2>

      <div className="projects-container">

        {/* Project 1 */}
        <div className="project-card">

          <img src="/school.jpg" alt="School Management Website" />

          <div className="project-content">

            <h3>School Management Website</h3>

            <p>
              A modern and responsive School Management Website for managing
              students, teachers, attendance, classes, examinations, and school
              information through an interactive dashboard.
            </p>

            <div className="tech">
              <span>React</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>Python</span>
            </div>

            <div className="project-buttons">
              <a href="#">Live Demo</a>
              <a href="#">GitHub</a>
            </div>

          </div>

        </div>

        {/* Project 2 */}
        <div className="project-card">

          <img src="/weather.jpg" alt="Weather App" />

          <div className="project-content">

            <h3>Weather App</h3>

            <p>
              A weather application that displays real-time weather information
              for Nepalgunj and other cities using the OpenWeather API.
            </p>

            <div className="tech">
              <span>React</span>
              <span>API</span>
              <span>CSS</span>
            </div>

            <div className="project-buttons">
              <a href="#">Live Demo</a>
              <a href="#">GitHub</a>
            </div>

          </div>

        </div>

        {/* Project 3 */}
        <div className="project-card">

          <img src="/todo.jpg" alt="To-Do List" />

          <div className="project-content">

            <h3>To-Do List App</h3>

            <p>
              A task management application that allows users to add, edit,
              complete, and delete daily tasks with a clean interface.
            </p>

            <div className="tech">
              <span>React</span>
              <span>JavaScript</span>
              <span>CSS</span>
            </div>

            <div className="project-buttons">
              <a href="#">Live Demo</a>
              <a href="#">GitHub</a>
            </div>

          </div>

        </div>

        {/* Project 4 */}
        <div className="project-card">

          <img src="/calculator.jpg" alt="Calculator App" />

          <div className="project-content">

            <h3>Calculator App</h3>

            <p>
              A responsive calculator application capable of performing basic
              arithmetic operations with a modern user interface.
            </p>

            <div className="tech">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
            </div>

            <div className="project-buttons">
              <a href="#">Live Demo</a>
              <a href="#">GitHub</a>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Projects;