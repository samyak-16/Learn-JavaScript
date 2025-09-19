//! When the button is clicked we will change the visiblity of the image of the webpage 

//** Image Hide and Show  */


const bllur = document.querySelector("#blur");
const unBlur = document.querySelector("#unBlur");
const img = document.getElementById("blurImg")

console.log(img);
console.log(bllur);
console.log(unBlur);


function blurIt() {
    img.classList.add("blurred-image")
}

function unblur(){
    img.classList.remove("blurred-image");

}

bllur.addEventListener("click",blurIt)
unBlur.addEventListener("click",unblur)

// blurImg
