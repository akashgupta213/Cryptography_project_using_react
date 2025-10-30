import React, { useState } from "react";

export default function PlayfairScreen() {
  const [key, setKey] = useState("");
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [mode, setMode] = useState("encrypt");

  // --- Playfair Cipher Logic (Clean + Correct) ---
  const normalizeText = (str) => str.toLowerCase().replace(/\s+/g, "");

  const generateKeyTable = (key) => {
    key = normalizeText(key).replace(/j/g, "i");
    const matrix = [];
    const seen = new Set();

    for (let char of key) {
      if (char >= "a" && char <= "z" && !seen.has(char)) {
        matrix.push(char);
        seen.add(char);
      }
    }

    for (let char of "abcdefghiklmnopqrstuvwxyz") {
      if (!seen.has(char)) matrix.push(char);
    }

    const keyT = [];
    for (let i = 0; i < 5; i++) {
      keyT.push(matrix.slice(i * 5, i * 5 + 5));
    }
    return keyT;
  };

  const findPosition = (keyT, char) => {
    if (char === "j") char = "i";
    for (let i = 0; i < 5; i++) {
      for (let j = 0; j < 5; j++) {
        if (keyT[i][j] === char) return [i, j];
      }
    }
    return null;
  };

  const prepareText = (text) => {
    text = normalizeText(text).replace(/j/g, "i");
    let result = "";
    for (let i = 0; i < text.length; i++) {
      const a = text[i];
      const b = text[i + 1];
      if (!b) {
        result += a + "z";
      } else if (a === b) {
        result += a + "x";
        i--;
      } else {
        result += a + b;
        i++;
      }
    }
    return result;
  };

  const encryptPair = (a, b, keyT) => {
    const [r1, c1] = findPosition(keyT, a);
    const [r2, c2] = findPosition(keyT, b);

    if (r1 === r2) {
      return keyT[r1][(c1 + 1) % 5] + keyT[r2][(c2 + 1) % 5];
    } else if (c1 === c2) {
      return keyT[(r1 + 1) % 5][c1] + keyT[(r2 + 1) % 5][c2];
    } else {
      return keyT[r1][c2] + keyT[r2][c1];
    }
  };

  const decryptPair = (a, b, keyT) => {
    const [r1, c1] = findPosition(keyT, a);
    const [r2, c2] = findPosition(keyT, b);

    if (r1 === r2) {
      return keyT[r1][(c1 + 4) % 5] + keyT[r2][(c2 + 4) % 5];
    } else if (c1 === c2) {
      return keyT[(r1 + 4) % 5][c1] + keyT[(r2 + 4) % 5][c2];
    } else {
      return keyT[r1][c2] + keyT[r2][c1];
    }
  };

  const playfairCipher = (text, key, encrypt = true) => {
    const keyT = generateKeyTable(key);
    const prepared = prepareText(text);
    let output = "";

    for (let i = 0; i < prepared.length; i += 2) {
      const a = prepared[i];
      const b = prepared[i + 1];
      output += encrypt
        ? encryptPair(a, b, keyT)
        : decryptPair(a, b, keyT);
    }

    return output.toUpperCase();
  };

  // --- Event Handlers ---
  const handleSubmit = () => {
    if (!key || !text) {
      setResult("⚠️ Please enter both key and text.");
      return;
    }
    const output = playfairCipher(text, key, mode === "encrypt");
    setResult(output);
  };

  // --- UI ---
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🔠 Playfair Cipher</h1>
      <p style={styles.subtitle}>
        Encrypt or decrypt messages using the Playfair Cipher algorithm.
      </p>

      <div style={styles.form}>
        <input
          type="text"
          placeholder="Enter Key"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          style={styles.input}
        />
        <textarea
          placeholder="Enter Text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={styles.textarea}
        />

        <div style={styles.modeContainer}>
          <button
            style={{
              ...styles.modeButton,
              backgroundColor: mode === "encrypt" ? "#00bfa5" : "#555",
            }}
            onClick={() => setMode("encrypt")}
          >
            Encrypt
          </button>
          <button
            style={{
              ...styles.modeButton,
              backgroundColor: mode === "decrypt" ? "#2196F3" : "#555",
            }}
            onClick={() => setMode("decrypt")}
          >
            Decrypt
          </button>
        </div>

        <button onClick={handleSubmit} style={styles.actionButton}>
          {mode === "encrypt" ? "Encrypt Text" : "Decrypt Text"}
        </button>
      </div>

      {result && (
        <div style={styles.outputBox}>
          <h3>Result:</h3>
          <p style={styles.output}>{result}</p>
        </div>
      )}
    </div>
  );
}

// --- CSS Styles ---
const styles = {
  container: {
    height: "100vh",
    background: "linear-gradient(135deg, #1e3c72, #2a5298)",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Poppins, sans-serif",
    textAlign: "center",
    overflow: "hidden",
    padding: "20px",
  },
  title: {
    fontSize: "2.3rem",
    marginBottom: "0.5rem",
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: "1.1rem",
    marginBottom: "2rem",
    maxWidth: "600px",
    lineHeight: "1.5",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    width: "320px",
    maxWidth: "90%",
  },
  input: {
    padding: "10px 14px",
    borderRadius: "8px",
    border: "none",
    outline: "none",
    fontSize: "1rem",
  },
  textarea: {
    padding: "10px 14px",
    borderRadius: "8px",
    border: "none",
    outline: "none",
    fontSize: "1rem",
    minHeight: "80px",
    resize: "none",
  },
  modeContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
  },
  modeButton: {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    color: "#fff",
    cursor: "pointer",
    transition: "0.3s",
  },
  actionButton: {
    padding: "12px 20px",
    borderRadius: "8px",
    backgroundColor: "#00bfa5",
    border: "none",
    color: "#fff",
    fontSize: "1rem",
    cursor: "pointer",
    transition: "0.3s",
  },
  outputBox: {
    marginTop: "2rem",
    background: "rgba(255,255,255,0.1)",
    padding: "15px 20px",
    borderRadius: "10px",
    width: "80%",
    maxWidth: "500px",
  },
  output: {
    fontSize: "1.2rem",
    wordBreak: "break-word",
  },
};
