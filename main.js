class Calculator {
  constructor(currentOperandtextElement, previousOperandtextElement) {
    this.currentOperandtextElement = currentOperandtextElement;
    this.previousOperandtextElement = previousOperandtextElement;
    this.clear();
  }

  clear() {
    this.currentOperand = "";
    this.previousOperand = "";
    this.operation = undefined;
  }

  delete() {
    this.currentOperand = this.currentOperand.toString().slice(0, -1);
  }

  chooseOperand(operation) {
    if (this.currentOperand === "") return;
    if (this.previousOperand !== "") {
      this.compute();
    }
    this.operation = operation;
    this.previousOperand = this.currentOperand + this.operation;
    this.currentOperand = "";
  }

  compute() {
    let computation = null;
    const prev = parseFloat(this.previousOperand);
    const current = parseFloat(this.currentOperand);
    if (isNaN(prev) || isNaN(current)) return;
    switch (this.operation) {
      case "+":
        computation = prev + current;
        break;
      case "-":
        computation = prev - current;
        break;
      case "/":
        computation = prev / current;
        break;
      case "*":
        computation = prev * current;
        break;
      default:
        return;
    }
    this.currentOperand = computation;
    this.previousOperand = "";
    this.operation = undefined;
  }

  appendNumber(value) {
    if (this.currentOperand.toString().includes(".") && value === ".") return;
    this.currentOperand = this.currentOperand.toString() + value.toString();
  }

  sqrt() {
    let val = parseFloat(this.currentOperand);
    if (val < 0) {
      this.currentOperand = "ERROR";
      return;
    }
    this.currentOperand = Math.sqrt(val);
  }

  square() {
    let val = parseFloat(this.currentOperand);
    this.currentOperand = val * val;
  }

  cube() {
    let val = parseFloat(this.currentOperand);
    this.currentOperand = val * val * val;
  }

  pow10() {
    let val = parseFloat(this.currentOperand);
    this.currentOperand = Math.pow(10, val);
  }

  factorial() {
    let n = parseInt(this.currentOperand);
    if (isNaN(n) || n < 0) {
      this.currentOperand = "ERROR";
      return;
    }
    if (n > 170) {
      this.currentOperand = "INF";
      return;
    }
    let fact = 1;
    for (let i = 2; i <= n; i++) fact *= i;
    this.currentOperand = fact;
  }

  addPi() {
    this.currentOperand = Math.PI;
  }

  sin() {
    let val = parseFloat(this.currentOperand);
    this.currentOperand = Math.sin(val);
  }

  cos() {
    let val = parseFloat(this.currentOperand);
    this.currentOperand = Math.cos(val);
  }

  tan() {
    let val = parseFloat(this.currentOperand);
    this.currentOperand = Math.tan(val);
  }

  ln() {
    let val = parseFloat(this.currentOperand);
    if (val <= 0) {
      this.currentOperand = "ERROR";
      return;
    }
    this.currentOperand = Math.log(val);
  }

  log() {
    let val = parseFloat(this.currentOperand);
    if (val <= 0) {
      this.currentOperand = "ERROR";
      return;
    }
    this.currentOperand = Math.log10(val);
  }

  reciprocal() {
    let val = parseFloat(this.currentOperand);
    if (val === 0) {
      this.currentOperand = "ERROR";
      return;
    }
    this.currentOperand = 1 / val;
  }

  updateDisplay() {
    this.currentOperandtextElement.textContent =
      this.currentOperand === "" ? "0" : this.currentOperand;
    this.previousOperandtextElement.textContent = this.previousOperand;
  }
}

const buttons = document.querySelectorAll(".btn");
const advButtons = document.querySelectorAll(".adv-btn");
const currentOperandtextElement = document.querySelector(".current-operand");
const previousOperandtextElement = document.querySelector(".previous-operand");

const calculator = new Calculator(
  currentOperandtextElement,
  previousOperandtextElement,
);

buttons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const value = e.currentTarget.dataset.btn;
    clickHandler(value);
  });
});

advButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const func = e.currentTarget.dataset.func;
    handleAdvanced(func);
  });
});

function clickHandler(value) {
  switch (value) {
    case "+":
    case "-":
    case "/":
    case "*":
      calculator.chooseOperand(value);
      break;
    case "c":
      calculator.clear();
      break;
    case "de":
      calculator.delete();
      break;
    case "=":
      calculator.compute();
      break;
    default:
      calculator.appendNumber(value);
      break;
  }
  calculator.updateDisplay();
}

function handleAdvanced(func) {
  switch (func) {
    case "sqrt":
      calculator.sqrt();
      break;
    case "square":
      calculator.square();
      break;
    case "cube":
      calculator.cube();
      break;
    case "pow10":
      calculator.pow10();
      break;
    case "fact":
      calculator.factorial();
      break;
    case "pi":
      calculator.addPi();
      break;
    case "sin":
      calculator.sin();
      break;
    case "cos":
      calculator.cos();
      break;
    case "tan":
      calculator.tan();
      break;
    case "ln":
      calculator.ln();
      break;
    case "log":
      calculator.log();
      break;
    case "reciprocal":
      calculator.reciprocal();
      break;
    default:
      return;
  }
  calculator.updateDisplay();
}

document.addEventListener("keydown", (e) => {
  const key = e.key;
  if ((key >= "0" && key <= "9") || key === ".") {
    e.preventDefault();
    clickHandler(key);
  } else if (key === "+" || key === "-" || key === "*" || key === "/") {
    e.preventDefault();
    clickHandler(key);
  } else if (key === "Enter" || key === "=") {
    e.preventDefault();
    clickHandler("=");
  } else if (key === "Backspace") {
    e.preventDefault();
    clickHandler("de");
  } else if (key === "Escape" || key === "c" || key === "C") {
    e.preventDefault();
    clickHandler("c");
  }
});

const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    const isLight = document.body.classList.contains("light");
    localStorage.setItem("calcTheme", isLight ? "light" : "dark");
    themeToggle.innerHTML = isLight
      ? '<i class="fas fa-sun"></i>'
      : '<i class="fas fa-moon"></i>';
  });
  const savedTheme = localStorage.getItem("calcTheme");
  if (savedTheme === "light") {
    document.body.classList.add("light");
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  }
}

const advancedToggle = document.getElementById("advancedToggle");
const advancedSection = document.getElementById("advancedSection");

if (advancedToggle && advancedSection) {
  advancedToggle.addEventListener("click", () => {
    advancedSection.classList.toggle("show");
  });
}
