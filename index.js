const display = document.getElementById("display");

// Calculation History
let history = [];
let historyIndex = -1;

// Show input on display
const appendToDisplay = (value) => {
  display.value += value;
};

// Delete last character
const deleteChar = () => {
  display.value = display.value.slice(0, -1);
};

// Safe evaluation function (avoids direct eval abuse)
const evaluateExpression = (expression) => {
  try {
    return Function("use strict"; return (${expression}))();
  } catch {
    return "Error";
  }
};

// Calculate and save to history
const calculate = () => {
  const expression = display.value;
  const result = evaluateExpression(expression);

  if (result === "Error" || result === undefined) {
    display.value = "Error";
    return;
  }

  display.value = result;

  // Add to history in a clean format
  history.push(${expression} = ${result});

  // Reset index to latest
  historyIndex = history.length;
};

// Show previous history item
const displayHistory = () => {
  if (history.length === 0) {
    display.value = "No History";
    return;
  }

  historyIndex--;

  if (historyIndex < 0) {
    historyIndex = history.length - 1;
  }

  display.value = history[historyIndex];
};

// Clear entire display
const clearDisplay = () => {
  display.value = "";
};