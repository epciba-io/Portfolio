import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import { portfolio } from "../data/portfolio";

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <h2 className="section-title">About me</h2>
        <div className="row g-5 align-items-start">
          <div className="col-lg-7">
            <p className="fs-5 item" style={{ "--i": 0 }}>{portfolio.summary}</p>
            <p className="text-body-secondary item" style={{ "--i": 1 }}>{portfolio.story}</p>
            <div className="row g-3 mt-2">
              {portfolio.stats.map((s, i) => (
                <div className="col-4 item" style={{ "--i": i + 2 }} key={s.label}>
                  <div className="stat">
                    <div className="stat-value">{s.value}</div>
                    <div className="small text-body-secondary">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-5 item" style={{ "--i": 2 }}>
            <div className="panel p-4">
              <h3 className="h5 fw-bold mb-3">{portfolio.name}</h3>
              <p className="mb-3 text-body-secondary">{portfolio.roles.join(" | ")}</p>
              <p className="mb-2"><FaEnvelope className="me-2 text-accent" />{portfolio.email}</p>
              <p className="mb-2"><FaPhone className="me-2 text-accent" />{portfolio.phone}</p>
              <p className="mb-0"><FaMapMarkerAlt className="me-2 text-accent" />{portfolio.location}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
