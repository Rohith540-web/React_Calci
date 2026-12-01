
import React, { useState } from "react";
import "./App.css";

function App() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");
  const [calculated, setCalculated] = useState(false);

  const isOperator = (value) => ["+", "-", "×", "÷"].includes(value);

  const handleClick = (value) => {
    if (value === "AC") {
      setExpression("");
      setResult("");
      setCalculated(false);
      return;
    }

    if (value === "DEL") {
      setExpression((old) => old.slice(0, -1));
      setResult("");
      setCalculated(false);
      return;
    }

    if (value === "=") {
      calculateResult();
      return;
    }

    if (isOperator(value)) {
      let current = expression;

      if (calculated) {
        current = result;
      }

      if (!current && value !== "-") return;

      if (isOperator(current.slice(-1))) {
        current = current.slice(0, -1);
      }

      setExpression(current + value);
      setResult("");
      setCalculated(false);
      return;
    }

    if (value === ".") {
      if (calculated) {
        setExpression("0.");
        setResult("");
        setCalculated(false);
        return;
      }

      const lastNumber = expression.split(/[+\-×÷]/).pop();

      if (lastNumber.includes(".")) return;

      if (!lastNumber) {
        setExpression(expression + "0.");
      } else {
        setExpression(expression + ".");
      }

      setResult("");
      return;
    }

    if (calculated) {
      setExpression(value);
      setResult("");
      setCalculated(false);
    } else {
      setExpression(expression + value);
      setResult("");
    }
  };

  const calculateResult = () => {
    try {
      const tokens = expression.match(/\d+\.?\d*|[+\-×÷]/g);

      if (!tokens || tokens.join("") !== expression) return;
      if (tokens.length % 2 === 0) return;
      if (isOperator(tokens[tokens.length - 1])) return;

      let numbers = [];
      let operators = [];

      for (let i = 0; i < tokens.length; i++) {
        if (i % 2 === 0) {
          numbers.push(Number(tokens[i]));
        } else {
          operators.push(tokens[i]);
        }
      }

      // Calculate multiplication and division first
      for (let i = 0; i < operators.length; ) {
        if (operators[i] === "×" || operators[i] === "÷") {
          let value;

          if (operators[i] === "×") {
            value = numbers[i] * numbers[i + 1];
          } else {
            if (numbers[i + 1] === 0) {
              setResult("Cannot divide by zero");
              return;
            }
            value = numbers[i] / numbers[i + 1];
          }

          numbers.splice(i, 2, value);
          operators.splice(i, 1);
        } else {
          i++;
        }
      }

      // Calculate addition and subtraction
      let answer = numbers[0];

      for (let i = 0; i < operators.length; i++) {
        if (operators[i] === "+") {
          answer += numbers[i + 1];
        } else {
          answer -= numbers[i + 1];
        }
      }

      if (!Number.isFinite(answer)) {
        setResult("Error");
      } else {
        setResult(String(Number(answer.toFixed(8))));
      }

      setCalculated(true);

    } catch {
      setResult("Error");
    }
  };

  return (
    <div className="page">
      <div className="calculator">

        <h1>Simple Calculator</h1>
        <p className="subtitle">React Calculator Application</p>

        <div className="display">
          <div className="expression">
            {expression || "0"}
          </div>

          <div className="result">
            {result ? `= ${result}` : ""}
          </div>
        </div>

        <div className="buttons">

          <button className="special" onClick={() => handleClick("AC")}>
            AC
          </button>

          <button className="special" onClick={() => handleClick("DEL")}>
            DEL
          </button>

          <button className="operator" onClick={() => handleClick("÷")}>
            ÷
          </button>

          <button className="operator" onClick={() => handleClick("×")}>
            ×
          </button>

          <button onClick={() => handleClick("7")}>7</button>
          <button onClick={() => handleClick("8")}>8</button>
          <button onClick={() => handleClick("9")}>9</button>

          <button className="operator" onClick={() => handleClick("-")}>
            −
          </button>

          <button onClick={() => handleClick("4")}>4</button>
          <button onClick={() => handleClick("5")}>5</button>
          <button onClick={() => handleClick("6")}>6</button>

          <button className="operator" onClick={() => handleClick("+")}>
            +
          </button>

          <button onClick={() => handleClick("1")}>1</button>
          <button onClick={() => handleClick("2")}>2</button>
          <button onClick={() => handleClick("3")}>3</button>

          <button className="equal" onClick={() => handleClick("=")}>
            =
          </button>

          <button className="zero" onClick={() => handleClick("0")}>
            0
          </button>

          <button onClick={() => handleClick(".")}>.</button>

        </div>

        <footer>
          Developed by <strong>Rohith V</strong>
          <br />
          Register Number: YOUR REGISTER NUMBER
        </footer>

      </div>
    </div>
  );
}

export default App;
