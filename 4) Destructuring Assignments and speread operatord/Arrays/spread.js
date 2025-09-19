// let data = ["My","Name","Is","Samyak","Raj","Subedi"]

// const  [word1,...baki]=data;
// console.log(baki);

// const arr = [1, 2, 3];
// const newArr = ["samyak",...arr];
// console.log(newArr); // Output: [1, 2, 3]

const arr = [1, 2, 3, 4];
const [first, second, ...rest] = arr;
console.log(first, second, rest); // Output: 1 2 [3, 4] 


