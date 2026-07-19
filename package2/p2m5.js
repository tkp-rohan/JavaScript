// Objects part 3

// Destructuring of objects
// Object destructuring is an ES6 feature that extracts properties from an object and stores them into variables in a concise way. It also allows renaming variables and assigning default values while extracting data.

const course = {
    courseName: "JS",
    price: "999",
    courseInstructor: "Hitesh"
};

// Accessing a property (traditional way)
// This works perfectly, but if you need the property multiple times, writing course.courseInstructor repeatedly becomes tedious.
// course.courseInstructor;


// Object Destructuring
// This creates a new variable named courseInstructor as instructor(alias) and assigns it the value from the object's property.
const {courseInstructor : instructor} = course;
console.log(instructor); 

// The above is called destructuring of objects
