// Local and Global Scope

var c = 500;

if(true){
    let a = 10;
    const b = 20;
    var c = 30;

}

// console.log(a); 
// console.log(b);
console.log(c);
// It will give output as 30 despite being out of scope and not considering global scope. Hence, we don't use var for variable declaration

// This is not the case with let and const so it's advisable to use them both only.

