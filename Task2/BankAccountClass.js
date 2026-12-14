
class BankAccount {

    // Private property
    #balance;

    constructor(initialBalance) {
        this.#balance = initialBalance;
    }

    // Deposit money
    deposit(amount) {
        this.#balance += amount;
        console.log("Deposited:", amount);
        console.log("Current Balance:", this.#balance);
    }

    // Withdraw money
    withdraw(amount) {

        if (amount > this.#balance) {
            throw new Error("Insufficient balance!");
        }

        this.#balance -= amount;
        console.log("Withdrawn:", amount);
        console.log("Current Balance:", this.#balance);
    }
}

// Creating an object
const account = new BankAccount(1000);

// Performing operations
account.deposit(500);

account.withdraw(300);

// Trying to withdraw more than available balance
try {
    account.withdraw(2000);
} catch (error) {
    console.log("Error:", error.message);
}
