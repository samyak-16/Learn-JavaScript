let peopleList = [ 

    {
        name: "Kanchan",
        age : 2,
        gender : "F"
    },

    {
        name: "Samyak",
        age : 95,
        gender : "H"
    },
    {
        name: "Samyak",
        age : 99,
        gender : "H"
    },
    {
        name: "Samyak",
        age : 51,
        gender : "H"
    },

    {
        name: "Kanchan",
        age : 41,
        gender : "F"
    }

]

//!  Chaining in Higher Order Functions : 

let newList = peopleList.filter((people) => people.age >= 18 )
.sort((a,b)=> b.age - a.age )
.map((v) =>  {
 document.body.innerHTML +=  `<li>  ${v.name} is ${v.age} years old . SO , ${v.gender == "F" ?  "She" : "He "} can vote.   </li>`

})
console.log(newList);
 