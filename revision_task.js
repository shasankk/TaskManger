const products = [
    { id: 1, name: "Laptop", price: 800, category: "Electronics", inStock: true },
    { id: 2, name: "Phone", price: 500, category: "Electronics", inStock: false },
    { id: 3, name: "Shirt", price: 30, category: "Clothing", inStock: true },
    { id: 4, name: "Watch", price: 150, category: "Electronics", inStock: true }
];
const availableProducts = products.filter(product=>product.inStock === true);
console.log("Products that are in stock:", availableProducts);

const productDescriptions = availableProducts.map(product=> { return `${product.name} ($${product.price}) is available in ${product.category}`});
console.log(productDescriptions);

const specialProduct = products.find(product=>product.id===3);
console.log("special Product:", specialProduct);

const {name, category} = specialProduct;

const totalbill = products.reduce((total,product)=>total + product.price,0);
console.log("Total bill of all products", totalbill);

// 1. Get the original phone object (it is at index 1 of the array)
const phone = products[1];

// 2. Spread it to copy properties, then override inStock to true
const updatedPhone = { ...phone, inStock: true };

console.log("Updated Phone Object:", updatedPhone);

console.log("Product Descriptions:", productDescriptions);
console.log("Special Product details:", name, "category is:", category);
