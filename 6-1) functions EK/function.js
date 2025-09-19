//Creating function by wrapper method : 


// let add = new Function("a", "b", "console.log(a + b); return a + b;"); //  using backtick`` for writing multiline body : 
let add = new Function("a", "b", `console.log(a + b); 
    
    
return a + b;`);

let a = add(1, 2);
 console.log(a);                                  
 
 


