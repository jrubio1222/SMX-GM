const prompt = require('prompt-sync')();

let nombrenotes = 0;
let sumatotalnotes = 0;
while (true) {
    let nota = Number(prompt("Indrodueix una nota (-1 per acabar): "));
    if (nota == -1) {
        break;
    } else {
        nombrenotes++;
        sumatotalnotes = sumatotalnotes + nota;
    }
}

console.log(`Nombre de notes: ${nombrenotes}`);
console.log(`Suma total: ${sumatotalnotes}`);
console.log(`Mitjana: ${sumatotalnotes / nombrenotes}`);