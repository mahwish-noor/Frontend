// const arr = [10,20,30,5,90,87];
// let sum = 0;
// arr.forEach((number)=>{
//     sum+=number;
// })
// console.log(sum);

// filter
// const arr = [10,20,30,5,90,87];
// const newArr = arr.filter((number)=> number>25);  // returns a new array
// console.log(newArr);

// // this filter function works similar to this approach -
// let obj = {
//     name: "John",
//     deposit: function(amount){
//         console.log(amount);
//     }
// }
// obj.deposit(100);  // here we are calling the function with the help of object and passing the argument to it, same as filter function where we are passing a callback function as an argument to it and it is calling that function for each element in the array and returning a new array based on the condition we have defined in the callback function.
const arr = [10,20,30,5,90,87];
// arr.filtering = function(compare){ // using filtering function directly everywhere will create a problem , so use Array.prototype.filtering = function(compare) to avoid that problem and make it available for all arrays
    Array.prototype.filtering = function(compare){ // not a recommended approach
    const ans = [];
    for(let num of this){
        console.log("This:",num);
        if(compare(num)){
            ans.push(num);
        }
    }
    console.log("Answer",ans)
    return ans;
}

const a = [80,30,15,31,42,70];
const answer = a.filtering((number)=> number>25); // part after filtering is the callback function
console.log("Last one:",answer);


const newArr2 = arr.filtering((number)=> number>25); // part after filtering is the callback function
console.log(newArr2);

// map
const map = [10,20,30,5,90,87];
const newArrmap = arr.map((num)=> num*2);  // returns a new array
console.log("New Arr Map:",newArrmap);

const products = [
{ id: 1, name: "Gaming Laptop", category: "Electronics", price: 1200, inStock: true },
{ id: 2, name: "Mystery Novel", category: "Books", price: 30, inStock: true },
{ id: 3, name: "Coffee Maker", category: "Home Appliances", price: 150, inStock: false },
{ id: 4, name: "Noise Cancelling Headphones", category: "Electronics", price: 200, inStock: true },
{ id: 5, name: "Wireless Earbuds", category: "Electronics", price: 180, inStock: true },
{ id: 6, name: "Running Shoes", category: "Footwear", price: 120, inStock: true },
{ id: 7, name: "Coffee Maker", category: "Home Appliances", price: 85, inStock: false },
{ id: 8, name: "Gaming Mouse", category: "Electronics", price: 45, inStock: true },
{ id: 9, name: "Backpack", category: "Accessories", price: 60, inStock: true },
{ id: 10, name: "Smart Watch", category: "Wearables", price: 250, inStock: true },
{ id: 11, name: "Desk Lamp", category: "Furniture", price: 35, inStock: false },
{ id: 12, name: "Bluetooth Speaker", category: "Electronics", price: 90, inStock: true },
{ id: 13, name: "Yoga Mat", category: "Fitness", price: 30, inStock: true },
{ id: 14, name: "Water Bottle", category: "Lifestyle", price: 15, inStock: true },
{ id: 15, name: "Laptop Stand", category: "Office Supplies", price: 50, inStock: false },
{ id: 16, name: "Electric Kettle", category: "Home Appliances", price: 40, inStock: true },
{ id: 17, name: "Sunglasses", category: "Fashion", price: 75, inStock: true },
{ id: 18, name: "Keyboard", category: "Electronics", price: 65, inStock: true },
{ id: 19, name: "Cookware Set", category: "Kitchen", price: 180, inStock: false },
{ id: 20, name: "Novel Collection", category: "Books", price: 95, inStock: true }
  
];
const newProduct = products.filter((product)=>product.price>50).sort((a,b)=>b.price-a.price); // for descending order
console.log("New Product:",newProduct);

const ans = products.map((product,index,arr)=>({name:product.name, price:product.price})); // works for all foreach,filter and maps
console.log("Answer:",ans);

// reduce
products.reduce((accumulator,product)=>{
    accumulator+=product.price;
    return accumulator+=product.price;
},0)

// Data Structures - Set
const arr1= [10,20,30,10,25,15,10,20];
console.log(arr1);
const s1 = new Set(arr1);
s1.add(11);
console.log(s1);
console.log(s1.has(20));
s1.delete(10);
console.log(s1.size);
console.log(s1);
s1.clear();
console.log(s1);

// real world use case of sets - to remove duplicates, we first store them in sets, then apply spread operator and convert it back into arrays
const email = ["ro@gm","ro@gm","so@gm","ro@gm"];
const s2 = new Set(email);
console.log(s2);
for (let num of s2){
    console.log("Number:",num);
}

//map - DS
