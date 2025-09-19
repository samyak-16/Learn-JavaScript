// let arr = [1,2,3,4];

// let new_array = arr.reduce((a,b)=>a+b);
// console.log(new_array);



// for (let index = 0; index < array.length; index++) {
//     const element = array[index];
    
// }

function workingDays(days) {
    // your code here
    let holiday_counter = 0 
    for (let i = 0; i < days.length; i++) {
      if (days[i] === "Saturday"||days[i] ==="Sunday"){

        // console.log("Chalraha hai");
        
        holiday_counter+=1 ; 
      }
   
  }
return ( days.length - holiday_counter )

}
console.log(workingDays(["Saturday","Sunday"]));
  