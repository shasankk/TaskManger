// 1. Object Destructuring
const user = {
  username: "Bhaskar",
  role: "Learner",
  country: "India",
  location: "Bengaluru "

};

const { username, role, location } = user;
console.log("User:", username, "is a", role,"who lives in", location);

// 2. Array Destructuring
const colors = ["red", "green", "blue"];

const [firstColor, secondColor] = colors;
console.log("Colors:", firstColor, "and", secondColor);
const student = { name: "Amit" };
const { age } = student;
console.log("Amit's age is", age);