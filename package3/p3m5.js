// This keyword and arrow function
// This keyword tell us about current context
// The this keyword in JavaScript refers to the object that is currently executing the function. Its value depends on how the function is called, not where it is written.

const user = {
    userName: "Rohan",
    age: 24,

    welcomeMessage: function(){
        console.log(`${this.userName}, welcome to website.`);
    }
}

user.userName = "Krish";

user.welcomeMessage();