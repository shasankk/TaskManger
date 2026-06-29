// // A function that returns a Promise (Simulating stock check)
// const checkStock = (item) => {
//   return new Promise((resolve) => {
//     setTimeout(() => resolve(`${item} is in stock`), 1000);
//   });
// };

// // Consuming the Promise using Async/Await
// const printInventory = async () => {
//   try {
//     console.log("Checking database...");
//     const result = await checkStock("Laptop"); // Pauses here until resolved
//     console.log("Result:", result);
//   } catch (error) {
//     console.log("Error:", error);
//   }
// };

// printInventory();

const getWeather = () => {
    return new Promise((resolve) =>{
        setTimeout(() => {
            resolve("Sunny");
        },1500);
    });
};

const showWeather = async()=>{
    try {
        console.log("Fetching weather details");
        const result = await getWeather();
        console.log(`The weather today is ${result}`);
    } catch (error) {
        console.log(`Error: ${error}`);
    }
};

showWeather();
