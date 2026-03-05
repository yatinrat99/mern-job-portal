import { useState } from "react";
import { Link } from "react-router-dom";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="container" style={{ padding: "40px 0" }}>
      <div className="card">
        <div className="card-header">
          <h3>Contact Us</h3>
        </div>
        <p style={{ color: "#555", marginBottom: 16 }}>
          Have questions about jobs or hiring? Send us a message and our team
          will get back to you soon.
        </p>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16 }}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: 10 }}
            />
          </div>

          <div style={{ marginBottom: 16 }}>
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: 10 }}
            />
          </div>

          <div style={{ marginBottom: 16 }}>
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: 10 }}
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Send Message
          </button>
        </form>
      </div>

      <div className="grid grid-3" style={{ marginTop: 30 }}>
        <div className="card">
          <div className="card-header">
            <h3>Email</h3>
          </div>
          <p style={{ color: "#555" }}>support@jobportal.com</p>
        </div>

        <div className="card">
          <div className="card-header">
            <h3>Phone</h3>
          </div>
          <p style={{ color: "#555" }}>+91 98765 43210</p>
        </div>

        <div className="card">
          <div className="card-header">
            <h3>Address</h3>
          </div>
          <p style={{ color: "#555" }}>Mandvi, Maharashtra, India</p>
        </div>
      </div>

      <div style={{ marginTop: 20 }}>
        <Link to="/" className="btn">
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default Contact;
