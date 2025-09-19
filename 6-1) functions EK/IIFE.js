 //Immediatly Invoke Function Expression 



 // Here this is a normal function which runs when we call it : ) 
// function dot(){
//     console.log("dot");
    
// }

// dot()
(function() {
    console.log("Hello! I ran immediately!");
  })();


const result = (function(a,b){
    console.log("I am inside the private function which runs immediately ");
    return a+b ;   
})(5,10);

console.log(result);
  