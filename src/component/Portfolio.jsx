import React from 'react';

const Portfolio = () => {
  return (
    <>
      {/* All styles are defined here, inside the component */}
      <style>{`
        /* General Body Styles */
        body {
          font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          margin: 0;
          background-color: #f0f2f5;
          color: #111827; /* Darker gray for better contrast */
        }

        .portfolio-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem 1.5rem; /* Using rem for better accessibility */
        }

        /* Header Styling */
        .portfolio-header {
          text-align: center;
          padding: 4rem 2rem;
          background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
          color: #ffffff;
          border-radius: 16px; /* Larger radius */
          margin-bottom: 3rem;
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
        }

        .portfolio-header h1 {
          margin: 0;
          font-size: 3.5rem;
          font-weight: 800;
        }

        .portfolio-header p {
          font-size: 1.25rem;
          opacity: 0.9;
          margin-top: 0.5rem;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        /* Projects Section */
        .projects-section h2 {
          text-align: center;
          margin-bottom: 3rem;
          font-size: 2.75rem;
          font-weight: 700;
          color: #374151;
        }

        /* Projects Grid - Using CSS Grid for a robust layout */
        .projects-grid {
          display: grid;
          /* On larger screens, create 2 columns of equal width */
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem; /* Space between cards */
        }

        .project-card {
          background-color: #ffffff;
          border-radius: 12px;
          padding: 2rem;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border: 1px solid #e5e7eb;
        }

        .project-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 12px 24px rgba(0, 0, 0, 0.12);
        }

        .project-card h3 {
          margin-top: 0;
          color: #4f46e5;
          font-size: 1.6rem;
          margin-bottom: 0.75rem;
        }
        
        .project-card p {
            line-height: 1.6;
        }

        /* Footer Styling */
        .portfolio-footer {
          text-align: center;
          padding: 2rem;
          margin-top: 4rem;
          border-top: 1px solid #e5e7eb;
          font-size: 1rem;
          color: #6b7280;
        }

        /* === Media Query for Responsiveness === */
        /* This rule applies when the screen width is 768px or less (e.g., tablets and phones) */
        @media (max-width: 768px) {
          .projects-grid {
            /* Switch to a single column layout on smaller screens */
            grid-template-columns: 1fr;
          }

          .portfolio-header h1 {
            font-size: 2.5rem;
          }
          
          .portfolio-header p {
            font-size: 1.1rem;
          }

          .projects-section h2 {
            font-size: 2.25rem;
          }
        }
      `}</style>

      <div className="portfolio-container">
        <header className="portfolio-header">
          <h1>veera hemanth</h1>
          <p>A passionate web developer creating modern and responsive web applications for the digital world.</p>
        </header>

        <main>
          <section id="projects" className="projects-section">
            <h2>My Projects</h2>
            <div className="projects-grid">
              {/* Project 1 */}
              <div className="project-card">
                <h3>SkillBridge</h3>
                <p>A placement interaction system for students, employers, and institutions to streamline the hiring process.</p>
              </div>
              {/* Project 2 */}
              <div className="project-card">
                <h3>React Admin Dashboard</h3>
                <p>Converted a static HTML/CSS admin template into a dynamic and interactive React application.</p>
              </div>
              {/* Project 3 */}
              <div className="project-card">
                <h3>Bakery Website</h3>
                <p>A responsive and visually appealing website for a local bakery, featuring a product slideshow and fixed navigation.</p>
              </div>
              {/* Project 4 */}
              <div className="project-card">
                <h3>Attendance Tracker</h3>
                <p>A React component designed to help manage and track student attendance records efficiently.</p>
              </div>
            </div>
          </section>
        </main>

        <footer className="portfolio-footer">
          <p>&copy; {new Date().getFullYear()} Dasari TejoKiran. All rights reserved.</p>
        </footer>
      </div>
    </>
  );
};

export default Portfolio;
