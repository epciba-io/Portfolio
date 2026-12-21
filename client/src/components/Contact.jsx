
import { useState } from "react";
import { portfolio } from "../data/portfolio";

const initialForm = { name: "", email: "", message: "" };

const API_URL = import.meta.env.VITE_API_URL || "";

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", text: "" });

    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Failed to send message.");

      setStatus({ type: "success", text: data.message });
      setForm(initialForm);
    } catch (err) {
      setStatus({
        type: "danger",
        text: err.message || "Failed to send message.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="alt">
      <div className="container">
        <h2 className="section-title">Contact Me</h2>
        <div className="row g-5">
          <div className="col-lg-5">
            <p className="fs-5">
              Have a project in mind or want to work together? Send me a message.
            </p>
            <p className="mb-1">
              <strong>Email:</strong> {portfolio.email}
            </p>
            <p><strong>Phone:</strong> {portfolio.phone}</p>
          </div>

          <div className="col-lg-7">
            <form className="panel p-4" onSubmit={handleSubmit}>
              {status.text && (
                <div className={`alert alert-${status.type}`}>
                  {status.text}
                </div>
              )}

              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-accent"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
