"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function greet(name = "Bilal") {
    return `Hello, ${name}!`;
}
const add = (a, b) => a + b;
console.log(greet("Ahmad"));
console.log(add(3, 4));
async function fetchProduct() {
    const res = await fetch("https://fakestoreapi.com/products/1");
    if (!res.ok) {
        throw new Error("Failed to fetch user");
    }
    const data = await res.json();
    return data;
}
(async () => {
    try {
        const data = await fetchProduct();
        console.log(data);
    }
    catch (error) {
        console.error(error);
    }
})();
