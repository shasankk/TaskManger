// const orderBurger = () => {
//     return new Promise((resolve, reject) => {
//       const isReady = true; // Change to false to trigger a rejection
//       setTimeout(() => {
//         if (isReady) {
//           resolve("Delicious Burger!"); // Fulfilled
//         } else {
//           reject("Sorry, ran out of buns."); // Rejected
//         }
//       }, 2000);
//     });
//   };
  
//   // Consuming the Promise
//   orderBurger()
//     .then((food) => {
//       console.log("Success:", food);
//     })
//     .catch((error) => {
//       console.log("Error:", error);
//     });

const checkStock = (itemName) => {
    return new Promise((resolve,reject) =>{
        setTimeout(() => {
            if(itemName ==="laptop"){
                resolve("Laptop is in stock!"); 
            }else{
                reject("Laptop is out of stock!");
            }
        }, 2000);
    });
};

checkStock("phone").then(message=> {
    console.log(message);
}).catch(error=>{
    console.log(error);
});

  