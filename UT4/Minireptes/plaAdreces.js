const prompt = require("prompt-sync")();

console.log("=== PLAN DE DIRECCIONAMIENTO · NETLLEVANT ===");

let tercerOcteto;
let numAulas;
let equiposAula;
let nombreAula;
let fila = "";

do {
    tercerOcteto = Number(prompt("Tercer octeto de la red (192.168.x.0): "));
    if (Number.isInteger(tercerOcteto) && tercerOcteto > 0 && tercerOcteto < 255) break;
    console.log("Octeto introducido incorrecto.");
} while (true);

console.log(`Red: 192.168.${tercerOcteto}.0/24 · Router: 192.168.${tercerOcteto}.1`);

do {
    numAulas = Number(prompt("Numero de aulas (1-4): "));
    if (Number.isInteger(numAulas) && numAulas >= 1 && numAulas <= 4) break;
    console.log("Numero introducido incorrecto.");
} while (true);

do {
    equiposAula = Number(prompt("Numero de equipos por aula (1-30): "));
    if (Number.isInteger(equiposAula) && equiposAula >= 1 && equiposAula <= 30) break;
    console.log("Numero introducido incorrecto.");
} while (true);

console.log("");

for (let i = 1; i <= numAulas; i++) {
    if (i == 1) {
        nombreAula = "Redes";
    } else if (i == 2) {
        nombreAula = "Sistemas";
    } else if (i == 3) {
        nombreAula = "Programacion";
    } else if (i == 4) {
        nombreAula = "Taller";
    }

    console.log(`--- Aula ${i} · ${nombreAula} ---`);
    console.log(`Impresora --> 192.168.${tercerOcteto}.${50 * i}`);

    for (let j = 1; j <= equiposAula; j++) {
        console.log(`A${i}-PC${j} --> 192.168.${tercerOcteto}.${50 * i + j}`);
    }

    console.log("Distribucion:");
    for (let n = 1; n <= equiposAula; n++) {
        fila = fila + `[${n}]`;
        if (n % 5 == 0 || n == equiposAula) {
            console.log(fila);
            fila = "";
        }
    }
    console.log("");
}