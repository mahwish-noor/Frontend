// lec-6
// notion.so/Lecture-06-String-and-Date-27e3a78e0e22803ca796f1eef30bc86b?source=copy_link

//strings are immutable
const str1 = "Rohit"; // str1 and str2 if written in 2 lines separately, causes error while str3 doesn't which is in `backticks`
const str2 = 'Rohit Negi';
const str3 = `Strike is 
coming soon`;   //standard way of writing
console.log(str1,str2,str3);

//to print the value of a variable
const day = 18;
const str4 = `Strike is coming on ${day}`;
console.log(str4);

//to print length of the string
const str = `Hello Coder Army Coder`;
console.log(str.length);
console.log(str[0]);
str[2]="5"; //strings are immutable
console.log(str)

//convert to uppercase
console.log(str.toUpperCase())
console.log(str)
console.log(str.indexOf('cod'));
console.log(str.lastIndexOf('Cod'));
console.log(str.includes('Cod'));

//slice
console.log(str.slice(2,7)); //exclusive of the last index
console.log(str.slice(3));
console.log(str.slice(-5,-2));
console.log("Substring:",str.substring(2,5)); //slice and substring function works similar,just that we cannot include -ve index in substring

const a = "Rohit";
const b = "Negi";
console.log(a+" "+b); //string concatenation
console.log(24+" Rohit "+10);
console.log(24+30+"Rohit");
console.log(str.replace("ode","iam")); //replaces first position of the found substring in the str,even if repititively found
//to replace in the entire string, we use replaceAll()
console.log(str.replaceAll("ode","iam"));

//trim function
/* we have 2 functions trimStart() and trimEnd() to remove whitespaces from beginning and end of the string*/
const user = " Rohit Negi ";
console.log(user.trim());
console.log(user.trimEnd());

//split function
const name = "Rohit,Mohit,Suraj,Rohan,Anjali";
console.log(name.split(","));

const now = new Date();
console.log(now);
console.log(now.toString());     //GMT format
console.log(now.toISOString());  //UTC format
console.log(now.toLocaleString()); //Local time format
console.log(now.getDay());
console.log(now.getDate());
console.log(now.getFullYear());
console.log("Month:",now.getMonth()); //month counting starts from 0,so May is the 4th from the list
console.log(now.getSeconds()); // H  M   S   Msecs
const now2 = new Date(2025, 8, 20, 8, 25, 16, 125); //year month  date(day)
console.log(now2.toString()) //due to inconsistency in data, they are working on temporal in js- working on it so that indexing 0 gets solved


//Another way of creating a date-
const now3 = Date.now(); //prints date in Msecs
const dates = new Date(1778696694629); //this paramter is the generated output from the next line that is commented below
const dates2 = new Date(0); //thursday 1 January, 1970 - this msec starts from then
console.log("Dates2's value:",dates2);
// console.log(now3);
console.log(dates.toString());

//Timestamp
const nowtime = Date.now();
const dates3 = new Date(now);
console.log(nowtime)