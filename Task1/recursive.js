
// Recursive function to calculate factorial

function factorial(number) {

    // Base condition
    if (number === 0 || number === 1) {
        return 1;
    }

    // Recursive function call
    return number * factorial(number - 1);
}

// Calling the function
let result = factorial(5);

console.log("Factorial of 5:", result);
