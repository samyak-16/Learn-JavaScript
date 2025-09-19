// ! In this example we will use the concept of z-index to show stacking of images.
let currentTopimage = "img1" ; 

 function  myfunction(Element_id){

    let currentElement = document.getElementById(currentTopimage).style;
    let newImage = document.getElementById(Element_id).style;
    currentElement.zIndex = 0 ;
    newImage.zIndex = 1 ;
    console.log(`Element = ${Element_id} zIndex  = ${newImage.zIndex}`);
    currentTopimage = Element_id ;
     

}

                 