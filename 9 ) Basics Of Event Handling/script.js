// console.log(document.body);
// ! Acessing all thge elements present in the DOM with the help of JS


// ** 1)  hero-selector
const a =document.getElementById("hero-selector")

console.log(a);


const b = document.getElementsByClassName("container"); 
console.log(b);
console.log(b[0]);


//** Directly using querry Selector for  this   */


const s = document.querySelectorAll("#hero-selector > .container");
console.log(s[0]);

// ** gETTING deep inside ;

const y = document.querySelectorAll("#hero-selector > .container > h1");
console.log(y[0])

//! This .text content is used to extract text from the tag : 


console.log(y[0].textContent)

//! More deeper : 
//? First method : 
let z  = document.querySelectorAll(".para")
console.log(z[3]);

//? Second method 
let d  = document.querySelectorAll(" .text-container >  .para")
console.log(d[2]);

//? Third method 

let c  = document.querySelectorAll("p")
console.log(c);
console.log(c[4]);





