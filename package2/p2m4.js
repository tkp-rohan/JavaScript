// Objects Part 2

// const tinderUser = new Object();     //This is a singleton object

// const tinderUser = {};  //This is a non singleton object


const tinderUser = {};

tinderUser.id = "123abc";
tinderUser.name = "Rohan";
tinderUser.isLoggedIn = false;

const regularuser = {
    email: "rp@gmail.com",
    fullName: {
        firstName: "Rohan",
        lastName: "Patel"
    }
}

console.log(regularuser.fullName.firstName);
console.log(regularuser.fullName.lastName);
// console.log(tinderUser);


const obj1 = {
    1:"a",
    2:"b"
};

const obj2 = {
    3:"c",
    4:"d"
};

// const obj3 = {obj1, obj2};
//console.log(obj3);

// Output: { obj1: { '1': 'a', '2': 'b' }, obj2: { '3': 'c', '4': 'd' } }


// const obj3 = Object.assign( obj1, obj2);

// console.log(obj3);
// console.log(obj1);
//Output: { '1': 'a', '2': 'b', '3': 'c', '4': 'd' }
// { '1': 'a', '2': 'b', '3': 'c', '4': 'd' }
// // const obj3 = Object.assign( obj1, obj2); so this is wrong as the target array is set to obj1


// Syntax of Object.assign()
// Object.assign(target, source1, source2, ...);
// target → The object where properties will be copied.
// source(s) → The object(s) from which properties are copied.


const obj3 = Object.assign({}, obj1, obj2);
console.log(obj3);
console.log(obj1);


// combining using spread operator
const obj4 = {...obj1, ...obj2};
console.log(obj4);


// Values come from database in the form of array of objects

const users = [
    {
        id:1,
        email:"a@x.com"
    },
    {
        id:2,
        email:"b@x.com"
    },
    {
        id:3,
        email:"c@x.com"
    },
    {
        id:4,
        email:"d@x.com"
    },
    {
        id:5,
        email:"e@x.com"
    }
];

console.log(users[0].email);

console.log(tinderUser);
console.log(Object.keys(tinderUser));
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser));

console.log(tinderUser.hasOwnProperty('isLoggedIn'));

