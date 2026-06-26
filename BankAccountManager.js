// BankAccount class is used to create and manage a bank account
class BankAccount {

  // Constructor initializes the account with a balance of $0
  // and an empty transaction history.
  constructor() {
    this.balance = 0;
    this.transactions = [];
  }

  // Deposits money into the account
  deposit(amount) {

    // Check that the deposit amount is valid
    if (amount > 0) {

      // Record the deposit transaction.
      this.transactions.push({ type: "deposit", amount: amount });

      // Add the deposit amount to the current balance
      this.balance += amount;

      // Return a success message
      return `Successfully deposited $${amount}. New balance: $${this.balance}`;
    } else {

      // Return an error if the amount is invalid
      return "Deposit amount must be greater than zero.";
    }
  }

  // Withdraws money from the account
  withdraw(amount) {

    // Ensure the withdrawal amount is valid and funds are available
    if (amount > 0 && amount <= this.balance) {

      // Record the withdrawal transaction
      this.transactions.push({ type: "withdraw", amount: amount });

      // Subtract the amount from the current balance
      this.balance -= amount;

      // Return a success message.
      return `Successfully withdrew $${amount}. New balance: $${this.balance}`;
    } else {

      // Return an error if the amount is invalid or exceeds the balance
      return "Insufficient balance or invalid amount.";
    }
  }

  // Returns the current account balance
  checkBalance() {
    return `Current balance: $${this.balance}`;
  }

  // Returns a list of all deposit amounts
  listAllDeposits() {

    // Filter only deposit transactions and extract their amounts
    const deposits = this.transactions
      .filter(t => t.type === "deposit")
      .map(t => t.amount);

    return `Deposits: ${deposits.join(",")}`;
  }

  // Returns a list of all withdrawal amounts
  listAllWithdrawals() {

    // Filter only withdrawal transactions and extract their amounts
    const withdrawals = this.transactions
      .filter(t => t.type === "withdraw")
      .map(t => t.amount);

    return `Withdrawals: ${withdrawals.join(",")}`;
  }
}

// Create a new BankAccount object
const myAccount = new BankAccount();

// Perform transactions to satisfy the lab requirements
myAccount.deposit(200);   // Deposit $200
myAccount.deposit(50);    // Deposit $50
myAccount.withdraw(30);   // Withdraw $30
myAccount.withdraw(20);   // Withdraw $20
myAccount.deposit(150);   // Deposit $150

// Uncomment the lines below to test the program.
// console.log(myAccount.checkBalance());
// console.log(myAccount.listAllDeposits());
// console.log(myAccount.listAllWithdrawals());