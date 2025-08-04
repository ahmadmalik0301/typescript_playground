type Age = number;
type Name = string;

const age: Age = 22;

const person: { name: string; age: number; gender?: string } = {
  name: "Ahmad",
  age: 22,
  gender: "Male",
};

interface Address {
  address: string;
}
interface Person extends Address {
  name: string;
  age: number;
}

const person2: Person = {
  name: "Bilal",
  age: 22,
  address: "THis is my Address",
};

const g: unknown = "male";
console.log((g as string).toUpperCase());

type Gender = {
  gender: string;
  age: number;
};
type gender = keyof Gender;
let key: gender = "gender";
