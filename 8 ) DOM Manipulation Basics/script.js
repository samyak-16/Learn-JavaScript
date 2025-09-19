// let apple = "Apple"
// var banana = "Banana"

// function add(a,b,c){

// }
//  document.body.bgColor = "green";
 
// Selecting elementes by tag name : 

// const Heading1 = document.getElementsByTagName("h1")[0];
// Heading1.innerHTML = "<p> HEyyy mother fuckers </p>" ; // Here we can add html code and manupulate it 
// Heading1.innerText = "FUCK OFF" // BUt here we cant add or manupulate htlm codes :)


//  `Selecting elements by IDs` 
`ID only returns the firsts value , it wont return return group cause ID are only given to one elemnt `

const head = document.getElementById("fuckoff");
head.innerText = "Hey what is your nmame hmm?? "
console.log(head);

// Selecting elements by Class : ) 

 const clss = document.getElementsByClassName("right");
 console.log(clss);
 console.log(clss[1]);



// Query Selector 


const v = document.querySelector(".right"); // It only returns the first element of the querry  ;) 
const z  = document.querySelectorAll(".right");// It returns all the elements according of the querry ; 

console.log(v);
console.log(z);

// For complex  senario : 


// const complex   = document.querySelectorAll("#main-div > p "); ---> This cant be used 
const complex   = document.querySelector("#main-div > p ");
// We cant use querryselector all cause we can apply style on node list : 
console.log(complex);
// complex.style = "color:red";
// console.log("Checking"); 
// complex.setAttribute("style","color:red"); 
complex.removeAttribute("style");
complex.title = "Fuck Off "


// Append Function in js : DOM Manipulation 


const newHeading = document.createElement("h2");
newHeading.innerText= "Omg I was added by using JavaScript"


// Now i got added but where ? Till when we dont give position where to add the h2 tag it wont add , So lets add it  :) 

complex.append("Okay","HEllowfuckers"); // Takes both string and nodes ;
// complex.appendChild(newHeading);

complex.append("Fuckerrr",newHeading )

complex.style.backgroundColor = "Red"
complex.style.color = "green"

