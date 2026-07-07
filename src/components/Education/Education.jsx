import "./Education.css";

function Education() {
  return (
    <section className="education" id="education">

      <h2 className="section-title">
        My <span>Education</span>
      </h2>

      <div className="timeline">

        <div className="timeline-item">
          <div className="timeline-dot"></div>

          <div className="timeline-content">
            <span className="year">2023 - Present</span>

            <h3>B.Tech in Information Technology</h3>

            <h4>Lumbini Technological University</h4>

            <p>
              Currently pursuing Bachelor's degree in Information Technology,
              focusing on Web Development, Programming,
              Artificial Intelligence and Data Analysis.
            </p>
          </div>
        </div>

        <div className="timeline-item">
          <div className="timeline-dot"></div>

          <div className="timeline-content">
            <span className="year">2021 - 2023</span>

            <h3>Higher Secondary (+2)</h3>

            <h4>Mangal Prasad H.S.S</h4>

            <p>
              Completed higher secondary education with  Science.
            </p>
          </div>
        </div>

        <div className="timeline-item">
          <div className="timeline-dot"></div>

          <div className="timeline-content">
            <span className="year">2019 - 2021</span>

            <h3>Secondary Education Examination (SEE)</h3>

            <h4>Shree Janaki H.S.S</h4>

            <p>
              Successfully completed SEE with good academic performance.
            </p>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Education;