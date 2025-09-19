function outer(a,b){

    console.log(a+b);
     return function inner(c,d){
            console.log(c+d);
            
    }
    
}

outer(1,2)(2,3)  