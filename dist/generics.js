"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getName(name) {
    return name;
}
console.log(getName("Ahmad"));
class Person {
    age;
    name;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    getAge() {
        return this.age;
    }
    getName() {
        return this.name;
    }
}
const p1 = new Person(22, "Ahmad");
