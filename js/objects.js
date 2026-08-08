const user = {
    name: "Rohit",
    age: 20,
    emailId: "negi@gmail.com",
    amount: 3400,
    "home address":"kolkata",
    greeting: function(){
        console.log("Strike is coming on 18th May");
        // console.log(`Strike is coming on 18th May ${user.name}`);   //not a recommended approach - use this keyword instead
        console.log(`Strike is coming on 18th May ${this.name}`);   //stores the reference of the object being called
        return 20;
    }
}
const va = user.greeting(); // we can also have functions in object attributes with return values
console.log(va)
console.log(user);
console.log(user.name);
user.aadhar = 1234;     // values can be simply added to objects like this
user.aadhar = 45789;    // values can be simply updated like this
console.log(user);
delete user.emailId;    // deleting any attribute from an object
console.log(user);

// key attributes in objects are stored as strings
console.log(user["name"]);
console.log(user.age);
const user2 = user;
user2.age = 90; // reference attributes both copies get updated
console.log(user);
console.log(Object.keys(user)); // Object.values(user)); --> to print keys and values separately
console.log(Object.entries(user));  // it prints all the key value pairs in the form of an object

//Now to iterate objects over a loop -
//for in loops are not recommended - creates problems
for(let keys in user){      // we cannot directly make use of for of loop in object iterations
    console.log(keys,user[keys]);
}

for(let keys of Object.keys(user)) // Object.keys(user) - returns an array , Object.values(user) - returns value from the key pair of the array
{
    console.log("For of loop O/P:",keys);
}


// hence,for that we make use of for in loop where we will iterate the loop through the returned array by - Object.keys(user) --> user: object name

// values can be accessed through (rarely used)-
// const name = user.name;
// const age = user.age;
// console.log(name,age);
const {name,age} = user;        // frequently used - destructuring of objects
console.log("Printing:",name,age);

const arr2 = [10,20,40,90,11];
const [zero,one] = arr2;
console.log("O/P:",name,age);
console.log(zero,one);

// can be accessed by-
const {name:userName, age:userAge} = user;
console.log("Statement Printed:", userName,userAge);

for(let values of Object.entries(user)){
    console.log(values);
}

for(let [keys,values] of Object.entries(user)){
    console.log("Values are:");
    console.log(keys,values);
}


const user3 = {
    name:"Mohan",
    account:  201,
    greeting: function(){
        console.log(`Strike is coming ${this.name}`);
    }
}
user3.greeting = user.greeting;
user3.greeting();
console.log(user3);
const val = user.greeting();
console.log(val);

// nested objects
const user4 = {
    name: "Rohit",
    age: 20,
    emailId: "negi@gmail.com",
    amount: 3400,
    address:{           
        city:"kolkata",
        state:"WB",
    }
}
console.log(user4.address.city);

//as we know that copying an object creates a reference, we can use the spread operator to create a new copy of the object

//SHALLOW COPY

const user5 = {...user4}; // this creates a new copy of the object and does not create a reference
user5.name = "Mohan";  // this will not change the name in user4 as user5 is a new copy of the object(indepenent of user4)
console.log(user4);

// nested object are ignored by spread operator {..user4}
user5.address.city = "Delhi"; // this will change the city to both user4 and user5 , as spread operator doesn't work at nested object level . It only works for 1 level
console.log("User 4:",user4);
console.log("User 5:",user5);

//DEEP COPY - handles nested objects
const user6 = structuredClone(user4); // this creates a new copy of the object and does not create a reference
user6.address.city = "Mumbai";
console.log("Deep Copy1:",user4);
console.log("Deep Copy2:",user6);

//find out the limitations of structuredClone(obj_name)

const sym = Symbol("id");
const user7 = {
    name: "Rohit",
    age: 20,
    0: 100,
    2: "Mohan",
    [sym]: "This is a symbol key" //symbols are declared in square brackets(can also be used as keys in (arrays) objects)
}
console.log("User symbol:",user7["0"]); //console.log(user7[0]); --> both yields same output
console.log(user7[sym]);
console.log(user7);
//review map pointer in objects and arrays(for H/W) also study hashmap , study hashing in C++ (Coder Army)

