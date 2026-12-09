const prompt = require('prompt-sync')();
const min = 3;
const max = 10;

let vegades;

console.log("=== MONITOR DE CONNEXIÓ · NETLLEVANT ===");

do {
    mesures = Number(prompt("Quantes mesures vols fer (3-10)? "));
    if (mesures >= min && mesures <= max) {
        break;
    } else {
        console.log("Has d'introduir un numero entre 3 i 10");
    }
} while (true)

let mesuraping = 0;
let numfallos = 0;
let paquetsenviats = 0;
let paquetsrebuts = 0;
let paquetsperduts = 0;
let pingmin = 0;
let pingmax = 0;
let sumapings = 0;
let hastag = "";
let pinghastag = 0;

for (let mesuresfetes = 1; mesuresfetes <= mesures; mesuresfetes++) {
    while (true) {
        let ping = Number(prompt(`Introdueix el ping de la mesura ${mesuresfetes} (ms, 0 = perdut): `));
        if (ping >= 0) {
            if (ping == 0) {
                numfallos++;
                paquetsenviats++;
                paquetsperduts++;
                break;
            } else {
                if (ping < pingmin || pingmin == 0){
                    pingmin = ping;
                }
                if (ping > pingmax || pingmax == 0) {
                    pingmax = ping;
                }
                numfallos = 0;
                paquetsenviats++;
                paquetsrebuts++;
                sumapings = sumapings + ping;
                if (ping >= 10) {
                    pinghastag = ping / 10;
                    for (let ms = 0; ms < Math.floor(pinghastag).toFixed(0); ms++) {
                     hastag = String(hastag) + "#"
                    }
                }
                console.log(`Mesura 1:${hastag} ${ping} ms`)
                hastag = "";
                break;
            }
        } else {
            console.log("El ping no pot ser negatiu");
        }
    }
    if (numfallos == 3) {
        break;
    } else {
        continue;
    }
}
let pingmitja = sumapings / paquetsrebuts;
let percentatgeperduts = paquetsperduts * 100 / paquetsenviats;
let qualitat;
if (sumapings == 0) {
    qualitat = "Sense connexió";
} else if (percentatgeperduts > 20) {
    qualitat = "Inestable";
} else if (pingmitja < 50) {
    qualitat = "Bona";
} else if (pingmitja < 150) {
    qualitat = "Acceptable";
} else {
    qualitat = "Dolenta";
}


console.log("")
console.log("--- RESULTATS ---")
if (numfallos == 3) {
    console.log("Prova aturada: 3 paquets perduts seguits.");
}
console.log(`Paquets enviats: ${paquetsenviats}`);
console.log(`Paquets rebuts: ${paquetsrebuts}`);
console.log(`Paquets perduts: ${paquetsperduts} (${percentatgeperduts}%)`);
if (sumapings != 0) {
    console.log(`Ping mínim: ${pingmin}`);
    console.log(`Ping màxim: ${pingmax}`);
    console.log(`Ping mitja: ${pingmitja}`);
}
console.log(`Qualitat: ${qualitat}`);