
class BankAccount {

    private balance: number;

    constructor(initialBalance: number) {
        this.balance = initialBalance;
    }

    // Deposit money
    deposit(amount: number): void {
        this.balance += amount;

        console.log("Deposited:", amount);
        console.log("Current Balance:", this.balance);
    }

    // Withdraw money
    withdraw(amount: number): void {

        if (amount > this.balance) {
            throw new Error("Insufficient balance!");
        }

        this.balance -= amount;

        console.log("Withdrawn:", amount);
        console.log("Current Balance:", this.balance);
    }
}

// Create an account
const account = new BankAccount(1000);

// Perform operations
account.deposit(500);

account.withdraw(300);

// Handle insufficient balance
try {
    account.withdraw(2000);
} catch (error) {
    if (error instanceof Error) {
        console.log("Error:", error.message);
    }
}
