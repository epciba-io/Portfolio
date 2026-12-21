import { useEffect, useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from "react-icons/fa";
import { portfolio } from "../data/portfolio";

export default function Hero() {
  const roles = portfolio.roles;
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = roles[index % roles.length];
    let t;
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), 1400);
    else if (deleting && text === "") { setDeleting(false); setIndex((i) => i + 1); }
    else t = setTimeout(() => setText(word.slice(0, text.length + (deleting ? -1 : 1))), deleting ? 45 : 90);
    return () => clearTimeout(t);
  }, [text, deleting, index, roles]);

  return (
    <section id="home" className="hero">
      <div className="blob b1" /><div className="blob b2" />
      <div className="container position-relative">
        <div className="row align-items-center g-5">
          <div className="col-lg-7 text-center text-lg-start hero-in">
            <p className="hero-hello mb-2">Hi, my name is</p>
            <h1 className="hero-name">{portfolio.name}</h1>
            <h2 className="hero-role">
              <span>{text}</span><span className="typing-cursor">|</span>
            </h2>
            <p className="lead text-body-secondary mb-4">{portfolio.tagline}</p>
            <div className="d-flex flex-wrap gap-2 justify-content-center justify-content-lg-start mb-4">
              <a href="#projects" className="btn btn-accent px-4">View my work</a>
              <a href={portfolio.resume} download className="btn btn-outline-accent px-4">
                <FaDownload className="me-2" />Download CV
              </a>
              <a href="#contact" className="btn btn-ghost px-4">Contact me</a>
            </div>
            <div className="d-flex gap-3 justify-content-center justify-content-lg-start fs-4 social">
              <a href={portfolio.social.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
              <a href={portfolio.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
              <a href={`mailto:${portfolio.email}`} aria-label="Email"><FaEnvelope /></a>
            </div>
          </div>
          <div className="col-lg-5 text-center">
            <div className="photo-wrap">
              <div className="photo-ring" />
              <img src={portfolio.photo} alt={portfolio.name} className="hero-photo" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
