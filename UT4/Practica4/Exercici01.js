const prompt = require('prompt-sync')();

let num = Number(prompt(`Dona'm un numero enter positiu: `));

for (num; num >= 0; num--) {
    console.log(num);
}
console.log("La classe comença ara!");