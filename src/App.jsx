import "./App.css";

function App() {
  return (
    <div className="center-container">
      <button
        className="primary-button"
        onClick={() => {
          console.log("Click! (later: generate combinations)");
        }}
      >
        Generate combinations
      </button>
    </div>
  );
}

export default App;

