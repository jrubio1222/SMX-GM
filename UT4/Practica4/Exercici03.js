const prompt = require('prompt-sync')();

let positius = 0;
let negatius = 0;
let zeros = 0;

for (let i = 1; i <=10; i++) {
    let num = Number(prompt("Introdueix un numero: "));
    if (num == 0) {
        zeros++;
    } else if (num > 0) {
        positius++;
    } else {
        negatius++;
    }
}
console.log(positius);
console.log(negatius);
console.log(zeros);