"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    name;
    balance;
    accountId;
    constructor(name, balance, accountId) {
        this.name = name;
        this.balance = balance;
        this.accountId = accountId;
    }
    deposit(amount) {
        this.balance += amount;
    }
    getBalance() {
        return this.balance;
    }
}
const acc = new Account("Ali", 500, 12345);
acc.deposit(100);
console.log(acc.getBalance()); // 600
class Person {
    name;
    constructor(name) {
        this.name = name;
    }
    getName() {
        console.log(this.name);
    }
}
const p2 = new Person("Ahmad");
p2.getName();
