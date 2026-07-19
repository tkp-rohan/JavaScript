function sayMyName(){
    console.log("R");
    console.log("o");
    console.log("h");
    console.log("a");
    console.log("n");

}

sayMyName();

function addTwoNumbers(num1, num2){
    return num1+num2;
}

const result = addTwoNumbers(2,3);
console.log("Result: ",result);


function loginUserMessage(username){
    if(!undefined){
        return "Please enter a valid username";
        
    }
    return `${username} just logged in.`;
}

console.log(loginUserMessage());