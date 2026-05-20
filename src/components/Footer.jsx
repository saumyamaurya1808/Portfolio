function Footer() {
  return (
    <>
      <style>{`
        .footer {
          position: relative;
          background: linear-gradient(to right, #020617, #0f172a);
          color: white;
          padding: 70px 20px 25px;
          overflow: hidden;
          border-top: 1px solid rgba(255,255,255,0.08);
        }

        /* GLOW EFFECT */
        .footer::before {
          content: "";
          position: absolute;
          width: 300px;
          height: 300px;
          background: rgba(56, 189, 248, 0.12);
          border-radius: 50%;
          top: -100px;
          left: -100px;
          filter: blur(90px);
        }

        .footer::after {
          content: "";
          position: absolute;
          width: 250px;
          height: 250px;
          background: rgba(236, 72, 153, 0.12);
          border-radius: 50%;
          bottom: -100px;
          right: -100px;
          filter: blur(90px);
        }

        .footer-container {
          max-width: 1200px;
          margin: auto;
          position: relative;
          z-index: 2;
        }

        /* TOP */
        .footer-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 30px;
          margin-bottom: 40px;
        }

        /* BRAND */
        .footer-logo h1 {
          font-size: 34px;
          margin: 0;
          font-weight: 800;
          background: linear-gradient(135deg, #38bdf8, #6366f1, #ec4899);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .footer-logo p {
          color: #cbd5e1;
          margin-top: 10px;
          max-width: 350px;
          line-height: 1.7;
          font-size: 15px;
        }

        /* NAV LINKS */
        .footer-links {
          display: flex;
          gap: 25px;
          flex-wrap: wrap;
        }

        .footer-links a {
          text-decoration: none;
          color: #e2e8f0;
          font-size: 15px;
          transition: 0.3s ease;
          position: relative;
        }

        .footer-links a:hover {
          color: #38bdf8;
        }

        .footer-links a::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -5px;
          width: 0%;
          height: 2px;
          background: #38bdf8;
          transition: 0.3s ease;
        }

        .footer-links a:hover::after {
          width: 100%;
        }

        /* SOCIAL ICONS */
        .footer-social {
          display: flex;
          gap: 16px;
        }

        .footer-social a {
          width: 45px;
          height: 45px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          text-decoration: none;
          font-size: 18px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.08);
          color: white;
          transition: 0.3s ease;
          backdrop-filter: blur(10px);
        }

        .footer-social a:hover {
          transform: translateY(-6px);
          background: linear-gradient(135deg, #38bdf8, #6366f1);
          box-shadow: 0 10px 25px rgba(56,189,248,0.25);
        }

        /* DIVIDER */
        .footer-divider {
          width: 100%;
          height: 1px;
          background: rgba(255,255,255,0.08);
          margin: 25px 0;
        }

        /* BOTTOM */
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
        }

        .footer-bottom p {
          color: #94a3b8;
          font-size: 14px;
          margin: 0;
        }

        .footer-bottom span {
          color: #38bdf8;
          font-weight: 600;
        }

        /* MOBILE */
        @media (max-width: 768px) {

          .footer {
            padding: 60px 20px 20px;
          }

          .footer-top {
            flex-direction: column;
            align-items: flex-start;
          }

          .footer-bottom {
            flex-direction: column;
            align-items: flex-start;
          }

          .footer-logo h1 {
            font-size: 28px;
          }

          .footer-links {
            gap: 18px;
          }
        }
      `}</style>

      <footer className="footer">

        <div className="footer-container">

          {/* TOP SECTION */}
          <div className="footer-top">

            {/* LOGO */}
            <div className="footer-logo">
              <h1>Saumya.</h1>

              <p>
                Passionate Full Stack Developer creating modern,
                responsive, and user-friendly web applications
                using MERN Stack technologies.
              </p>
            </div>

            {/* LINKS */}
            <div className="footer-links">
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
            </div>

            {/* SOCIAL */}
            <div className="footer-social">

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

          {/* DIVIDER */}
          <div className="footer-divider"></div>

          {/* BOTTOM */}
          <div className="footer-bottom">

            <p>
              © 2026 <span>Saumya Maurya</span>. All Rights Reserved.
            </p>

            <p>
              Built with React.js 🚀
            </p>

          </div>

        </div>

      </footer>
    </>
  );
}

export default Footer;