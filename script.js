function createNewWallet(initialBalance) {
    let balance = initialBalance;
    
    return {
        deposit(amount) {
            balance += amount;
            console.log(`Deposited ${amount}. Balance: ${balance}`);
        },
        withdraw(amount) {
            if(amount > balance) {
                console.log("Insufficient funds");
                return;
            }
            balance -= amount;
            console.log(`Withdrew ${amount}. Balance: ${balance}`);
        },
        getBalance() {
            return balance;
        }
    }
}

const wallet = createNewWallet(10000);
wallet.deposit(5000);
wallet.withdraw(2000);
console.log(wallet.getBalance());