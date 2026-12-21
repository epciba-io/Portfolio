import { FaExternalLinkAlt } from "react-icons/fa";
import { portfolio } from "../data/portfolio";

export default function Education() {
  return (
    <section id="education">
      <div className="container">
        <h2 className="section-title">Education & certifications</h2>
        <div className="row g-4">
          <div className="col-lg-7">
            <div className="timeline">
              {portfolio.education.map((e, i) => (
                <div className="timeline-item item" style={{ "--i": i }} key={i}>
                  <span className="timeline-dot" />
                  <span className="badge badge-accent mb-2">{e.year}</span>
                  <h3 className="h5 fw-bold mb-1">{e.degree}</h3>
                  <p className="text-accent mb-1">{e.school}</p>
                  <p className="small text-body-secondary mb-0">{e.details}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-5">
            <div className="panel p-4 item" style={{ "--i": 1 }}>
              <h3 className="h5 fw-bold mb-3">Certifications</h3>
              <ul className="ps-3">
                {portfolio.certifications.map((c) => <li key={c.title}>{c.title}</li>)}
              </ul>
              <a href={portfolio.certLink} target="_blank" rel="noreferrer" className="btn btn-sm btn-outline-accent mb-4">
                All certificates on LinkedIn <FaExternalLinkAlt className="ms-1" />
              </a>
              <h3 className="h5 fw-bold mb-3">Languages</h3>
              {portfolio.languages.map((l) => (
                <div className="d-flex justify-content-between align-items-center mb-2" key={l.name}>
                  <span>{l.name} <span className="small text-body-secondary">({l.level})</span></span>
                  <span>{[1, 2, 3, 4, 5].map((n) => <span key={n} className={`lang-dot${n <= l.dots ? " on" : ""}`} />)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
