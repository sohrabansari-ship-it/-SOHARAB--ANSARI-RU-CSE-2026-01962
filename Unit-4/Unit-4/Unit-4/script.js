const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultDisplay = document.getElementById("result");

function getNumbers() {
    const a = parseFloat(num1Input.value);
    const b = parseFloat(num2Input.value);
    if (isNaN(a) || isNaN(b)) {
        resultDisplay.textContent = "Result: Please enter valid numbers.";
        return null;
    }
    return { a, b };
}

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return "Error: Cannot divide by zero!";
    }
    return a / b;
}

document.getElementById("addBtn").addEventListener("click", () => {
    const nums = getNumbers();
    if (nums) resultDisplay.textContent = "Result: " + add(nums.a, nums.b);
});

document.getElementById("subBtn").addEventListener("click", () => {
    const nums = getNumbers();
    if (nums) resultDisplay.textContent = "Result: " + subtract(nums.a, nums.b);
});

document.getElementById("mulBtn").addEventListener("click", () => {
    const nums = getNumbers();
    if (nums) resultDisplay.textContent = "Result: " + multiply(nums.a, nums.b);
});

document.getElementById("divBtn").addEventListener("click", () => {
    const nums = getNumbers();
    if (nums) resultDisplay.textContent = "Result: " + divide(nums.a, nums.b);
});
