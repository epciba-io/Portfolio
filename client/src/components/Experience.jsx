import { portfolio } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="alt">
      <div className="container">
        <h2 className="section-title">Work experience</h2>
        <div className="timeline">
          {portfolio.experience.map((job, i) => (
            <div className="timeline-item item" style={{ "--i": i }} key={i}>
              <span className="timeline-dot" />
              <span className="badge badge-accent mb-2">{job.period}</span>
              <h3 className="h5 fw-bold mb-1">{job.role}</h3>
              <p className="text-accent fw-semibold mb-3">{job.company}</p>
              <ul className="mb-0">
                {job.points.map((p, j) => <li className="mb-2" key={j}>{p}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
