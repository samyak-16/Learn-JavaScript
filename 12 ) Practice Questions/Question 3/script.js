// ! Toggle Visibility

//! Create a button that toggles the visibility of a div with the class content. Initially, the content should be visible. When clicked, the button should hide it, and when clicked again, it should be shown.

button = document.getElementById("butt");
image = document.querySelector(".content");
console.log(button);
console.log(image);



function hide() {
if (image.style.visibility ==  "hidden") {
    button.textContent = "Hide Image "
    image.style.visibility=  "visible";
    console.log("Image Shown");
    
}  


else{
button.textContent = "Show Image"
image.style.visibility=  "hidden";
console.log("Image Hidden");



}
}

button.addEventListener("click",hide);



