//! Change Text Content

//! Create a button that, when clicked, changes the text of a paragraph with the id text. The initial text should be "Hello, World!" and change to "Text has been changed!" when the button is clicked.



const button = document.getElementById("button1");
const paragraph =document.getElementById("text")
console.log(button);
console.log(paragraph);


function replace() {

    if (paragraph.innerText == "Text has been changed!") {
        paragraph.innerText = "Hello ,World"
        console.log("Text has been set to initial : ");
        
    }

    else {
        paragraph.innerText = "Text has been changed!" ; 
        console.log("Text has been changed to new : ");
    }
    
    
}

button.addEventListener("click",replace)
