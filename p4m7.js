// For each loop

const coding = ["js", "c", "python", "java", "ts"]

coding.forEach( function(item) {
    console.log(item)
})

console.log()

coding.forEach((val) => {
    console.log(val);
})

console.log()

function printMe(item){
    console.log(item);
}

coding.forEach(printMe)
console.log();


coding.forEach((item, index)=>{
    console.log(item);
})
console.log()

const myCoding = [
    {
        languageName: "java",
        languageFileName: ".java"
    },
    {
        languageName: "javascript",
        languageFileName: ".js"
    },
    {
        languageName: "typescript",
        languageFileName: ".ts"
    },
]

myCoding.forEach((item) => {
    console.log(item.languageName);
})