 function greet(name,callback){
    console.log(`Hello ${name} how are you ??`);
   callback() 
 }

 function hello(){
    console.log("Teri ma ki chut bhosadeke ");
    
 }


 greet("Samyak",hello)


