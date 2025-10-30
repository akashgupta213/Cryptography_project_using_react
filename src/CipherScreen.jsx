import React, { useState } from "react";

const A_CODE = "A".charCodeAt(0);
const charToNum = (c) => c.toUpperCase().charCodeAt(0) - A_CODE;
const numToChar = (n) => String.fromCharCode(((n % 26) + 26) % 26 + A_CODE);

const modInverse = (a, m) => {
  a = ((a % m) + m) % m;
  for (let x = 1; x < m; x++) if ((a * x) % m === 1) return x;
  throw new Error("Key matrix not invertible — choose a valid key!");
};

const determinant = (matrix) => {
  if (matrix.length === 2)
    return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
  if (matrix.length === 3) {
    const m = matrix;
    return (
      m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
      m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
      m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0])
    );
  }
  throw new Error("Only 2x2 and 3x3 matrices supported");
};

const inverseMatrix = (matrix, mod) => {
  const n = matrix.length;
  const det = determinant(matrix);
  const detInv = modInverse(det, mod);

  let inv = [];

  if (n === 2) {
    inv = [
      [matrix[1][1], -matrix[0][1]],
      [-matrix[1][0], matrix[0][0]],
    ];
  } else if (n === 3) {
    inv = [];
    for (let i = 0; i < 3; i++) {
      inv[i] = [];
      for (let j = 0; j < 3; j++) {
        const sub = matrix
          .filter((_, r) => r !== i)
          .map((row) => row.filter((_, c) => c !== j));
        const subDet = determinant(sub);
        inv[i][j] = ((i + j) % 2 === 0 ? 1 : -1) * subDet;
      }
    }
    inv = inv[0].map((_, colIndex) => inv.map((row) => row[colIndex]));
  }

  return inv.map((row) =>
    row.map((x) => ((x * detInv) % mod + mod) % mod)
  );
};

const multiplyMatrixVector = (matrix, vector, mod) =>
  matrix.map((row) => row.reduce((sum, val, i) => sum + val * vector[i], 0) % mod);

export default function CipherScreen() {
  const [matrixSize, setMatrixSize] = useState(2);
  const [key, setKey] = useState("3 3 2 5");
  const [plainText, setPlainText] = useState("");
  const [cipherText, setCipherText] = useState("");
  const [mode, setMode] = useState("encrypt");
  const [error, setError] = useState("");

  const handleProcess = () => {
    try {
      setError("");
      const numbers = key.trim().split(/\s+/).map(Number);
      const total = matrixSize * matrixSize;
      if (numbers.length !== total)
        throw new Error(`Enter ${total} numbers for a ${matrixSize}x${matrixSize} matrix`);

      const keyMatrix = [];
      for (let i = 0; i < matrixSize; i++) {
        keyMatrix.push(numbers.slice(i * matrixSize, (i + 1) * matrixSize));
      }

      const text = mode === "encrypt" ? plainText : cipherText;
      const cleanText = text.replace(/[^A-Za-z]/g, "").toUpperCase();
      if (!cleanText) throw new Error("Please enter text.");

      let paddedText = cleanText;
      while (paddedText.length % matrixSize !== 0) paddedText += "X";

      let result = "";

      for (let i = 0; i < paddedText.length; i += matrixSize) {
        const block = paddedText
          .slice(i, i + matrixSize)
          .split("")
          .map(charToNum);

        let transformed;
        if (mode === "encrypt") {
          transformed = multiplyMatrixVector(keyMatrix, block, 26);
        } else {
          const invKey = inverseMatrix(keyMatrix, 26);
          transformed = multiplyMatrixVector(invKey, block, 26);
        }

        result += transformed.map(numToChar).join("");
      }

      if (mode === "encrypt") setCipherText(result);
      else setPlainText(result);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Hill Cipher Converter 🔢</h1>

      <div style={styles.section}>
        <label style={styles.label}>Matrix Size:</label>
        <select
          value={matrixSize}
          onChange={(e) => {
            const size = Number(e.target.value);
            setMatrixSize(size);
            setKey(size === 2 ? "3 3 2 5" : "6 24 1 13 16 10 20 17 15");
          }}
          style={styles.input}
        >
          <option value={2}>2 × 2</option>
          <option value={3}>3 × 3</option>
        </select>
      </div>

      <div style={styles.section}>
        <label style={styles.label}>Mode:</label>
        <select
          value={mode}
          onChange={(e) => setMode(e.target.value)}
          style={styles.input}
        >
          <option value="encrypt">Encrypt</option>
          <option value="decrypt">Decrypt</option>
        </select>
      </div>

      <div style={styles.section}>
        <label style={styles.label}>Key Matrix ({matrixSize}×{matrixSize}):</label>
        <input
          type="text"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          style={styles.input}
          placeholder={`Enter ${matrixSize * matrixSize} numbers`}
        />
      </div>

      <div style={styles.section}>
        <label style={styles.label}>
          {mode === "encrypt" ? "Plain Text:" : "Cipher Text:"}
        </label>
        <textarea
          rows="3"
          value={mode === "encrypt" ? plainText : cipherText}
          onChange={(e) =>
            mode === "encrypt"
              ? setPlainText(e.target.value)
              : setCipherText(e.target.value)
          }
          style={styles.textarea}
        />
      </div>

      <button style={styles.button} onClick={handleProcess}>
        {mode === "encrypt" ? "Encrypt" : "Decrypt"}
      </button>

      {error && <p style={styles.error}>⚠️ {error}</p>}

      <div style={styles.output}>
        {mode === "encrypt" && cipherText && (
          <p>
            <strong>Cipher Text:</strong> {cipherText}
          </p>
        )}
        {mode === "decrypt" && plainText && (
          <p>
            <strong>Decrypted Text:</strong> {plainText}
          </p>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    overflow: "hidden", // 🚫 Prevent scroll
    background: "linear-gradient(135deg, #1e3c72, #2a5298)",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    fontSize: "2rem",
    marginBottom: "1rem",
  },
  section: {
    marginBottom: "1rem",
    width: "80%",
    maxWidth: "500px",
  },
  label: {
    display: "block",
    marginBottom: "0.5rem",
    fontWeight: "bold",
  },
  input: {
    width: "100%",
    padding: "10px",
    fontSize: "1rem",
    borderRadius: "8px",
    border: "none",
  },
  textarea: {
    width: "100%",
    padding: "10px",
    fontSize: "1rem",
    borderRadius: "8px",
    border: "none",
    resize: "none",
  },
  button: {
    backgroundColor: "#00bfa5",
    color: "#fff",
    padding: "12px 30px",
    border: "none",
    borderRadius: "10px",
    fontSize: "1rem",
    cursor: "pointer",
    marginTop: "10px",
  },
  output: {
    marginTop: "20px",
    fontSize: "1.2rem",
  },
  error: {
    color: "#ff6b6b",
    marginTop: "10px",
  },
};
