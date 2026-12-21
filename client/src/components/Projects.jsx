import { FaUsers, FaShoppingCart, FaHandsHelping, FaTools, FaInstagram, FaTshirt, FaGithub } from "react-icons/fa";
import { portfolio } from "../data/portfolio";

const icons = [FaUsers, FaShoppingCart, FaHandsHelping, FaTools, FaInstagram, FaTshirt];

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="row g-4">
          {portfolio.projects.map((p, i) => {
            const Icon = icons[i];
            return (
              <div className="col-md-6 col-lg-4 item" style={{ "--i": i }} key={p.title}>
                <div className="panel project h-100 d-flex flex-column">
                  <div className="project-top"><Icon /></div>
                  <div className="p-4 d-flex flex-column flex-grow-1">
                    <h3 className="h5 fw-bold">{p.title}</h3>
                    <p className="small text-body-secondary flex-grow-1">{p.description}</p>
                    <div className="mb-3">{p.tech.map((t) => <span className="chip sm" key={t}>{t}</span>)}</div>
                    <a href={p.github || portfolio.social.github} target="_blank" rel="noreferrer" className="btn btn-sm btn-outline-accent align-self-start">
                      <FaGithub className="me-2" />View on GitHub
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
