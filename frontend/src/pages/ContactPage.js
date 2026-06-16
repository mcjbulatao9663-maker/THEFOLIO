import React, { useState, useEffect } from "react";
import "../style.css";
import { NavLink } from "react-router-dom";

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [msg, setMsg] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim() && email.trim() && message.trim()) {
      setMsg("✅ Message sent successfully!");
      setName("");
      setEmail("");
      setMessage("");
    } else {
      setMsg("❌ Please complete all fields.");
      alert("Error: Please fill in all required fields before submitting.");
    }
  };

  const toggleTheme = () => setDarkMode(!darkMode);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") setDarkMode(true);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div>
      <header>
        <div className="logo">💜 BTS Merch Blog</div>
        <nav>
          <ul className="nav-menu">
            <li><NavLink to="/home" className={({isActive}) => isActive ? "active" : ""}>Home</NavLink></li>
            <li><NavLink to="/about" className={({isActive}) => isActive ? "active" : ""}>About</NavLink></li>
            <li><NavLink to="/contact" className={({isActive}) => isActive ? "active" : ""}>Contact</NavLink></li>
            <li><NavLink to="/register" className={({isActive}) => isActive ? "active" : ""}>Register</NavLink></li>
          </ul>
        </nav>
      </header>

      <main className="contact-form">
        <h2>Get in Touch</h2>
        <p>Want to share your BTS merch collection, ask about drops, or connect with fellow ARMY? Fill out the form below!</p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Your Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <p style={{ color: msg.includes("successfully") ? "green" : "red" }}>
            {msg}
          </p>

          <input type="submit" value="Send Message" id="newcolor" />
        </form>
      </main>

      <section className="resources">
        <h2>BTS Merch Resources</h2>
        <table>
          <thead>
            <tr>
              <th>Resource Name</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Weverse Shop</td>
              <td>Official BTS merch store for albums, light sticks, and limited drops.</td>
            </tr>
            <tr>
              <td>HYBE Merch</td>
              <td>Exclusive collections and collaboration items from HYBE Labels.</td>
            </tr>
            <tr>
              <td>Ktown4u</td>
              <td>Global K-pop retailer offering BTS albums, posters, and photo cards.</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="map">
        <h2>Find Us</h2>
        <iframe
          src="https://maps.google.com/maps?q=HYBE%20Building%20Seoul&t=&z=13&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="300"
          title="map"
        />
      </section>

      <section className="external-links">
        <h2>Explore More</h2>
        <ul>
          <li><a href="https://weverseshop.io/" target="_blank" rel="noreferrer">Weverse Shop</a></li>
          <li><a href="https://ibighit.com/bts/eng/" target="_blank" rel="noreferrer">BTS Official Site</a></li>
          <li><a href="https://www.ktown4u.com/" target="_blank" rel="noreferrer">Ktown4u</a></li>
        </ul>
      </section>

      <button className="theme-toggle" onClick={toggleTheme}>
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      <footer>
        <p>Contact: army@example.com | Phone: (000) 000-0000</p>
        <p>© 2026 BTS Merch Blog</p>
      </footer>
    </div>
  );
}

export default ContactPage;
