import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const handleHillNavigate = () => navigate("/cipher");
  const handlePlayfairNavigate = () => navigate("/playfair");

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to Cipher App 🔐</h1>
      <p style={styles.subtitle}>
        Convert your plain text into cipher text using different encryption techniques.
      </p>

      <div style={styles.buttonContainer}>
        <button
          style={styles.button}
          onClick={handleHillNavigate}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#00d1b2")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#00bfa5")}
        >
          🔢 Hill Cipher
        </button>

        <button
          style={{ ...styles.button, backgroundColor: "#2196F3" }}
          onClick={handlePlayfairNavigate}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#42a5f5")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#2196F3")}
        >
          🔠 Playfair Cipher
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #2b5876, #4e4376)",
    color: "#fff",
    textAlign: "center",
    overflow: "hidden", // 🚫 hides scroll bar
  },
  title: {
    fontSize: "2.5rem",
    fontWeight: "bold",
    marginBottom: "1rem",
  },
  subtitle: {
    fontSize: "1.2rem",
    marginBottom: "2.5rem",
    maxWidth: "600px",
    lineHeight: "1.5",
  },
  buttonContainer: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "20px",
  },
  button: {
    padding: "14px 28px",
    fontSize: "1.1rem",
    borderRadius: "12px",
    border: "none",
    backgroundColor: "#00bfa5",
    color: "#fff",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
};
