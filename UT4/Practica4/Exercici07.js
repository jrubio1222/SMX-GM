const prompt = require('prompt-sync')();

let opcio = 0;
do {
    console.log("===== NETLLEVANT =====");
    console.log("1. Consultar ordinadors");
    console.log("2. Consultar periferics");
    console.log("3. Consultar serveis tecnics");
    console.log("0. Sortir");
    opcio = Number(prompt("Que vols fer? "));
if (opcio == 1) {
    console.log("Has seleccionar ordinadors.");
}
if (opcio == 2) {
    console.log("Has seleccionar periferics.");
}
if (opcio == 3) {
    console.log("Has seleccionar serveis tecnics.");
}
if (opcio == 0) {
    console.log("Gracies per visitar NETLLEVANT!");
    break;
}
if (opcio < 0 || opcio > 3) {
    console.log("Opcio no valida");
}
} while(opcio != 0 || opcio != 1 || opcio != 2 || opcio != 3);