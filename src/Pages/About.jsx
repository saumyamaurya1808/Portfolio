import profileImg from "../assets/img.jpg";

function About() {
  return (
    <>
      <style>{`
        .about {
          padding: 100px 20px;
          background: linear-gradient(to bottom right, #0f172a, #1e293b);
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: hidden;
          position: relative;
        }

        .about::before {
          content: "";
          position: absolute;
          width: 350px;
          height: 350px;
          background: rgba(56, 189, 248, 0.15);
          border-radius: 50%;
          top: -80px;
          left: -80px;
          filter: blur(90px);
        }

        .about::after {
          content: "";
          position: absolute;
          width: 300px;
          height: 300px;
          background: rgba(236, 72, 153, 0.15);
          border-radius: 50%;
          bottom: -80px;
          right: -80px;
          filter: blur(90px);
        }

        .about-container {
          max-width: 1200px;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 60px;
          align-items: center;
          position: relative;
          z-index: 2;
        }

        /* IMAGE SECTION */
        .about-img {
          display: flex;
          justify-content: center;
          position: relative;
        }

        .about-img img {
          width: 320px;
          height: 320px;
          object-fit: cover;
          border-radius: 30px;
          border: 4px solid rgba(255,255,255,0.15);
          box-shadow: 0 20px 50px rgba(0,0,0,0.35);
          transition: 0.4s ease;
        }

        .about-img img:hover {
          transform: scale(1.04) rotate(-2deg);
        }

        /* TEXT SECTION */
        .about-text h4 {
          color: #38bdf8;
          font-size: 18px;
          margin-bottom: 10px;
          letter-spacing: 1px;
        }

        .about-text h1 {
          font-size: 48px;
          color: #fff;
          margin-bottom: 20px;
          line-height: 1.2;
        }

        .about-text h1 span {
          background: linear-gradient(135deg, #38bdf8, #ec4899);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .about-text p {
          color: #cbd5e1;
          font-size: 17px;
          line-height: 1.9;
          margin-bottom: 18px;
        }

        /* INFO BOXES */
        .about-cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          margin-top: 30px;
        }

        .card {
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.08);
          backdrop-filter: blur(10px);
          padding: 18px;
          border-radius: 18px;
          text-align: center;
          transition: 0.3s ease;
        }

        .card:hover {
          transform: translateY(-8px);
          background: rgba(56, 189, 248, 0.12);
        }

        .card h2 {
          color: #fff;
          font-size: 24px;
          margin-bottom: 5px;
        }

        .card p {
          color: #cbd5e1;
          font-size: 14px;
          margin: 0;
        }

        /* SKILLS */
        .skills {
          margin-top: 35px;
        }

        .skills h2 {
          color: #fff;
          margin-bottom: 18px;
          font-size: 24px;
        }

        .skill-list {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
        }

        .skill {
          padding: 10px 18px;
          border-radius: 30px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.08);
          color: #e2e8f0;
          font-size: 14px;
          transition: 0.3s ease;
          cursor: pointer;
        }

        .skill:hover {
          background: linear-gradient(135deg, #38bdf8, #ec4899);
          color: white;
          transform: scale(1.08);
        }

        /* BUTTON */
        .about-btn {
          margin-top: 35px;
          display: inline-block;
          padding: 14px 28px;
          border-radius: 14px;
          background: linear-gradient(135deg, #38bdf8, #6366f1);
          color: white;
          text-decoration: none;
          font-weight: 600;
          transition: 0.3s ease;
        }

        .about-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 25px rgba(56,189,248,0.3);
        }

        /* MOBILE */
        @media (max-width: 900px) {
          .about-container {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .about-text h1 {
            font-size: 38px;
          }

          .about-cards {
            grid-template-columns: 1fr;
          }

          .skill-list {
            justify-content: center;
          }

          .about-img img {
            width: 260px;
            height: 260px;
          }
        }
      `}</style>

      <section id="about" className="about">
        <div className="about-container">

          {/* IMAGE */}
          <div className="about-img">
            <img src={profileImg} alt="profile" />
          </div>

          {/* TEXT */}
          <div className="about-text">
            <h4>FULL STACK DEVELOPER</h4>

            <h1>
              Hi, I'm <span>Saumya Maurya</span>
            </h1>

            <p>
              I am a passionate Full Stack Developer with hands-on experience
              in building modern and responsive web applications using
              React.js, Node.js, Express.js, and MongoDB.
            </p>

            <p>
              I have developed projects like a Digital Examination Management
              System and Restaurant Management System that strengthened my
              frontend, backend, database, and problem-solving skills.
            </p>

            <p>
              I enjoy creating clean UI designs, developing scalable
              applications, and continuously learning new technologies to grow
              as a software engineer.
            </p>

            {/* CARDS */}
            <div className="about-cards">
              <div className="card">
                <h2>2+</h2>
                <p>Projects Completed</p>
              </div>

              <div className="card">
                <h2>MERN</h2>
                <p>Tech Stack</p>
              </div>

              <div className="card">
                <h2>Fresher</h2>
                <p>Open to Work</p>
              </div>
            </div>

            {/* SKILLS */}
            <div className="skills">
              <h2>Technical Skills</h2>

              <div className="skill-list">
                <span className="skill">HTML</span>
                <span className="skill">CSS</span>
                <span className="skill">JavaScript</span>
                <span className="skill">React.js</span>
                <span className="skill">Node.js</span>
                <span className="skill">Express.js</span>
                <span className="skill">MongoDB</span>
                <span className="skill">SQL</span>
                <span className="skill">Git & GitHub</span>
                <span className="skill">REST API</span>
              </div>
            </div>

            <a href="#projects" className="about-btn">
              View My Projects
            </a>
          </div>

        </div>
      </section>
    </>
  );
}

export default About;