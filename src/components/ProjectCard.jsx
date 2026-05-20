function ProjectCard({ title, desc, tech = [], link }) {
  return (
    <>
      <style>{`
        .card {
          background: white;
          border-radius: 15px;
          padding: 20px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
          transition: 0.3s;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
        }

        .card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.2);
        }

        .card h3 {
          margin-bottom: 10px;
          color: #0f172a;
        }

        .card p {
          font-size: 14px;
          color: #475569;
          margin-bottom: 15px;
        }

        .tech {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 15px;
        }

        .tech span {
          background: #e2e8f0;
          padding: 5px 10px;
          border-radius: 10px;
          font-size: 12px;
        }

        .btn {
          padding: 8px 15px;
          border-radius: 20px;
          border: none;
          background: #38bdf8;
          cursor: pointer;
          font-size: 13px;
          transition: 0.3s;
        }

        .btn:hover {
          background: #0ea5e9;
        }
      `}</style>

      <div className="card">
        <div>
          <h3>{title}</h3>
          <p>{desc}</p>

          <div className="tech">
            {tech.map((item, index) => (
              <span key={index}>{item}</span>
            ))}
          </div>
        </div>

        <a href={link} target="_blank">
          <button className="btn">View Project</button>
        </a>
      </div>
    </>
  );
}

export default ProjectCard;