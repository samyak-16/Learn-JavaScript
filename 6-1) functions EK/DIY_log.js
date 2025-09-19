// let print = {
//     log : function(...rest){
//         for (const i of rest) {
//             console.log(i)
//         }
         
//         } 
//     }

// print.log("hello world ","randikoban",5,"subratMuji")



let print = {
    log: function (...rest) {
        let output = '';
        for (const i of rest) {
            output += i + ' '; // Concatenate arguments with a space
        }
        console.log(output.trim()); // Remove trailing space and log
    }
};

print.log("hello world", "randikoban", 5, "subratMuji");
