let arrays = [ 1 , 4 , 2 , 3 , 5 , 6 ]


// function add(array) {

//     return array.reduce((a,b) => a+b)
    
// }

// result = add(arrays)
// console.log(result);

function add(array) {
let sum = 0 ; 
for (let index = 0; index < array.length; index++) {
    sum += array[index] ;
    
}
return sum ; 
    
}

result = add(arrays);
console.log(result);

function name(params) {
    
}



