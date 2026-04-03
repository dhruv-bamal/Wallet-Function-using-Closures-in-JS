# JavaScript Closures: Wallet Mini Project

## Overview
This mini project demonstrates the concept of JavaScript closures through a simple wallet implementation. Closures allow functions to retain access to variables from their outer scope even after the outer function has finished executing, enabling data encapsulation and privacy.

## What are Closures?
In JavaScript, a closure is created when a function is defined inside another function and has access to the outer function's variables. This creates a "closed-over" environment where the inner function can manipulate private data without exposing it globally.

## Project Description
The `createNewWallet` function creates a wallet object with methods to deposit money, withdraw money, and check the current balance. The balance is stored in a private variable that can only be accessed through the returned methods, showcasing closure-based encapsulation.

### Real-World Use Case
This pattern is commonly used in real-world applications like banking apps, e-commerce platforms, and personal finance tools where sensitive data (like account balances) needs to be protected from direct manipulation while still allowing controlled access through public methods.

## How to Run
1. Ensure you have Node.js installed on your system.
2. Navigate to the project directory in your terminal.
3. Run the script using Node.js:

   ```
   node script.js
   ```

## Expected Output
```
Deposited 5000. Balance: 15000
Withdrew 2000. Balance: 13000
13000
```

## Code Structure
- `createNewWallet(initialBalance)`: Factory function that returns a wallet object
- `deposit(amount)`: Adds money to the balance
- `withdraw(amount)`: Subtracts money from the balance (with insufficient funds check)
- `getBalance()`: Returns the current balance

This project illustrates how closures can be used to create modular, secure, and reusable code components in JavaScript.
