// Use case of recursive function:
`
complex;
1*2*3*4*5*6
Fibonacci
Tower of Hannoi
Data Structure 
`

//Factorial

function Factorial(n){

    if (n===0){
        return 1 ; 

        }    else {

        return(n*Factorial(n-1));
        // 5*4*3*2*1*1 ; call stack -- holding value :  
    }
    } 

    console.log(Factorial(5))


  
