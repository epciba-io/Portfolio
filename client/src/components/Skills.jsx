import { portfolio } from "../data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="alt">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <div className="row g-4">
          {portfolio.skills.map((g, i) => (
            <div className="col-md-6 item" style={{ "--i": i }} key={g.group}>
              <h3 className="h6 fw-bold mb-2">{g.group}</h3>
              {g.items.map((s) => <span className="chip" key={s}>{s}</span>)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
