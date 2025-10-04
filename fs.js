const fs = require("fs");
fs.writeFileSync("myfile.txt", "Hello fs");
fs.appendFileSync("myfile.txt", "hello murad, how are you?");
const data = fs.readFileSync("myfile.txt");
// console.log(data.toString());


// asynchronous --
fs.readFile("myfile.txt", (err, data) =>{
    console.log(data.toString());
})
console.log("Hello");