const prompt = require('prompt-sync')();

const CONTRASENYA = "SMX2026";
let contrasenya;

while (true) {
    contrasenya = prompt("Introdueix la contrasenya: ");
    console.log("COntrasenya incorrecta");
    if (contrasenya == "SMX2026") {
        console.log("Acces autoritzat!")
        break;
    }
}