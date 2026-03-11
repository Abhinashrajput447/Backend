import figlet from "figlet";

async function doStuff() {
    const text = await figlet.text("Abhiansh Varsha!!");
    console.log(text);

}

doStuff();

// const figlet = require("figlet");

// figlet("Hello World!", function(err, data) {
//     if(err) {
//         console.log("Someting went wrong...");
//         console.dir(err);
//         return;
//     }
//     console.log(data);
// });