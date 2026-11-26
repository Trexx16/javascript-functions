// ===== String Manipulation Functions =====

// Reverse a string
function reverseString(str) {
  return str.split("").reverse().join("");
}

// Count characters in a string
function countCharacters(str) {
  return str.length;
}

// Capitalize the first letter of each word
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

// ===== Array Functions =====

// Find maximum value
function findMax(arr) {
  if (arr.length === 0) return undefined;
  let max = arr[0];
  for (const n of arr) if (n > max) max = n;
  return max;
}

// Find minimum value
function findMin(arr) {
  if (arr.length === 0) return undefined;
  let min = arr[0];
  for (const n of arr) if (n < min) min = n;
  return min;
}

// Sum of all elements
function sumArray(arr) {
  return arr.reduce((total, n) => total + n, 0);
}

// Filter array by a condition (callback)
function filterArray(arr, condition) {
  const result = [];
  for (const item of arr) if (condition(item)) result.push(item);
  return result;
}

// ===== Mathematical Functions =====

// Factorial
function factorial(n) {
  if (n < 0) return undefined; // not defined for negatives
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

// Prime number check
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// Fibonacci sequence up to a given number of terms
function fibonacci(terms) {
  const seq = [];
  let a = 0, b = 1;
  for (let i = 0; i < terms; i++) {
    seq.push(a);
    [a, b] = [b, a + b];
  }
  return seq;
}

// ===== Tests =====
console.log("--- Strings ---");
console.log("reverseString('hello'):", reverseString("hello"));
console.log("countCharacters('JavaScript'):", countCharacters("JavaScript"));
console.log("capitalizeWords('hello big world'):", capitalizeWords("hello big world"));

console.log("--- Arrays ---");
const nums = [4, 9, -2, 15, 7];
console.log("Array:", nums);
console.log("findMax:", findMax(nums));
console.log("findMin:", findMin(nums));
console.log("sumArray:", sumArray(nums));
console.log("filterArray (even numbers):", filterArray(nums, n => n % 2 === 0));
console.log("filterArray (greater than 5):", filterArray(nums, n => n > 5));

console.log("--- Math ---");
console.log("factorial(5):", factorial(5));
console.log("isPrime(17):", isPrime(17));
console.log("isPrime(18):", isPrime(18));
console.log("fibonacci(10):", fibonacci(10));
