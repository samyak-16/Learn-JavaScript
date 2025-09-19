let value = "Value";

function fuckYou(){
    console.log("FUck you bitchhhhhh");

    
}

function add(a,b){
    console.log(a+b);
}

const student = {name : "SAmyak Raj Subedi",
crush :  "Samriddhi Mishra "
}

function greet(name){
    console.log(`Hey ${name} , can i fuck you ?? `);
    
}



// Named Export ----> Here we can add more than one module at once ,  but we need to import with the same name as the name of the module . 
export{value,fuckYou,add,student};



// Default module ---> Here we can add only the main module (That  means only 1 module ) in a single file , and can use any  name directly while importing . 


export default greet ; 