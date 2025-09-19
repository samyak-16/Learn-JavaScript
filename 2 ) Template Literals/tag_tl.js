const first_name = "Samyak"
const middle_name = "Raj"
const last_name = "Subedi"


let data = tag`My first name is ${first_name} , Middle name  is  ${middle_name} and  last name is ${last_name}`


function tag(strings,exp1,exp2,exp3) {
    console.log(strings);
    console.log(exp1);
    console.log(exp2);
    console.log(exp3);
    return "hello";    
    
}
console.log(data);// resuls undefined  
