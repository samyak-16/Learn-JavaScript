let student = {
    name1: "sam"
    ,
    age : 16 ,
    sam : {

        name: 10,
        age:20
    }
 }

const {name1 , age , sam :{name:nestedName}}=student;

console.log(name1,age, nestedName);
