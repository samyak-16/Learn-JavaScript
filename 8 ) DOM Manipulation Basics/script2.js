// console.log(window);
// window.alert("Hello What Is Yout name ? " ) ;
// window.confirm("Fuck YOU ?? ")

// let response =  window.confirm("DO you really wanna exit ? ")

// OR 

// let response =  confirm("DO you really wanna exit ? ")

// let value  = prompt("Enter your IP Address",123) // Default Value  is 123 . 


 const div = document.getElementById("main-div");
 console.log(div); 


 // !  Used to findout attributes which starts with data- 

`To add new dataset attribute`


div.dataset.newData = "New Information"
//  <div data-new-data = "New Information  ">
 
 
console.log(div.dataset);


` Case for  multiple class Selection using JS  `


// ! Finding the list of the Class of a  selectred element :

 console.log(div.classList);

// ! Now adding a class in the selected element using DOm manipulation :) 

div.classList.add("H1")

console.log(div.classList);

// ! Deleting a  selected class of a element using JS  

div.classList.remove("sam")


console.log(div.classList); 

//! The classList.toggle() method is used to add or remove a class from an element. If the class is already present, it will be removed. If the class is not present, it will be added.

//todo Even we can add the value as Boolean after the name of the class : 

div.classList.toggle("hello", true)


console.log(div.classList);
//! Text Formating in js