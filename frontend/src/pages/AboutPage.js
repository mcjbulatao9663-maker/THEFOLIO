import React, { useState, useEffect } from "react";
import "../style.css";

function AboutPage() {
  const quiz = [
    {
      q: "Which BTS album introduced the hit 'Boy With Luv'?",
      a: ["Map of the Soul: Persona", "BE", "Love Yourself: Answer", "Wings"],
      correct: 0
    },
    {
      q: "What is official BTS fandom called?",
      a: ["Blink", "Army", "Stay", "Carat"],
      correct: 1
    },
    {
      q: "Which merch item is iconic for BTS concerts?",
      a: ["Army Bomb light stick", "Photo cards", "Posters", "All of the above"],
      correct: 3
    },
    {
      q: "Which member is known as 'Golden Maknae'?",
      a: ["Jungkook", "Jimin", "V", "RM"],
      correct: 0
    },
    {
      q: "Where did BTS debut in 2013?",
      a: ["Seoul, South Korea", "Tokyo, Japan", "Los Angeles, USA", "Busan, South Korea"],
      correct: 0
    }
  ];

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const current = quiz[index];

  const nextQuestion = () => {
    if (selected === null) {
      alert("Please select an answer!");
      return;
    }
    if (selected === current.correct) setScore(score + 1);

    const next = index + 1;
    if (next < quiz.length) {
      setIndex(next);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  const restartQuiz = () => {
    setIndex(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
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
      </header>

      <main>
        <section className="about-section">
          <h2 style={{ textAlign: "center" }}>Why I Love BTS Merch</h2>
          <p>
            BTS merch is more than collectibles—it’s a way to connect with the fandom, celebrate milestones, and carry a piece of the group’s journey. From light sticks to photo cards, every item holds meaning.
          </p>
        </section>

        <section className="about-section">
          <h2 style={{ textAlign: "center" }}>My BTS Merch Journey</h2>
          <p>
            I started with posters and photo cards, then collected albums and the iconic Army Bomb. Over time, merch became my passion and a way to share BTS love with fellow ARMYs worldwide.
          </p>
          <ol>
            <li>Bought my first BTS album</li>
            <li>Collected limited edition photo cards</li>
            <li>Attended concerts with the Army Bomb</li>
            <li>Joined merch drops online</li>
            <li>Dreamed of building this BTS merch blog</li>
          </ol>
        </section>

        <blockquote style={{ textAlign: "center" }}>
          “Purple is the last color of the rainbow. Purple means I will trust and love you for a long time.” – V (Kim Taehyung)
        </blockquote>
      </main>

      <div className="box">
        {!finished ? (
          <>
            <h2>{current.q}</h2>
            {current.a.map((option, i) => (
              <div className="choice" key={i}>
                <input
                  type="radio"
                  name="answer"
                  checked={selected === i}
                  onChange={() => setSelected(i)}
                />
                <label>{option}</label>
              </div>
            ))}
            <button onClick={nextQuestion}>Next</button>
          </>
        ) : (
          <div id="score">
            Quiz Finished 🎉
            <br /><br />
            Your Score: {score} / {quiz.length}
            <br /><br />
            <button onClick={restartQuiz}>Restart Quiz</button>
          </div>
        )}
      </div>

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

export default AboutPage;
