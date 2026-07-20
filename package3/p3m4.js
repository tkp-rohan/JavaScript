// Scope level and mini hoisting

function one(){
    const userName = "Rohan";

    function two(){
        const website = "youtube";
        console.log(userName);
    }
    // console.log(website);
    two();
}
one();



// Hoisting is JavaScript's behavior of moving declarations to the top of their scope before the code is executed. It does not physically move the code—it's how the JavaScript engine processes your code during the creation phase.
console.log(addOne(5));

// JavaScript stores the entire function during the memory creation phase.
function addOne(num){
    return num+1;
}


// addTwo(5);
// You cannot access this because this is an expression , you are assigning value to a variable hence it is not allowed before declaration.

const addTwo = function(num){
    return num+2;
}

addTwo(5);

