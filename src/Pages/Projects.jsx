import ProjectCard from "../components/ProjectCard";

function Projects() {
  const projects = [
    {
  title: "Digital Examination Management System",
  desc: "A full-stack MERN application for conducting secure online examinations with role-based authentication, exam management, and automated result generation.",
  tech: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Socket.io"],
  link: "https://github.com/saumyamaurya1808/Digital-Examination-System.git",
},
{
  title: "Restaurant Website",
  desc: "A full-stack MERN restaurant application featuring an interactive menu, online food ordering, responsive UI, and seamless customer experience.",
  tech: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
  link: "https://resturant-delivery-theta.vercel.app/",
},
{
  title: "Job Portal",
  desc: "A full-stack MERN job portal with JWT authentication, role-based access, job posting, company management, profile management, and job application tracking.",
  tech: ["React", "Redux Toolkit", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS"],
  link: "https://github.com/saumyamaurya1808/Job-Portal-",
},
  ];

  return (
    <>
      <style>{`
        .projects {
          padding: 100px 20px;
          background: linear-gradient(to bottom right, #0f172a, #1e293b);
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .projects::before {
          content: "";
          position: absolute;
          width: 400px;
          height: 400px;
          background: rgba(99, 102, 241, 0.15);
          border-radius: 50%;
          top: -100px;
          left: -100px;
          filter: blur(80px);
        }

        .projects::after {
          content: "";
          position: absolute;
          width: 350px;
          height: 350px;
          background: rgba(236, 72, 153, 0.15);
          border-radius: 50%;
          bottom: -100px;
          right: -100px;
          filter: blur(80px);
        }

        .projects h1 {
          font-size: 42px;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 12px;
          position: relative;
          z-index: 2;
        }

        .projects p {
          color: #cbd5e1;
          font-size: 17px;
          margin-bottom: 55px;
          position: relative;
          z-index: 2;
        }

        .project-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 30px;
          max-width: 1200px;
          margin: auto;
          position: relative;
          z-index: 2;
        }

        .project-card {
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 22px;
          padding: 28px;
          text-align: left;
          transition: all 0.35s ease;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }

        .project-card:hover {
          transform: translateY(-10px) scale(1.02);
          box-shadow: 0 15px 40px rgba(99, 102, 241, 0.35);
        }

        .project-card h2 {
          font-size: 24px;
          color: #fff;
          margin-bottom: 14px;
        }

        .project-card p {
          color: #cbd5e1;
          line-height: 1.7;
          font-size: 15px;
          margin-bottom: 20px;
        }

        .tech-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 20px;
        }

        .tech-stack span {
          background: rgba(99, 102, 241, 0.18);
          color: #e0e7ff;
          padding: 8px 14px;
          border-radius: 30px;
          font-size: 13px;
          font-weight: 500;
          border: 1px solid rgba(255,255,255,0.08);
        }

        .project-btn {
          display: inline-block;
          text-decoration: none;
          padding: 12px 20px;
          border-radius: 12px;
          background: linear-gradient(135deg, #6366f1, #ec4899);
          color: white;
          font-weight: 600;
          transition: 0.3s ease;
        }

        .project-btn:hover {
          opacity: 0.9;
          transform: scale(1.05);
        }

        @media (max-width: 768px) {
          .projects {
            padding: 80px 15px;
          }

          .projects h1 {
            font-size: 32px;
          }

          .projects p {
            font-size: 15px;
          }

          .project-card {
            padding: 22px;
          }
        }
      `}</style>

      <section id="projects" className="projects">
        <h1>My Projects</h1>
        <p>Showcasing some of my latest full stack development work</p>

        <div className="project-container">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <h2>{project.title}</h2>
              <p>{project.desc}</p>

              <div className="tech-stack">
                {project.tech.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="project-btn"
              >
                View Project →
              </a>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Projects;
