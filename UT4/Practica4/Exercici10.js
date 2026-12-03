const prompt = require('prompt-sync')();

let intent = 0;
let contrasenya;

while (intent < 5) {
    intent++;
    console.log(`Intent ${intent} de 5`);
    contrasenya = prompt("Introdueix la contrasenya: ");
    if (contrasenya == "LLEVANT") {
        console.log("Acces autoritzat!");
        break;
    } else {
        console.log("Acces bloquejat");
    }
}