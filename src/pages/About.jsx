import React from 'react'; 
import certificateImg from '../assets/certificateImage.jpg'; // Your certificate image

const About = () => {
  return (
    <div className="container mt-5">

      {/* Hero Section */}
      <section className="text-center mb-5">
        <h1 className="mb-3">About Me</h1>
        <p className="lead">
          Hi, I’m Harman, a passionate <strong>Frontend Developer</strong> specializing in 
          <strong> React, HTML, CSS, and Bootstrap</strong>. I focus on building 
          <strong> responsive and interactive web applications</strong> with clean and modern UI.
        </p>
      </section>

      {/* Skills Section */}
      <section className="mb-5">
        <h2 className="mb-4">My Skills</h2>
        <div className="d-flex flex-wrap">
          <span className="badge bg-primary m-1">HTML</span>
          <span className="badge bg-primary m-1">CSS</span>
          <span className="badge bg-primary m-1">JavaScript</span>
          <span className="badge bg-primary m-1">React</span>
          <span className="badge bg-primary m-1">Bootstrap</span>
          <span className="badge bg-secondary m-1">Django</span>
          <span className="badge bg-secondary m-1">Express</span>
          <span className="badge bg-secondary m-1">MERN Stack</span>
        </div>
      </section>

      {/* Career Goal Section */}
      <section className="mb-5">
        <h2 className="mb-4">Career Goal</h2>
        <p>
          My goal is to secure a position as a <strong>Frontend Developer</strong> where I can 
          apply my skills in React and responsive design, contribute to meaningful projects, 
          and continue learning to grow as a professional developer.
        </p>
      </section>

      {/* Certifications Section */}
      <section className="mb-5">
        <h2 className="mb-4">Certifications</h2>
        <div className="d-flex flex-wrap align-items-center">
          <div className="text-center me-3">
            <img 
               src={certificateImg} 
              alt="MERN Stack Certificate" 
              style={{ width: "220px", borderRadius: "5px", boxShadow: "0 2px 6px rgba(0,0,0,0.2)" }}
            />
            <p className="mt-2">MERN Stack Certification - Anshinfotech, Ludhiana</p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
