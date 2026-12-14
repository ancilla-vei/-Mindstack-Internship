let numbers = [1, 2, 3, 2, 4, 3, 5];

let uniqueNumbers = [...new Set(numbers)];

console.log("Original Array:", numbers);
console.log("Without Duplicates:", uniqueNumbers);