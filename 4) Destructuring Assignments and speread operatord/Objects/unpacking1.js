let student = {
   name: "sam"
   ,
   age : 16 
}

// const {name,age,pussy="pink"} = student;
// console.log(name,age,pussy);

//As in array we can wven use our own nick-name for the keys in object as : -
const {name:RandiKoNam,age:RandiKoUmer,pussy:Putti="pink"} = student; // name and orginal keys wont work , we need to use the alais to extract information :)



console.log(RandiKoNam,RandiKoUmer,Putti);


