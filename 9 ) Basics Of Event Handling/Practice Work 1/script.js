//! Changing Background when clicking a button : ) 

const Change = document.getElementById("changeBg");
const Remove = document.getElementById("removeBg");
const color  = ["red","green","blue","cyan","tomato","yellow"];

function getRandomInt() {
    return Math.floor(Math.random() * 7);
}





function changeBg() {
    let a = getRandomInt()
        const bg = document.documentElement;
        bg.style.backgroundColor = color[a]
}


function change() {
    const bg = document.documentElement;
    bg.style.backgroundColor = "white"
}


Change.addEventListener("click",changeBg);
Remove.addEventListener("click",change);

// Example usage:
console.log(getRandomInt()); // Outputs a random number between 0 and 6