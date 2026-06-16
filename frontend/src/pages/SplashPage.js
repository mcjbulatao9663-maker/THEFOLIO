import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function SplashPage() {
  const [dots, setDots] = useState("");
  const [fade, setFade] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let dotCount = 0;

    const dotInterval = setInterval(() => {
      dotCount = (dotCount + 1) % 4;
      setDots(".".repeat(dotCount));
    }, 500);

    const timer = setTimeout(() => {
      clearInterval(dotInterval);
      setFade(true);

      setTimeout(() => {
        navigate("/home");
      }, 500);
    }, 3000);

    return () => {
      clearInterval(dotInterval);
      clearTimeout(timer);
    };
  }, [navigate]);

  return (
    <div className={`loader-container ${fade ? "fade-out" : ""}`}>
      <div className="logo">💻</div>

      <h1>My Passion in Coding</h1>

      <div className="spinner"></div>

      <div className="loading-text">
        Loading<span className="dots">{dots}</span>
      </div>
    </div>
  );
}

export default SplashPage;
