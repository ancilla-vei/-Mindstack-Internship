
// Function with a default parameter

function calculateTotal(price, quantity = 1) {
    let total = price * quantity;

    return total;
}

// Calling the function with both parameters
let result1 = calculateTotal(100, 3);

console.log("Total:", result1);

// Calling the function without the second parameter
let result2 = calculateTotal(100);

console.log("Total with default quantity:", result2);
