//! When the button is over the div , we will show somme text , if the mouse is outside the div , we will be showing different content . 

 const div = document.querySelector("#project3")
 console.log(div);
 div.style.height = "100px";
div.style.backgroundColor = "aqua";
div.style.color = "red";
// div.innerHTML = "<b> Fuck You </b>"
div.innerText =  ""
div.style.fontSize = "50px" 

function content1() {
    div.innerText =  "The Pointer is inside the  Element " 
 
    console.log("mouse over ");
}

function content2() {
    div.innerText =  "The Pointer is outside the  Element "
    console.log("mouse out  ");    
}
div.addEventListener("mouseover",content1)
div.addEventListener("mouseout", content2)