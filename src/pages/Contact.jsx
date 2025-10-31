import React from "react";

const Contact = () => {
  return (
    <section className="container my-5 text-center">
      <h2 className="mb-4">Get in Touch 📞</h2>
      <p className="text-secondary mb-4">
        I’d love to connect! You can reach me directly through any of the platforms below.
      </p>

      <div className="d-flex justify-content-center gap-3 flex-wrap">
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=dhaliwalharman397@gmail.com"
          className="btn btn-outline-secondary"
        >
          <i className="bi bi-envelope me-2"></i>Email
        </a>

        <a
          href="https://www.linkedin.com/in/harman-dhaliwal-8a516024a/"
          className="btn btn-outline-primary"
          target="_blank"
          rel="noreferrer"
        >
          <i className="bi bi-linkedin me-2"></i>LinkedIn
        </a>

        <a
          href="https://github.com/harman077"
          className="btn btn-outline-dark"
          target="_blank"
          rel="noreferrer"
        >
          <i className="bi bi-github me-2"></i>GitHub
        </a>

        <a
          href="tel:+919888369563"
          className="btn btn-outline-success"
        >
          <i className="bi bi-telephone me-2"></i>Call Me
        </a>
      </div>

      <p className="mt-4 text-muted">
        📍 Based in India | Open to internships and junior developer roles.
      </p>
    </section>
  );
};

export default Contact;
