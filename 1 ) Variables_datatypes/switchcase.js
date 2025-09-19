//  9, 10 , 11 , 12

// 14 , 15 , 16 ,  17

// Syntax of switch case :

// switch(Experession){

//     case 1 : --
//     case 2 : --
//     case 3 : --
// }

// let variable = "5";

// function totalStars(starLevels) {
//   let total_stars = 0;
//   for (let i = 0; i < starLevels.length; i++) {
//     const element = starLevels[i];
//     for (let j = 0; j < element.length; j++) {
//       const nested_element = element[j];
//       total_stars += nested_element.length;
//     }
//   }
//   return total_stars;
// }

// console.log(
//   totalStars([
//     ["*", "*"],
//     ["*", "*"],
//     ["*", "*"],
//   ])
// );

// function shinyDiamondRug(n) {
//     if(n===1){
//       return "*" ;
//   }
//   else{

//       let first_half = "";
//       for (let i = 1; i <= n; i++) {
//           let space = " ".repeat(n - i);

//           first_half += space + "*".repeat(2 * i - 1) + "\n";
//       }

//       for (let j = n - 1; j >= 1; j--) {
//           let space = " ".repeat(n - j);

//           if (j===1){
//               first_half += space + "*".repeat(2 * j - 1);
//           }
//           else{
//               first_half += space + "*".repeat(2 * j - 1) + "\n";
//           }
//       }
//       return first_half;
//   }
// }

// function shinyDiamondRug(n) {
//   let first_half = "";
//   for (let i = 1; i < n; i++) {
//     let space = " ".repeat(n - i);
//     first_half += space + "*".repeat(2 * i - 1) + "\n";
//   }
//      let second_half =  first_half.split('\n').reverse().join('\n')
//      let middle =  "*".repeat(2 * n - 1);
//   return first_half + middle + second_half;
// }

// console.log(shinyDiamondRug(5));

// let first_half = "Samyak";
// let second_half =  first_half.split('\n').reverse().join('\n')
// console.log(second_half);

// function invertedMountain(n) {
//   let pattern = "";
//   for (let index = n; index >= 1; index--) {
//     if (index === 1) {
//       pattern += "*".repeat(index);
//     } else {
//       pattern += "*".repeat(index) + "\n";
//     }
//   }
//   return pattern;
// }

// console.log(invertedMountain(4));

// let list = [];
// list.push("Hello sarmajiii ke betee")

// console.log(list);

// function addGuest(guestList, newGuest) {
//     // Add the newGuest to guestList and return the updated list
//       guestList.push(newGuest);
//     return guestList ;
// }

// console.log(addGuest(["Samyak","Raj","Subedi"],"Sharmaji"));

// let arrays = [ 1 , 100 , 250 , 1000 , 999 ]
// console.log(arrays.sort());

//Output :

// [  1 , 100 , 1000 , 250 , 999]

// function filterHealthy(foodList) {
//     // Remove unhealthy food and return updated list -> Burger
// for(let i = 0 ; i<foodList.length; i++){
//     if (foodList[i]==="Burger") {
//         foodList.splice(i,1);
//         i=i-1 ;
//     }
// }
// return foodList ;
// }

// console.log(
//     filterHealthy(["Burger","Apple","Apple","Burger","Banana","Burger", "Burger"]));

// let filter1 = ["Burger","Burger","Burger","Burger"]
// const filtered = filter1.filter((Element)=> Element!== "Burger");
// console.log(filtered);

// let filter1 = ["Apple","Banana","Kela","Burger"]
// for(let i = 0 ; i<filter1.length; i++){
//     if (filter1[i]==="Burger") {
//       filter1.splice(i,1)  ;

//     }}

// console.log(filter1);

// function findPhone(items) {

// }

// let items = ["Phone","Mobile","Apple"];
// return(items.indexOf("Phone"));

// function countBoxes(totalBars, barsPerBox) {
//   let count = 0;
//   for (let i = 0; i <= totalBars; i = i + barsPerBox) {
//     count += 1;
//   }
//   return count - 1;
// }
// console.log(countBoxes(17, 5));

// console.log(countBoxes(20, 4));

// let arrays = [1 , 2 , 3 , 4 , 5 , 6 ]

// console.log(arrays[0]);

// let check = '';
//  ;
// for(let i = 1 ; i<10; i++){
//     check += "*".repeat(i) + '\n' ;
// }

// console.log(check.trim());

function calculator(num1, num2, operator) {
  // first if condition check is for those cases where user will either not give operator or num1 or num2 as per requirements
  if (
    (operator !== "+" &&
      operator !== "-" &&
      operator !== "*" &&
      operator !== "/") ||
    (isNaN(num1) == true && isNaN(num2) == false) ||
    (isNaN(num1) == false && isNaN(num2) == true) ||
    (isNaN(num1) == true && isNaN(num2) == true)
  ) {
    // console.log("first if case mein humm hai");
    return "Invalid Operator entered by you.";
  } else if (operator == "/" && num2 == 0) {
    // console.log("else if mein ghus chuke where num2 == 0 and operator == /");
    // console.log("Cannot divide by zero");
    return "Cannot divide by zero";
  } else {
    // console.log("hum else case mein ghus chuke");

    // Perform basic arithmetic operations using switch case
    // write switch case to deal with arithmetic operations

    // no break statements are required, as I have used "return" statement.
    switch (operator) {
      case "+":
        return num1 + num2;
      case "-":
        return num1 - num2;
      case "*":
        return num1 * num2;
      case "/": {
        // console.log("hum division karne tak ghus chuke case mein ghus chuke");
        return num1 / num2;
      }
    }
  }
}

/* Yaha tak sorted hai..matlabh sahi hai... mera pehla if case mein galti hua hai, but that is not effecting the below things where the operators are either +,-,*,/
 */

// or the num1 and num2 are any numbers
// console.log("Addition : ", calculator(10, 5, "+"));
// write other console logs with different parameters

// console.log("Subtraction : ", calculator(10, 5, "-"));
// console.log("Multiplication : ", calculator(10, 5, "*"));
// console.log("Division : ", calculator(10, 5, "/"));

// console.log("Division : ", calculator(10, 0, "/"));
/* */

/* Neeche walein nahi chalenge toh no problem */
// console.log("Invalid Operator 1 : ", calculator(10, 5, "D"));

// console.log("Invalid Number 2 : ", calculator("D", 5, "+"));

// console.log("Invalid Number 3 : ", calculator(10, "D", "+"));

// console.log("Invalid Number 4 : ", calculator("D", "D", "+"));

// console.log("Invalid Number 5 : ", calculator(10, "D", "D"));

// console.log("Invalid Number 6 : ", calculator("D", "D", "D"));

// console.log("Invalid Number 7 : ", calculator(10, "D", "D"));

//   console.log("Invalid Number 8 : ", calculator("D", "D", "D"));

//   console.log("Invalid Number 9 : ", calculator(10, "D", "D"));

// You just need to implement the calculator function
function calculator(num1, num2, operator) {
  let operators = ["+", "-", "*", "/"];
  if (isNaN(num1) || isNaN(num2)) {
    return "Use numbers only for operations.";
  }
  if (!operators.includes(operator)) {
    return "Invalid operator entered.";
  }
  switch (operator) {
    case "+":
      return num1 + num2;
    case "-":
      return num1 - num2;
    case "*":
      return num1 * num2;
    case "/":
      return num2 === 0 ? "Cannot divide by zero" : num1 / num2;
    default:
      return "Something went wrong.";
  }
}

console.log(calculator(1, 5, "A"));
console.log(calculator(10, 2, "+"));
console.log(calculator(10, 0, "/"));
console.log(calculator("a", 5, "+"));
