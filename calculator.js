const urdun = document.getElementById("urdun");

let currentInput = "0";
let tokens = [];
let hariuGarsan = false;

const operatorMap = {
  nemeh: "+",
  hasah: "-",
  urjih: "*",
  huvaah: "/",
};

const updateDisplay = () => {
  const fullExpression = [...tokens, currentInput].join(" ");
  urdun.textContent = fullExpression || "0";
};

const getNumber = (num) => {
  if (hariuGarsan) {
    currentInput = num;
    tokens = [];
    hariuGarsan = false;
  } else if (currentInput === "0") {
    currentInput = num;
  } else {
    currentInput += num;
  }
  updateDisplay();
};

const getDecimal = () => {
  if (hariuGarsan) {
    currentInput = "0.";
    tokens = [];
    hariuGarsan = false;
  } else if (currentInput === "") {
    currentInput = "0.";
  } else if (!currentInput.includes(".")) {
    currentInput += ".";
  }
  updateDisplay();
};

const getAction = (uildel) => {
  const op = operatorMap[uildel];
  if (!op) return;

  if (hariuGarsan) {
    tokens = [currentInput, op];
    currentInput = "";
    hariuGarsan = false;
  } else if (currentInput === "" && tokens.length > 0) {
    tokens[tokens.length - 1] = op;
  } else {
    tokens.push(currentInput || "0", op);
    currentInput = "";
  }
  updateDisplay();
};

const backspace = () => {
  if (hariuGarsan) {
    reset();
    return;
  }
  if (currentInput.length > 0) {
    currentInput = currentInput.slice(0, -1);
  } else if (tokens.length > 0) {
    tokens.pop();
    currentInput = tokens.pop() || "0";
  }
  if (currentInput === "" && tokens.length === 0) {
    currentInput = "0";
  }
  updateDisplay();
};

const reset = () => {
  currentInput = "0";
  tokens = [];
  hariuGarsan = false;
  urdun.textContent = "0";
};

const calculate = () => {
  if (tokens.length === 0) return;

  const lastNumber = currentInput !== "" ? currentInput : tokens[tokens.length - 2];
  const expr = [...tokens, lastNumber];

  let pass1 = [];
  for (let i = 0; i < expr.length; i++) {
    const token = expr[i];
    if (token === "*" || token === "/") {
      const prev = parseFloat(pass1.pop());
      const next = parseFloat(expr[++i]);

      if (token === "/" && next === 0) {
        reset();
        urdun.textContent = "Aldaa";
        return;
      }

      const res = token === "*" ? prev * next : prev / next;
      pass1.push(res);
    } else {
      pass1.push(token);
    }
  }

  let hariu = parseFloat(pass1[0]);
  for (let i = 1; i < pass1.length; i += 2) {
    const op = pass1[i];
    const next = parseFloat(pass1[i + 1]);
    if (op === "+") hariu += next;
    if (op === "-") hariu -= next;
  }

  hariu = Math.round(hariu * 100) / 100;

  urdun.textContent = hariu;
  currentInput = String(hariu);
  tokens = [];
  hariuGarsan = true;
};
