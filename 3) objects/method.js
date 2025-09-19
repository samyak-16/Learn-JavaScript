let obj = {
    name:"Biratnagar",
    shape : "Hello World"
}
// console.log(Object.keys(obj))
// console.log(Object.entries(obj))

let a  = { 
next:"HEllow sexy girl ",
name: "Get Replaced " // Since we have the same key as name in the assigned object , the old  key will override the new key :0:) 
}

// Object.assign(a,obj);
// console.log(a);
// shortcut and more simple ?

let c = Object.assign({},a)
console.log(c);

