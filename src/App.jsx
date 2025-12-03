import { useState } from "react";
import "./App.css";

function generateCombos(digits, k, target) {
  const res = [];

  function dfs(start, leftK, leftSum, curr) {
    if (leftK === 0) {
      if (leftSum === 0) {
        res.push([...curr]);
      }
      return;
    }
    if (start >= digits.length) return;

    for (let i = start; i < digits.length; i++) {
      const d = digits[i];
      if (d > leftSum) continue; // small pruning
      curr.push(d);
      dfs(i + 1, leftK - 1, leftSum - d, curr);
      curr.pop();
    }
  }

  dfs(0, k, target, []);
  return res;
}

function App() {
  const [target, setTarget] = useState("");
  const [count, setCount] = useState("");
  const [forbidden, setForbidden] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  const handleGenerate = () => {
    setError("");
    setResults([]);

    const t = Number(target);
    const k = Number(count);

    if (!Number.isInteger(t) || t <= 0) {
      setError("Please enter a positive target sum.");
      return;
    }
    if (!Number.isInteger(k) || k <= 0 || k > 9) {
      setError("Number of cells must be between 1 and 9.");
      return;
    }

    // base digits 1..9
    let digits = [];
    for (let d = 1; d <= 9; d++) digits.push(d);

    // parse forbidden: "1, 4 7" → [1,4,7]
    const forbiddenSet = new Set(
      forbidden
        .split(/[,\s]+/)
        .filter(Boolean)
        .map((s) => Number(s))
        .filter((n) => Number.isInteger(n) && n >= 1 && n <= 9)
    );

    digits = digits.filter((d) => !forbiddenSet.has(d));

    if (digits.length < k) {
      setError("Not enough allowed digits to fill all cells.");
      return;
    }

    const combos = generateCombos(digits, k, t);
    setResults(combos);
    if (combos.length === 0) {
      setError("No combinations found for this configuration.");
    }
  };

  const handleClear = () => {
    setTarget("");
    setCount("");
    setForbidden("");
    setResults([]);
    setError("");
  };

  return (
    <div className="app-root">
      <div className="panel">
        <div className="inputs-row">
          <div className="field">
            <label>Target sum</label>
            <input
              type="number"
              min="1"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              placeholder="e.g. 17"
            />
          </div>
          <div className="field">
            <label>Number of cells</label>
            <input
              type="number"
              min="1"
              max="9"
              value={count}
              onChange={(e) => setCount(e.target.value)}
              placeholder="e.g. 4"
            />
          </div>
          <div className="field">
            <label>Forbidden digits (optional)</label>
            <input
              type="text"
              value={forbidden}
              onChange={(e) => setForbidden(e.target.value)}
              placeholder="e.g. 1, 5, 9"
            />
          </div>
        </div>

    

        <div className="main-button-row">
          <button className="primary-button" onClick={handleGenerate}>
            Generate combinations
          </button>
        </div>

        {error && <div className="error">{error}</div>}

        <div className="results-container">
          {results.length === 0 && !error && (
            <p className="results-placeholder">
              Combinations will appear here ✨
            </p>
          )}

          {results.length > 0 && (
            <div className="results-grid">
              {results.map((combo, idx) => (
                <div key={idx} className="combo-card">
                  <span className="combo-digits">
                    {combo.join(" + ")} = {target}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="footer">
        <button className="icon-button" onClick={handleClear} title="Clear">
          {/* simple unicode refresh icon for now */}
          ↻
        </button>

        <a
          className="github-button"
          href="https://github.com/yaarkoren"
          target="_blank"
          rel="noreferrer"
        >
          my GitHub
        </a>
      </div>
    </div>
  );
}

export default App;
