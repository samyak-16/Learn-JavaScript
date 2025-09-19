`When used with an object, the loop iterates over the keys.
When used with an array, it iterates over the indices (not the values directly).`

arr = ["Samyak","Raj","Subedi"]; 
for( let index in arr){
    console.log(index);
    
}

 let obj = {
    sam:"hellooooooo",
    age:16,
    gay:"No"

}

for( let keys in obj){
    console.log( keys)
    console.log( keys + ':' + obj[keys]); // Can be used in ascessing the values too 
    
}

` USe case in nested  onjects `
let nested = {
    sam:"hellooooooo",
    age:16,
    gay:"No",
    hello:{
       lat:100,
       long:200 
    }
}
console.log(typeof(nested));


for(const keys in nested){

    let value = nested[keys]

if(typeof value === "object"){
    for ( const key in value){
        console.log(value[key]);
    }
}
else console.log(keys);

} 
