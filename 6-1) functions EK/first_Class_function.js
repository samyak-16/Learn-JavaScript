// First Class Function => Higher order function 


// function add(a,b){
//     return a + b ;}

// function sub(a,b){
//     return a + b ;
// }
// function operation(a,b,fn){
//     console.log(fn(a,b));    
// }


// operation(1,2,add)


// let number = [ 1,2,3];
// const square =  function(){
//     let result = []
//     for(let v of number){
//         result.push(v*v);
//     }
//     return result ;
// }

//  const cube =  function(){
//     let result = []
//     for(let v of number){
//         result.push(v*v*v);
//     }
//     return result ;
// }


// const square_root =  function(){
//     let result = []
//     for(let v of number){
//         result.push(Math.sqrt(v));
//     }
//     return result ;
// }


// console.log(square());

// console.log(cube());

// console.log(square_root());



// const square= (v)=> v*v;
// const cube= (v)=> v*v*v;
// const square_root= (v)=> Math.sqrt(v);

 
// let number = [ 1,2,3];
// const calculate =  function(a){
//     let result = []
//     for(let v of number){
//         result.push(a(v));
//     }
//     return result ;}

//    console.log(calculate(square));
//    console.log(calculate(cube));
//    console.log(calculate(square_root)); 




// let number = [ 1,2,3];
 
// square = (a)=> Math.pow(a,2) ; 
// cube = (a)=> Math.pow(a,3) ; 
// square_root = (a)=> Math.pow(a,1/2) ; 


// function calculate(x){
//     const result  = []

//     for(let i of number ){
//         result.push(x(i));
//     }
//     return result ;
// }


// console.log(calculate(square));
