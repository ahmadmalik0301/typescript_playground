function greet(name: string = "Bilal"): string {
  return `Hello, ${name}!`;
}

const add = (a: number, b: number): number => a + b;

console.log(greet("Ahmad"));
console.log(add(3, 4));
interface Products {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}
async function fetchProduct(): Promise<Products> {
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
  } catch (error) {
    console.error(error);
  }
})();
