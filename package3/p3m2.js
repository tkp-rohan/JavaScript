// Functions part-2
// ...  these 3 dots are known as rest operator or spread operator depending upon their use case


// Rest operator is used here(...)
// It allows to pass multiple values to a function.
// It returns multiple values in an array form

// function calculateCartPrice(...num1){
//     return num1;
// }

// console.log(calculateCartPrice(200,400,500));


function calculateCartPriceA(val1, val2, ...num1){

    return num1;
}


console.log(calculateCartPriceA(200,400,500, 2000));


function calculateCartPriceB(val3, val4, ...num2) {
    return {
        val3,
        val4,
        num2
    };
}

console.log(calculateCartPriceB(200, 400, 500, 2000));


const user = {
    bookName: "Ikigai",
    price: 199
}

function handleObject(anyObject){
    console.log(`Bookname is ${anyObject.bookName} and price is ${anyObject.price}.`);
}

// handleObject(user);

handleObject({
    bookName:"Atomic Habbits",
    price: 399
})


const myNewArray = [200, 400, 100, 600]

function returnSecondValue(getArray){
    return getArray[1];
}

console.log(returnSecondValue(myNewArray));