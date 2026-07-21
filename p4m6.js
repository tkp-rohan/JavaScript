const myObject = {
    js: 'javascript',
    cpp: 'C++',
    rb: "ruby",
    swift: "swift by apple"
}

// for in loop
// can be used for arrays but cannot be used for maps

// for (const key in myObject) {
//     console.log(`${key} shortcut is for ${myObject[key]}`);
// }

const programming = ["js", "c", "python", "java", "ts"]

for (const key in programming) {
    console.log(programming[key]);
}