const newElement = document.createElement("h2");
// console.log((newElement));
newElement.textContent = "Strike is coming";
newElement.id = "second";
console.log(newElement);
const element = document.getElementById("first");
element.after(newElement);  //we can also use before function

const newElement2 = document.createElement("h3");
newElement2.textContent = "Winter is coming";
newElement2.style.backgroundColor = "yellow";
newElement2.style.fontSize = "30px";
newElement2.setAttribute("hello","ji");
newElement2.id = "third";
// newElement2.className = "diwali";
// newElement2.className += " holi";

//better approach for the above problem is to use classList property-
const list = document.createElement("li");
list.textContent = "Milk";
const list2 = document.createElement("li");
list2.textContent = "Cake";
const list3 = document.createElement("li");
list3.textContent = "Halwa";
const underElement = document.getElementById("listing");
underElement.append(list);
underElement.append(list2);
underElement.prepend(list3);
newElement2.classList.add("diwali");
newElement2.classList.add("holi");
newElement2.classList.remove("holi");

newElement.style.backgroundColor = "pink";
newElement2.style.fontSize = "40px";
element.before(newElement2);
console.log(newElement2);