import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import API from "../api/axios";
import "../style.css";

function HomePage() {
  const [darkMode, setDarkMode] = useState(false);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch posts from backend
  useEffect(() => {
    API.get("/posts")
      .then((res) => setPosts(res.data))
      .finally(() => setLoading(false));
  }, []);

  // Theme toggle
  const toggleTheme = () => setDarkMode(!darkMode);

  // Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") setDarkMode(true);
  }, []);

  // Apply theme
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  if (loading) return <p>Loading BTS merch posts...</p>;

  return (
    <div>
      <header>
        <div className="logo">💜 BTS Merch Blog</div>
        <nav>
          <ul className="nav-menu">
            <li>
              <NavLink to="/home" className={({ isActive }) => isActive ? "active" : ""}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={({ isActive }) => isActive ? "active" : ""}>
                Contact
              </NavLink>
            </li>
            <li>
              <NavLink to="/register" className={({ isActive }) => isActive ? "active" : ""}>
                Register
              </NavLink>
            </li>
          </ul>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-text">
          <h1 style={{ textAlign: "center" }}>Welcome to the ARMY Merch Hub</h1>
          <p style={{ textAlign: "center" }}>
            Sharing BTS merch drops, collection tips, and fandom inspiration
          </p>
        </div>
      </section>

      <main>
        <div className="preview-container">
          <div className="preview">
            <h2>About My BTS Journey</h2>
            <p>Discover how I became an ARMY and started collecting merch.</p>
            <Link to="/about">Read More →</Link>
          </div>

          <div className="preview">
            <h2>Connect & Share</h2>
            <p>Find official BTS resources and ways to reach out.</p>
            <Link to="/contact">Explore →</Link>
          </div>

          <div className="preview">
            <h2>Join the ARMY Community</h2>
            <p>Sign up to share your merch collections and concert experiences.</p>
            <Link to="/register">Register →</Link>
          </div>
        </div>

        <section className="highlights">
          <h2>Merch Highlights</h2>
          <ul>
            <li>Album unboxings and reviews</li>
            <li>Army Bomb light stick guides</li>
            <li>Photo card trading and collecting tips</li>
            <li>Updates on official merch drops</li>
          </ul>
        </section>

        <div className="home-page">
          <h2>Latest Posts</h2>
          {posts.length === 0 ? (
            <div className="posts-grid">
              {/* Sample BTS merch cards */}
              <div className="post-card">
                <img
                  src="https://upload.wikimedia.org/wikipedia/en/3/3e/BTS_-_Map_of_the_Soul_Persona.png"
                  alt="BTS Album"
                />
                <h3>Album Unboxing</h3>
                <p>Exploring Map of the Soul: Persona and its inclusions.</p>
                <small>By Army · April 5, 2026</small>
              </div>

              <div className="post-card">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/9/9a/Army_Bomb.jpg"
                  alt="Army Bomb"
                />
                <h3>Army Bomb Guide</h3>
                <p>How to use the BTS light stick at concerts.</p>
                <small>By Army · April 1, 2026</small>
              </div>
            </div>
          ) : (
            <div className="posts-grid">
              {posts.map((post) => (
                <div key={post._id} className="post-card">
                  {post.image && (
                    <img
                      src={`http://localhost:5000/uploads/${post.image}`}
                      alt={post.title}
                    />
                  )}
                  <h3>
                    <Link to={`/posts/${post._id}`}>{post.title}</Link>
                  </h3>
                  <p>{post.body.substring(0, 120)}...</p>
                  <small>
                    By {post.author?.name} ·{" "}
                    {new Date(post.createdAt).toLocaleDateString()}
                  </small>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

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

export default HomePage;
