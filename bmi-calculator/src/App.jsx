import { useState } from "react";
import "./App.css";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");

  const calculateBMI = () => {
    const h = Number(height);
    const w = Number(weight);

    if (!height || !weight || h <= 0 || w <= 0) {
      setError("Please enter valid height and weight.");
      setBmi(null);
      setCategory("");
      return;
    }

    if (h < 50 || h > 250 || w < 2 || w > 500) {
      setError("Please enter realistic height and weight values.");
      setBmi(null);
      setCategory("");
      return;
    }

    const heightInMeters = h / 100;
    const result = w / (heightInMeters * heightInMeters);

    setBmi(result.toFixed(2));
    setError("");

    if (result < 18.5) {
      setCategory("Underweight");
    } else if (result < 25) {
      setCategory("Normal Weight");
    } else if (result < 30) {
      setCategory("Overweight");
    } else {
      setCategory("Obese");
    }
  };

  const resetCalculator = () => {
    setHeight("");
    setWeight("");
    setBmi(null);
    setCategory("");
    setError("");
  };

  return (
    <div className="app">
      <nav className="navbar">
        <h2>Health<span>Plus</span></h2>
        <p>Your Wellness Companion</p>
      </nav>

      <main className="container">
        <section className="hero">
          <p className="tagline">YOUR HEALTH MATTERS</p>
          <h1>Body Mass Index <span>Calculator</span></h1>
          <p>
            Understand your body better. Calculate your BMI
            and take the first step towards a healthier lifestyle.
          </p>
        </section>

        <section className="calculator">
          <div className="input-section">
            <h2>Calculate Your BMI</h2>
            <p>Enter your details below.</p>

            <label>Height (cm)</label>
            <input
              type="number"
              placeholder="Example: 170"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />

            <label>Weight (kg)</label>
            <input
              type="number"
              placeholder="Example: 65"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />

            {error && <p className="error">{error}</p>}

            <button onClick={calculateBMI}>
              Calculate BMI
            </button>

            <button className="reset" onClick={resetCalculator}>
              Reset
            </button>
          </div>

          <div className="result-section">
            <div className="result-icon">♥</div>
            <h2>Your BMI Result</h2>

            {bmi !== null ? (
              <>
                <h1 className="bmi-value">{bmi}</h1>
                <p className="category">{category}</p>
                <p className="result-message">
                  Your BMI calculation is complete.
                  Maintain healthy habits and stay active!
                </p>
              </>
            ) : (
              <>
                <h1 className="placeholder">--</h1>
                <p className="category">Awaiting Results</p>
                <p className="result-message">
                  Your BMI result will appear here after calculation.
                </p>
              </>
            )}
          </div>
        </section>

        <section className="categories">
          <h2>Understanding BMI Categories</h2>

          <div className="category-grid">
            <div className="category-card">
              <h3>Underweight</h3>
              <p>Below 18.5</p>
            </div>

            <div className="category-card">
              <h3>Normal</h3>
              <p>18.5 – 24.9</p>
            </div>

            <div className="category-card">
              <h3>Overweight</h3>
              <p>25 – 29.9</p>
            </div>

            <div className="category-card">
              <h3>Obese</h3>
              <p>30 and above</p>
            </div>
          </div>
        </section>

        <p className="disclaimer">
          BMI is a screening measure, not a medical diagnosis.
        </p>
      </main>

      <footer>
        <p>© 2026 HealthPlus | Designed by SARANYA AV</p>
        <p>Register Number: 212224040297</p>
      </footer>
    </div>
  );
}

export default App;