// Arrays Part-2

const marvelHeroes = ["thor", "Ironman", "spiderman"];
const dcHeroes = ["superman", "flash", "batman"];

// marvelHeroes.push(dcHeroes);
// console.log(marvelHeroes);
// Push adds an object(array also) to another array it doesn't concatenates them and also doesn't creates a new array rather alters the same array.

// To concatenate two arrays we use the arr1.concat(arr2) method. This method returns a new array.
const allHeroes = marvelHeroes.concat(dcHeroes);
console.log(allHeroes);

// Spread operator in JS Arrays
const allNewHeroes = [...marvelHeroes,...dcHeroes];
console.log("Concatenation using spread operator: ",allNewHeroes);


// The flat() method is used to print a single array put of the nested array. In the round brackets of the flat method we specify the depth upto which you want to undo the nesting and print the array elements. If you donot know uptil how much depth we need to undo the nesting put "Infinity" in the brackets.
const anotherArray = [1,2,3,[4,5,6],7,[6,7,[4,5]]];
const realAnotherArray = anotherArray.flat(3); 
console.log(realAnotherArray);


// Used while data scraping
// isArray() method

console.log(Array.isArray("Rohan"));
console.log(Array.from({firstName: "Rohan", lastName:"Patel"})); //This will always give you an empty array because you need to specify whether you need an array of keys or values.


let score1 = 100;
let score2 = 200;
let score3 = 300;

console.log(Array.of(score1, score2, score3));
