class Account {
  public name: string;
  private balance: number;
  readonly accountId: number;

  constructor(name: string, balance: number, accountId: number) {
    this.name = name;
    this.balance = balance;
    this.accountId = accountId;
  }

  deposit(amount: number): void {
    this.balance += amount;
  }

  getBalance(): number {
    return this.balance;
  }
}

const acc = new Account("Ali", 500, 12345);
acc.deposit(100);

console.log(acc.getBalance()); // 600

class Person {
  constructor(private name: string) {}

  getName() {
    console.log(this.name);
  }
}
const p2 = new Person("Ahmad");
p2.getName();
