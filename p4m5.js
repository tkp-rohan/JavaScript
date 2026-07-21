// Maps


// In JavaScript, Map is a built-in collection that stores data as key-value pairs.

// Unlike regular objects ({}), a Map allows any data type as a key, including objects, arrays, and functions.

const map = new Map()
map.set('IN', "India")
map.set('USA', "United States of America")
map.set('FR', "France")
map.set('IN', "India")

console.log(map);

for(const [key, value] of map){
    console.log(key,':-',value);
}
// Maps are iterable

const myObject = {
    'game1' : 'NFS',
    'game2': 'GTA'
}

// Objects are not iterable


