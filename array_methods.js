// const ages = [15, 22, 18, 14, 30, 25, 17];
// const message = ages.filter(age=>age>=18);
// console.log(ages);
// console.log(message);

// const numbers =[10,20,30];
// const totalSum = numbers.reduce()

// const cart = [120, 45, 80, 200, 15];
// const total_cost = cart.reduce((acc,price)=>acc+price,0);
// console.log(`totalbill: ${total_cost}`); 

const usernames = ["Amit", "Bhaskar", "Chitra", "Deepak"];
const message = usernames.find(name=>name.startsWith("C"));
console.log(`We found the name starts with letter C: ${message}`);
