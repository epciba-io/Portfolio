import { useEffect, useState } from "react";
import { portfolio } from "../data/portfolio";

const links = ["home", "about", "experience", "projects", "skills", "education", "contact"];

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 20);
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar navbar-expand-lg fixed-top${scrolled ? " scrolled" : ""}`}>
      <div className="scroll-line" style={{ width: `${progress}%` }} />
      <div className="container">
        <a className="navbar-brand fw-bold" href="#home">
          {portfolio.name.split(" ")[1]}<span className="dot">.</span>
        </a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            {links.map((l) => (
              <li className="nav-item" key={l}>
                <a className="nav-link text-capitalize" href={`#${l}`}>{l}</a>
              </li>
            ))}
          
          </ul>
        </div>
      </div>
    </nav>
  );
}
