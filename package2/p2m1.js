console.log("Arrays: ");
console.log();

// Arrays in JS is an object which stores elements of various data types.

// Arrays in JS are resizable.

// JS Arrays are not associative i.e. they cannot be accessed using arbitrary strings as indexes, but must be accessed using non-negative integers as indexes.

// JS Arrays follow zero based indexing.

// JS array copy operations create shallow copies.(All standard built-in copy operations with any JavaScript objects create shallow copies rather than deep copies).

// Shallow copy of an object is a copy whose properties share the same reference as those of source object from which the copy was made.

// Deep copy of an object is a copy whose properties do not share the same reference as those of source object from which the copy was made.



const myHeroes = ["shaktiman", "nagraj"];
const myArr2 = new Array(1,2,3,4);
console.log();



// Array Methods
console.log("Array Methods: ");
console.log();


// Initially created array
const myArr = [1,2,3,4,5];
console.log("Initially created Array: " + myArr);
console.log(typeof myArr);

// push()
// Add an element at the end of an array
myArr.push(6);
myArr.push(7);
console.log("After push(6), push(7): "+myArr);

// pop()
// Removes an element from the end of an array
myArr.pop();
console.log("After pop(): "+myArr);

// unshift()
// Adds an element at the beginnning of the array
myArr.unshift(0);
console.log("After unshift(0): "+myArr);

// shift()
// Removes an element from the beginning of the array
myArr.shift();
console.log("After shift(): "+myArr);


// Checks if an element is present in an array
console.log(myArr.includes(9));

// Returns index of element in the array
console.log(myArr.indexOf(3));


// Adds all the elements of an array into a string, separated by the specified separator string.
const newArr = myArr.join();
console.log(newArr);
console.log(typeof newArr)

// Slice and Splice

// slice()
// 1.) Extracts a portion of an array.
// 2.) Does not modify the original array.
// 3.) Returns a new array.
// 4.) Syntax: array.slice(start, end)
// 5.) start is inclusive.
// 6.) end is exclusive.
// 7.) Supports negative indexes.
// 8.) Commonly used for copying arrays or extracting subarrays.

// splice()
// 1.) Adds, removes, or replaces elements in an array.
// 2.) Modifies the original array.
// 3.) Returns an array of the removed elements.
// 4.) Syntax: array.splice(start, deleteCount, item1, item2, ...)
// 5.) start is the index where changes begin.
// 6.) deleteCount specifies how many elements to remove.
// 7.) Optional items can be inserted at the same position.
// 8.) Commonly used for editing arrays in place.

console.log("A", myArr);
const myn1 = myArr.slice(1,3);
console.log(myn1);
console.log("A", myArr);
console.log();


console.log("B",myArr);
const myn2 = myArr.splice(1,3);
console.log(myn2);
console.log("B",myArr);