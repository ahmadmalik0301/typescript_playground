function getName<T>(name: T): T {
  return name;
}
console.log(getName<string>("Ahmad"));

class Person<T, S> {
  public age: T;
  private name: S;
  constructor(name: S, age: T) {
    this.name = name;
    this.age = age;
  }

  getAge(): T {
    return this.age;
  }
  getName(): S {
    return this.name;
  }
}
const p1 = new Person<string, number>(22, "Ahmad");
