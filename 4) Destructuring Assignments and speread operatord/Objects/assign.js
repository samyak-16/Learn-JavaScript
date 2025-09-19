let student = {
    name: "sam",
    age : 16 ,
    adderess:"Biratnagar",
    Country:"Nepal"
 }

 // Normal assiging value in another object : , we use : - 
// NOrmal Jindagi
let a =  Object.assign({},student);

// console.log(a);

//Mentos Jindagi 

let b = {...student};
console.log(b);

b.samyak = "muji" ;
console.log(b)



