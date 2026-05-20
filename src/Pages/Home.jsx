import profileImg from "../assets/img2.png";

function Home() {
  return (
    <>
      <style>{`
        .home {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
          overflow: hidden;
          padding: 0 20px;

          /* BACKGROUND IMAGE */
          background: url(${profileImg}) no-repeat center center/cover;
        }

        /* DARK OVERLAY */
        .home::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to right,
            rgba(15, 23, 42, 0.92),
            rgba(15, 23, 42, 0.75)
          );
        }

        /* GLOW EFFECTS */
        .home::after {
          content: "";
          position: absolute;
          width: 400px;
          height: 400px;
          background: rgba(56, 189, 248, 0.18);
          border-radius: 50%;
          top: -120px;
          right: -120px;
          filter: blur(90px);
        }

        .home-container {
          position: relative;
          z-index: 2;
          max-width: 900px;
          text-align: center;
          animation: fadeUp 1s ease;
        }

        /* SMALL TAG */
        .home-tag {
          display: inline-block;
          padding: 10px 22px;
          border-radius: 30px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.08);
          color: #38bdf8;
          font-size: 14px;
          margin-bottom: 25px;
          backdrop-filter: blur(10px);
          letter-spacing: 1px;
        }

        /* MAIN TITLE */
        .home h1 {
          font-size: 64px;
          line-height: 1.2;
          margin-bottom: 18px;
          color: white;
          font-weight: 800;
        }

        .home h1 span {
          background: linear-gradient(135deg, #38bdf8, #6366f1, #ec4899);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* SUBTITLE */
        .home h2 {
          font-size: 28px;
          font-weight: 500;
          color: #cbd5e1;
          margin-bottom: 25px;
        }

        /* DESCRIPTION */
        .home p {
          max-width: 700px;
          margin: auto;
          font-size: 18px;
          line-height: 1.9;
          color: #e2e8f0;
          margin-bottom: 40px;
        }

        /* BUTTONS */
        .btn-group {
          display: flex;
          justify-content: center;
          gap: 20px;
          flex-wrap: wrap;
        }

        .btn {
          padding: 15px 32px;
          border-radius: 14px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s ease;
          text-decoration: none;
        }

        .btn-primary {
          background: linear-gradient(135deg, #38bdf8, #6366f1);
          color: white;
          border: none;
          box-shadow: 0 10px 25px rgba(56,189,248,0.3);
        }

        .btn-primary:hover {
          transform: translateY(-5px) scale(1.03);
        }

        .btn-outline {
          border: 1px solid rgba(255,255,255,0.2);
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(10px);
          color: white;
        }

        .btn-outline:hover {
          background: rgba(255,255,255,0.12);
          transform: translateY(-5px);
        }

        /* SOCIAL ICONS */
        .social-links {
          margin-top: 45px;
          display: flex;
          justify-content: center;
          gap: 18px;
        }

        .social-links a {
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: rgba(255,255,255,0.08);
          color: white;
          text-decoration: none;
          font-size: 20px;
          transition: 0.3s ease;
          border: 1px solid rgba(255,255,255,0.08);
        }

        .social-links a:hover {
          transform: translateY(-6px);
          background: linear-gradient(135deg, #38bdf8, #6366f1);
        }

        /* SCROLL */
        .scroll-down {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          color: #cbd5e1;
          font-size: 14px;
          animation: bounce 1.5s infinite;
          z-index: 2;
          letter-spacing: 1px;
        }

        @keyframes bounce {
          0%, 100% {
            transform: translate(-50%, 0);
          }
          50% {
            transform: translate(-50%, 10px);
          }
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* MOBILE */
        @media (max-width: 768px) {
          .home h1 {
            font-size: 42px;
          }

          .home h2 {
            font-size: 22px;
          }

          .home p {
            font-size: 16px;
          }

          .btn {
            width: 100%;
            max-width: 260px;
          }
        }
      `}</style>

      <section id="home" className="home">
        <div className="home-container">

          <div className="home-tag">
            🚀 Full Stack Developer | MERN Stack
          </div>

          <h1>
            Hi, I'm <span>Saumya Maurya</span>
          </h1>

          <h2>
            Building Modern & Scalable Web Applications
          </h2>

          <p>
            Passionate Full Stack Developer skilled in React.js,
            Node.js, Express.js, MongoDB, and PostgreSQL.
            I love creating responsive, user-friendly, and
            high-performance web applications with clean UI/UX.
          </p>

          <div className="btn-group">

            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>

            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>

          </div>

          {/* SOCIAL LINKS */}
          <div className="social-links">

            <a
              href="https://github.com/saumyamaurya1808"
              target="_blank"
              rel="noreferrer"
            >
              💻
            </a>

            <a
              href="https://www.linkedin.com/in/saumyamaurya01"
              target="_blank"
              rel="noreferrer"
            >
              🔗
            </a>

            <a href="mailto:saumyamaurya1808@gmail.com">
              📧
            </a>

          </div>

        </div>

        {/* SCROLL */}
        <div className="scroll-down">
          ↓ Scroll Down
        </div>
      </section>
    </>
  );
}

export default Home;