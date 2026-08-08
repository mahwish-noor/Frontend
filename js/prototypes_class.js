//Prototype and class

const obj = {
    name:"Rohit",
    age:28,
    greet: function(){
        console.log("Hello Ji!");
    }
};

console.log(obj.greet);
obj.greet();

console.log(obj.hasOwnProperty("name"));
console.log(obj.toString());

const arr = [10,20,30];
console.log(arr.length);

const obj2 = {
    account: 30
}

// Refer to the image: prototype_class.svg
console.log(obj2.account);
obj2.__proto__ = obj;    // to change levels in functions,we make use of __proto__ to move from one level to the other
// console.log(obj2.name);
console.log(obj.hasOwnProperty("name"));   // DRIY:Do Not Repeat It Yourself

// objects: below functions doesn't work with DRIY principle,multiple requirements need multiple creation
// const obj3 = {
//     name: "Mahwish",
//     age: 23,
//     greet: function(){
//         console.log(`Hello ${this.name}`);
//     }
// }

// const obj4 = {
//     name: "Noor",
//     age: 20,
//     greet: function(){
//         console.log(`Hello ${this.name}`);
//     }
// }

// const obj5 = {
//     name: "MN",
//     age: 17,
//     greet: function(){
//         console.log(`Hello ${this.name}`);
//     }
// }

// instead this should be done
class Person{
    constructor(name,age){
        this.name = name;   // this keyword: refers to the current object data member, name on the right is the parameter passed inside constructor
        this.age = age;
    }

    sayHi(){  //Person.prototype -> here person is the class and Prototype is the object which is a common attribute for the entire class objects for reusability
        console.log(`Hi ${this.name}`);
    }
    
}

const person1 = new Person("Mahwish",23);
const person2 = new Person("Noor",24);
console.log(person2.name);
console.log(person2.age);
console.log(person2.sayHi());

const ob1 = {
    name: "Mohan",
    age:20,
    greet: function(){
        
    }
    
};
console.log("Object 1:",ob1);

// Banking Application
class Customer extends Person{
    constructor(name,age,account,balance){
        super(name,age); //calling the Parent class - Person constructor
        this.account = account;
        this.balance = balance;
    }
    checkBalance(){
        return this.balance;
    }
}

const c1 = new Customer("Mohan",20,1234567890,1540);

console.log(c1.sayHi());

// use of create function

const ob = {
    name: "Mohan",
    age:20,
}

const ob2 = Object.create(ob);
ob2.account = 10;
console.log(ob2.name);

