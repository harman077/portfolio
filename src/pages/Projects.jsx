import React from "react";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Portfolio Website",
      description:
        "A modern and responsive personal portfolio built using React and Bootstrap, showcasing my projects, resume, and skills.",
      github: "https://github.com/harman077/portfolio",
      live: "https://harman077.github.io/portfolio/",
    },
    {
      id: 2,
      title: "Todo App",
      description:
        "A simple yet functional Todo App made with React. Features task creation, editing, deletion, and local storage persistence.",
      github: "https://github.com/harman077/todo-app/",
      live: "https://harman077.github.io/todo-app/",
    },
    {
      id: 3,
      title: "Weather App",
      description:
        "A weather forecasting app built with React that fetches live weather data using OpenWeather API and displays current conditions by city.",
      github: "https://github.com/harman077/weather-app",
      live: "https://harman077.github.io/weather-app/",
    },
    {
  id: 4,
  title: "SlipKart E-commerce",
  description:
    "SlipKart is a modern e-commerce web application built with React and Redux Toolkit. It allows users to browse products, add items to the cart, manage quantities, and view the total price in real time. The project focuses on component-based architecture, state management with Redux, and a responsive UI for a smooth shopping experience.",
  github: "https://github.com/harman077/slipkart",
  live: "https://vercel.com/harman077s-projects/slipkart",
},
  ];

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-5 fw-bold">My Projects 💻</h1>

      <div className="row justify-content-center">
        {projects.map((project) => (
          <div key={project.id} className="col-md-4 col-sm-6 mb-4">
            <div className="card shadow-lg border-0 h-100 project-card">
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-semibold">{project.title}</h5>
                <p className="card-text text-secondary">{project.description}</p>
                <div className="mt-auto">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-dark me-2"
                  >
                    <i className="bi bi-github me-1"></i> GitHub
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <i className="bi bi-box-arrow-up-right me-1"></i> Live Demo
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>
        {`
          .project-card {
            transition: all 0.3s ease;
            border-radius: 15px;
          }

          .project-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 8px 20px rgba(0,0,0,0.15);
          }

          .btn {
            border-radius: 8px;
            font-weight: 500;
          }

          @media (max-width: 768px) {
            .project-card {
              margin-bottom: 1rem;
            }
          }
        `}
      </style>
    </div>
  );
};

export default Projects;
