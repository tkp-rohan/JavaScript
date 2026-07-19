// Objects

// An object is a standalone data structure that stores data as a collection of key-value pairs.

// Objects can be declared in two different ways : As a literal and as a constructor.

// Singleton: A design pattern in which when object created through constructor it restricts the instantiation of the object to one single instance across the entire application.

// When objects declared as literals objects can never be singleton


// Objects are declared/stored as key-value pairs. 

// In arrays we can define only values however in objects we define and declare our own keys and values.

// Object literals:
const mySymbol = Symbol("key1");

const JsUser = {
    name: "Rohan",
    ["full name"]: "Rohan Patel",
    age: 24,
    location: "Gandhinagar",
    email: "rp@hexaware.com",
    isAvailable: false,
    lastLoginDays: ["Thursday", "Friday"],

    // [] tells JavaScript to evaluate the variable/expression inside it and use its value as the object key.
    // Without [], JavaScript treats the key as a literal string (e.g., mySymbol becomes "mySymbol") and not a Symbol.
    [mySymbol]: "myKey1"
};


// How to access objects
// The dot operator way is less prefered as compared to [] way.
console.log(JsUser.email);
console.log(JsUser["email"]);

// Here you cannot use dot operator you will have to use square brackets as a spoace in the variable name is an invalid syntax for identifier naming hence square brakcets are useful in such cases.


console.log(JsUser["full name"])
console.log(JsUser[mySymbol]);
console.log(typeof mySymbol);


JsUser.email = "rp@gmail.com";
console.log(JsUser.email);

// The follwoing ensures that any changes you make further will not be propagated to the object.
// Object.freeze(JsUser);

JsUser.age = 25;
console.log(JsUser)
// Output: 
// {
//   name: 'Rohan',
//   'full name': 'Rohan Patel',
//   age: 24,
//   location: 'Gandhinagar',
//   email: 'rp@gmail.com',
//   isAvailable: false,
//   lastLoginDays: [ 'Thursday', 'Friday' ],
//   Symbol(key1): 'myKey1' //This is possible because we used square brackets while declaring symbols in object if we would have not used it then instead of "Symbol(key1)" as the key mySymbol would have been the output which would give wrong impression that this is a string literal and not a symbol.
// }


// See age is unchanged after using Object.freeze(JsUser)


JsUser.greeting = function(){
    console.log("Hello JS user");
};

// console.log(JsUser.greeting);   //This way would give output as [Function (anonymous)]



console.log(JsUser.greeting());
// Since there is no return statement, JavaScript automatically returns: undefined //so you will an undefined below the greeting output


// String interpolation is used(using backticks)

// for backticks use option + backtick button on mac in case of Indian Keyboard
JsUser.greetingTwo = function(){
    console.log(`Hello JS user, ${this.name}` );
};


console.log(JsUser.greetingTwo());