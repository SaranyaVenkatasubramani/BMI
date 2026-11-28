# Ex06 BMI Calculator
## Date: 27-11-2026

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM
App.css
```
.app {
  min-height: 100vh;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 22px 9%;
  background: white;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
}

.navbar h2 {
  color: #123d3b;
}

.navbar h2 span,
.hero h1 span {
  color: #16a085;
}

.navbar p {
  color: #777;
}

.container {
  width: 82%;
  max-width: 1100px;
  margin: auto;
}

.hero {
  text-align: center;
  padding: 55px 10px 35px;
}

.tagline {
  color: #16a085;
  font-weight: bold;
  letter-spacing: 2px;
}

.hero h1 {
  font-size: 38px;
  color: #163b39;
}

.hero > p:last-child {
  color: #777;
  line-height: 1.7;
}

.calculator {
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: white;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 10px 35px rgba(0, 0, 0, 0.08);
}

.input-section,
.result-section {
  padding: 40px;
}

.input-section h2,
.result-section h2 {
  color: #163b39;
}

.input-section > p {
  color: #888;
  margin-bottom: 25px;
}

label {
  display: block;
  margin: 18px 0 8px;
  font-weight: 600;
  color: #34504e;
}

input {
  width: 100%;
  padding: 14px;
  border: 1px solid #dce5e2;
  border-radius: 8px;
  outline: none;
  font-size: 16px;
}

input:focus {
  border-color: #16a085;
  box-shadow: 0 0 0 3px rgba(22, 160, 133, 0.12);
}

button {
  width: 100%;
  padding: 14px;
  margin-top: 20px;
  border: none;
  border-radius: 8px;
  background: #16a085;
  color: white;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  background: #117864;
}

button.reset {
  margin-top: 10px;
  background: #eaf4f1;
  color: #167a68;
}

button.reset:hover {
  background: #d5eae3;
}

.result-section {
  background: #eaf7f3;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.result-icon {
  font-size: 35px;
  color: #16a085;
}

.bmi-value,
.placeholder {
  font-size: 65px;
  color: #168b72;
  margin: 20px 0 5px;
}

.category {
  font-size: 21px;
  font-weight: bold;
  color: #168b72;
}

.result-message {
  color: #6b8580;
  line-height: 1.7;
}

.error {
  color: #d93025;
  font-size: 14px;
}

.categories {
  padding: 45px 0 20px;
  text-align: center;
}

.categories h2 {
  color: #163b39;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
  margin-top: 25px;
}

.category-card {
  background: white;
  padding: 20px 10px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.04);
}

.category-card h3 {
  color: #168b72;
}

.category-card p {
  color: #777;
}

.disclaimer {
  text-align: center;
  color: #888;
  font-size: 13px;
  margin: 30px 0;
}

footer {
  background: #123d3b;
  color: white;
  text-align: center;
  padding: 20px;
  line-height: 1.8;
}

footer p {
  margin: 5px;
}

@media (max-width: 768px) {
  .container {
    width: 92%;
  }

  .calculator {
    grid-template-columns: 1fr;
  }

  .category-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .hero h1 {
    font-size: 28px;
  }

  .input-section,
  .result-section {
    padding: 25px;
  }

  .navbar {
    padding: 18px 5%;
  }

  .navbar p {
    font-size: 12px;
  }
}

@media (max-width: 400px) {
  .navbar p {
    display: none;
  }
}
```
App.jsx
```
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
```

## OUTPUT

![alt text](image.png)

![alt text](image-1.png)

## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.
