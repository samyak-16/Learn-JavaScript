//Create and Append Elements

// Create a function that dynamically adds a new list item to an existing list (<ul>) when a button is clicked. The new list item should contain the text "New Item".



// const button = document.querySelector(".prompt");
// const list = document.getElementById("List");
// console.log(list);

// console.dir(button);
// button.addEventListener("click",promptt);
// let Permanent_response = [] ; 
// function loop(){

//     list.innerHTML = " " ;
//     for (const items of Permanent_response) {
        
//         list.innerHTML += ` <li>  ${items} </li>`
//     }    

//     alert("  aandi mandi shandi bhaneko kura garenash vane tero ..  ")
// }

// function promptt() {

//     let response = prompt("What do you wanna add in the list ? ")
//     console.log(response);
//     Permanent_response.push(response);
//     console.log("appended"); 
//     loop()
// }



// Chatgpt generated code : 


const button = document.querySelector(".prompt");
const list = document.getElementById("List");
console.log(list);

console.dir(button);
button.addEventListener("click", promptt);
let Permanent_response = []; 

function loop() {
    list.innerHTML = ""; // Clear the list first
    for (const items of Permanent_response) {
        list.innerHTML += `<li>${items}</li>`;
    }
    // Use setTimeout to delay the alert so the list is rendered first
    setTimeout(() => {
        alert("aandi mandi shandi bhaneko kura garenash vane tero ..");
    }, 0);
}

function promptt() {
    let response = prompt("What do you wanna add in the list?");
    console.log(response);
    Permanent_response.push(response);
    console.log("appended"); 
    loop();
}





