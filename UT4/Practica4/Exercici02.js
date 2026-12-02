const prompt = require('prompt-sync')();

let num = Number(prompt("Possa'm un numero enter possitiu: "));

for (let i = 1; i <= 10; i++) {
    console.log(num * i);
}