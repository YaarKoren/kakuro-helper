import { useState } from "react";
import "./App.css";

function App() {
  const [target, setTarget] = useState("");
  const [count, setCount] = useState("");
  const [forbidden, setForbidden] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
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

  // parse forbidden text into array of digits
  const forbiddenArr = forbidden
    .split(/[,\s]+/)
    .filter(Boolean)
    .map((s) => Number(s))
    .filter((n) => Number.isInteger(n) && n >= 1 && n <= 9);

  try {
    const res = await fetch("http://localhost:4000/api/combos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        target: t,
        count: k,
        forbidden: forbiddenArr,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data?.error?.message || "Server error");
      return;
    }

    setResults(data.combos || []);
    if ((data.combos || []).length === 0) {
      setError("No combinations found for this configuration.");
    }
  } catch (err) {
    console.error(err);
    setError("Could not reach server. Is it running?");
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
                    {combo.join(" + ")} = {combo.reduce((acc, n) => acc + n, 0)} {/* compute sum of digits for display */}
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
