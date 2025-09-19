// ! Event Listener on Multiple Elements

//! Create a list of items (<ul> with multiple <li> elements). Add an event listener to each <li> so that when an item is clicked, the background color of that item changes to red.

let List  = document.querySelectorAll('#my-list li');
console.log(List);



for (const item of List) {

    function changeBg() {
        item.style.backgroundColor = "red";
    }
    item.addEventListener("click",changeBg)
}

