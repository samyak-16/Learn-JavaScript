let student = {
    name: "sam",
    age : 16 ,
    adderess:"Biratnagar",
    Country:"Nepal"
 }


 const {name , ...otherdetails} = student;

 console.log(name);
 console.log(otherdetails);
 