//Arrays in js are objects and not arrays in particular
let marks = [100,50,"Rohit",80,40];  //arrays are mutable,but for strings - we can't change Rohit-Rogit(for eg)
console.log(marks);
console.log(marks.length)
console.log(marks[2])
console.log(typeof marks)
marks[1] = 90;
console.log(marks)
//values can also be inserted like this -
//push:insert element at end
marks.push("Hello");
marks.push(10);
console.log(marks)

//pop operation:delete elements from end
marks.pop();
console.log(marks);
marks.pop();
console.log(marks)

//to add elements in the beginning of the array -
marks.unshift(10);
console.log("Added:",marks)
marks.unshift(30)  // new values are added towards left - first I added 10 then 30. O/P- 30,10,100 ...(remaining numbers)
console.log(marks)

//deleting elements
marks.shift();
console.log("Deleted:",marks) //30 got deleted
//Though we have learnt unshift and shift operations,but we are advised not to use it and it degrades system performance

let arr = [10,20,30,40,50];
for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
}

//for of loop - prints the array object
for(let num of arr){
    console.log("For of:",num);
}

let arr2 = [10,30,50,90,11];
//values get copied in primitive data types,whereas in non-primitive the address(reference) of the value gets copied
let arr3 = arr2;  //this will change values to both the arrays as it is copying by reference, changes are made to that one address only to which both are pointing to
arr3.push(80);
console.log("Printing:",arr2);


//slicing in array - doesn't affect original array
const a = [10,30,50,90,11];
console.log("Sliced array:",a.slice(2,4));
console.log("After slicing:",a)

//splicing in array - affects original array
console.log("Spliced array:",a.splice(1,4));
const arr4 = a.splice(1,3,"Rohit",19);  //inclusive of the last index --> remove 30,50,90 add Rohit,11 instead
console.log("Array 4 is:",arr4)

console.log(a) // prints [10,11] as splice makes changes to the original array splicing out 30,50 and 90

//merging of arrays
const val1 = [12,25,36,98,47];
const val2 = ["Rohit",11,true];
const val3 = [90,4,false];
const val4 = val1.concat(val2,val3);
console.log("The merged array is:",val4);
const val5 = [val1,val2,val3];
console.log("Check if merged:",val5)

//spread operator - is used for obtaining each array elements as individual items

const chk = [...val1,...val2,...val3]; 
console.log("spread:",chk)
const names = ["Alice","Henry","Bob","Charlie","Alfred","Thomspon","Steve","Bob"];
console.log(names.indexOf("Bob"));  // always returns the first index of the element present in the string
console.log(names.lastIndexOf("Bob"));
// console.log("O/P",names.indexOf("Bob",1)); // doesn't work alike Java to find the nexxt occurrence of the string after a specified index

//to check if an element is present in the string or not
console.log(names.includes("Bob"));  //case sensitive - differentiates uppercase and lowercase

//sorting - only works as per ASCII values, doesn't work on numbers,sorts treating them as strings and characters only
names.sort(); //aseceding order - lexicographically as per ascii values
console.log("Sorted array is:",names);
names.reverse(); //prints the array in descending order - use sort() first then use reverse()
console.log("Reversed array:",names);

const b = [100,90,30,20,85];
b.sort();
console.log("Sorted array b:",b); //treats them as const b = ["100","90","30","20","85"]; where it checks ASCII values of characters from '0'-'9' which is 48-57

//now to solve this sorting problem with numbers,we make use of arrow function => in js
const c_arr = [10,40,31,70,5,11];
c_arr.sort((c,d)=>c-d);  // c,d not used anywhere in the code , still sorts array int in asc order
console.log("Sorted integers:",c_arr);

//comming to the working of this sort function-
/*
Step 1-
   c = 10
   d = 40 
   c - d = 10 - 40 = -30(-ve value so c comes first then d = 10,40)
Step 2-
   c = 40
   d = 31
   c - d = 40 - 31 = 9(+ve so d comes first then c = 31,40)
*/

//for descending order,we could either reverse the sorted array or implement arrow function using d-c
// const c_arr = [10,40,31,70,5,11];
// c_arr.sort((c,d)=>c-d);  
// console.log("Descending order sorting:",c_arr.reverse());

//   OR
const Arr = [10,40,31,70,5,11];
Arr.sort((c,d)=>d-c);  
console.log("DESC:",Arr);

//we can also have multi-dimensional arrays
const multi = [10,30,50,[40,90,[60,19,99],11],80];
console.log(multi[4]) //to access 40 - we write multi[3][0], for 60 - multi[3][2][0] , for 11 - multi[3][3] , for 80 - multi[4]

//flattening in array
const r = [10,30,50,[40,90,[60,19,99],11],80]; //use r.flat[2] to flatten the entire array
const new_r = r.flat(); //it flats upto one level by default,whereas if we want to flatten the entire array,we make use of levels in flat(2) for eg
console.log(new_r);

//now if we don't know how many levels are present in the array, we make use of Infinity parameter. It flattens the entire array
const ar = [10,30,50,[40,90,[60,19,99],11],80]; //use r.flat[2] to flatten the entire array
const new_ar = ar.flat(Infinity);
console.log("O/P:",new_ar);

const alph = [10,309,"Rohit",9.3,true];
alph.name = "Mohan";
console.log(alph)