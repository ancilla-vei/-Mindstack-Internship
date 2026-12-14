let numbers = [25, 10, 45, 5, 30];

let smallest = numbers[0];

for (let number of numbers) {
    if (number < smallest) {
        smallest = number;
    }
}

console.log("Smallest Number:", smallest);