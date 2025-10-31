import React from 'react';
import { Link } from 'react-router-dom';
import harmanImage from "../assets/harmanImage.jpg"; // optional hero image

const Home = () => {
  return (
    <div className="container mt-5">

      {/* Hero Section */}
      <section className="text-center mb-5">
        <img 
          src={harmanImage} 
          alt="Harman" 
          className="rounded-circle mb-3" 
          style={{ width: "150px", height: "150px", objectFit: "cover" }} 
        />
        <h1 className="display-4">Hi, I’m Harman</h1>
        <p className="lead">Frontend Developer | React | HTML | CSS | Bootstrap</p>
        <p>
          I specialize in building responsive and interactive web applications. 
          I have also learned backend basics with Django and Express to integrate frontend with APIs.
        </p>
        <Link to="/projects" className="btn btn-primary mt-3">View Projects</Link>
      </section>

      {/* Skills Section */}
      <section className="mb-5">
        <h2 className="mb-4">Skills</h2>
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

      {/* About / Certifications */}
      <section className="mb-5">
        <h2 className="mb-4">About Me</h2>
        <p>
          I’m a passionate frontend developer with a strong foundation in React, HTML, CSS, and Bootstrap. 
          I have completed a MERN Stack certification and built small personal projects to practice backend integration. 
          My goal is to create engaging and responsive web applications while continuously improving my skills.
        </p>
      </section>

      {/* Call to Action */}
      <section className="text-center">
        <Link to="/contact" className="btn btn-success btn-lg m-2">Hire Me</Link>
      </section>
      
    </div>
  );
};

export default Home;
