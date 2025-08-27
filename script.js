const numbers = [1, 2, 3, 4, 8, 90, 34, 15, 67, 23, 63, 24, 78, 54, 10, 30, 45, 70, 31, 87, 33, 55, 23];

// Step 1: Add 4 to each number
const updatedArray = numbers.map(n => n + 4);
const step1List = document.getElementById("step1");
updatedArray.forEach(num => {
  const li = document.createElement("li");
  li.textContent = num;
  step1List.appendChild(li);
});

// Step 2: Filter odd numbers
const oddNumbers = updatedArray.filter(n => n % 2 !== 0);
const step2List = document.getElementById("step2");
oddNumbers.forEach(num => {
  const li = document.createElement("li");
  li.textContent = num;
  step2List.appendChild(li);
});

// Step 3: Sum of odd numbers
const totalSum = oddNumbers.reduce((s, n) => s + n, 0);
document.getElementById("step3").textContent = totalSum;
