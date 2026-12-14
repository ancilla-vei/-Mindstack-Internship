let numbers = [12, 45, 7, 89, 23];

let largest = numbers[0];

for (let number of numbers) {
    if (number > largest) {
        largest = number;
    }
}

console.log("Largest Number:", largest);