let result = document.getElementById('result');

function appendValue(value) {
  if (result.value === "0") result.value = "";
  
  const lastChar = result.value.slice(-1);
  if (['+', '-', '*', '/'].includes(value) && ['+', '-', '*', '/'].includes(lastChar)) {
    return; // prevent multiple operators
  }

  result.value += value;
}

function clearResult() {
  result.value = "";
}

function calculateResult() {
  try {
    result.value = eval(result.value);
  } catch {
    result.value = "Error";
  }
}

