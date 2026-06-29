// 1. Spread Operator: Unpacking arrays
const fruits = ["apple", "banana"];
const allFruits = [...fruits, "orange", "grape"];
console.log("All Fruits:", allFruits); 

// 2. Spread Operator: Unpacking objects
const user = { name: "Bhaskar" };
const updatedUser = { ...user, role: "Developer" };
console.log("Updated User:", updatedUser);

// 3. Rest Operator: Gathering elements
const [first, ...others] = [10, 20, 30, 40];
console.log("First item:", first); 
console.log("Remaining items:", others); 

const laptop = {brand:"hp", ram:"8GB"};
const gaminglaptop ={...laptop,gpu:"nvidia",ram:"12GB"};

console.log("Gaming Laptop:", gaminglaptop);

const [topscore, ...otherScores] = [95,80,85,90]
console.log("Top Scores:", topscore);
console.log("Other Scores:", otherScores);