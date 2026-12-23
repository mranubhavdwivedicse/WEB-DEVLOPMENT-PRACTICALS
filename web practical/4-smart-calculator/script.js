// ============================================================================
// SMART CALCULATOR - SCRIPT (script.js)
// Pure Vanilla JavaScript with DOM Manipulation & Input Validation
// ============================================================================

// Select DOM elements once when the script loads
const firstNumberInput = document.getElementById("first-number");
const secondNumberInput = document.getElementById("second-number");
const displayBox = document.getElementById("display-box");
const operationDisplay = document.getElementById("operation-display");
const resultDisplay = document.getElementById("result-display");

const addButton = document.getElementById("btn-add");
const subtractButton = document.getElementById("btn-subtract");
const multiplyButton = document.getElementById("btn-multiply");
const divideButton = document.getElementById("btn-divide");
const clearButton = document.getElementById("btn-clear");

// ----------------------------------------------------------------------------
// HELPER: Read and validate both input fields
// Returns an object { num1, num2 } when valid, or null after showing an error
// ----------------------------------------------------------------------------
function getInputNumbers() {
  const rawFirst = firstNumberInput.value.trim();
  const rawSecond = secondNumberInput.value.trim();

  // Check if either input field is empty
  if (rawFirst === "" || rawSecond === "") {
    showError("Please enter both numbers before calculating.");
    return null;
  }

  // Convert input strings into JavaScript numbers
  const num1 = Number(rawFirst);
  const num2 = Number(rawSecond);

  // Check for invalid or non-finite numeric values
  if (!Number.isFinite(num1) || !Number.isFinite(num2)) {
    showError("Please enter valid numeric values.");
    return null;
  }

  return { num1, num2 };
}

// ----------------------------------------------------------------------------
// HELPER: Format numbers cleanly without unnecessary trailing decimal zeros
// Also fixes floating-point rounding artifacts like 0.1 + 0.2 = 0.30000000000000004
// ----------------------------------------------------------------------------
function formatNumber(value) {
  if (!Number.isFinite(value)) {
    return null;
  }

  // Round up to 10 decimal places and drop unnecessary trailing zeros
  const cleaned = parseFloat(value.toFixed(10));

  // Avoid displaying "-0"
  return Object.is(cleaned, -0) ? "0" : String(cleaned);
}

// ----------------------------------------------------------------------------
// HELPER: Display a valid calculation result on the webpage
// ----------------------------------------------------------------------------
function showResult(num1, operator, num2, result) {
  const formattedResult = formatNumber(result);

  if (formattedResult === null) {
    showError("The result is too large to display.");
    return;
  }

  displayBox.classList.remove("is-error");
  operationDisplay.textContent = `${formatNumber(num1)} ${operator} ${formatNumber(num2)} =`;
  resultDisplay.textContent = formattedResult;
}

// ----------------------------------------------------------------------------
// HELPER: Display an error message inside the display box
// ----------------------------------------------------------------------------
function showError(message) {
  displayBox.classList.add("is-error");
  operationDisplay.textContent = "Error";
  resultDisplay.textContent = message;
}

// ----------------------------------------------------------------------------
// OPERATION 1: Addition (+)
// ----------------------------------------------------------------------------
function add() {
  const values = getInputNumbers();
  if (!values) return;

  const result = values.num1 + values.num2;
  showResult(values.num1, "+", values.num2, result);
}

// ----------------------------------------------------------------------------
// OPERATION 2: Subtraction (-)
// ----------------------------------------------------------------------------
function subtract() {
  const values = getInputNumbers();
  if (!values) return;

  const result = values.num1 - values.num2;
  showResult(values.num1, "\u2212", values.num2, result);
}

// ----------------------------------------------------------------------------
// OPERATION 3: Multiplication (×)
// ----------------------------------------------------------------------------
function multiply() {
  const values = getInputNumbers();
  if (!values) return;

  const result = values.num1 * values.num2;
  showResult(values.num1, "\u00d7", values.num2, result);
}

// ----------------------------------------------------------------------------
// OPERATION 4: Division (÷) with division-by-zero protection
// ----------------------------------------------------------------------------
function divide() {
  const values = getInputNumbers();
  if (!values) return;

  if (values.num2 === 0) {
    showError("Cannot divide by zero. Please enter a non-zero second number.");
    return;
  }

  const result = values.num1 / values.num2;
  showResult(values.num1, "\u00f7", values.num2, result);
}

// ----------------------------------------------------------------------------
// CLEAR: Reset inputs and restore the display to its initial state
// ----------------------------------------------------------------------------
function clearCalculator() {
  firstNumberInput.value = "";
  secondNumberInput.value = "";
  displayBox.classList.remove("is-error");
  operationDisplay.textContent = "Ready to calculate";
  resultDisplay.textContent = "0";
  firstNumberInput.focus();
}

// ----------------------------------------------------------------------------
// EVENT LISTENERS: Connect button clicks and input changes to functions
// ----------------------------------------------------------------------------
addButton.addEventListener("click", add);
subtractButton.addEventListener("click", subtract);
multiplyButton.addEventListener("click", multiply);
divideButton.addEventListener("click", divide);
clearButton.addEventListener("click", clearCalculator);

// Clear previous error styling as soon as the user starts editing either field
function resetErrorOnTyping() {
  if (displayBox.classList.contains("is-error")) {
    displayBox.classList.remove("is-error");
    operationDisplay.textContent = "Ready to calculate";
    resultDisplay.textContent = "0";
  }
}

firstNumberInput.addEventListener("input", resetErrorOnTyping);
secondNumberInput.addEventListener("input", resetErrorOnTyping);
