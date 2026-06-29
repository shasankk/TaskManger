// const fetchUser = (username, callback) => {
//     setTimeout(() => {
//         const user = { name: username, status: "Active" };
//         callback(user);
//     }, 2000);
// }



// fetchUser("Bhaskar", (user) => {
//     console.log("User data fetched:", user);
// })

const calculateTax = (amount , callback) =>{
    setTimeout(()=>{
        const tax = amount * 0.18;
        callback(tax);

    },1500);
};

calculateTax(1000 ,(tax) =>{
    console.log(`The calculated tax is: ${tax}`);
});
