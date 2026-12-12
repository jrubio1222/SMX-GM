const prompt = require('prompt-sync')();

let articulos = 0;
let importe = 0;
let opcion;
let entrada;

// Productos
let prod1 = "Raton"; let prec1 = 15;
let prod2 = "Teclado"; let prec2 = 25;
let prod3 = "Auriculares"; let prec3 = 40;
let prod4 = "Cable HDMI"; let prec4 = 8;
let prod5 = "Memoria USB"; let prec5 = 12;

do {
    console.log("\n=== CAIXA · NETLLEVANT ===");
    console.log("1. Anadir un producto");
    console.log("2. Ver el ticket");
    console.log("3. Vaciar el ticket");
    console.log("0. Sortir");
    
    entrada = prompt("Opcion: ");
    opcion = entrada === "" ? -1 : Number(entrada);

    let prodSeleccionado;
    let cantidad;

    console.log("");
    switch (opcion) {
        case 1:
            console.log("--- CATALOGO ---");
            for (let i = 1; i <= 5; i++) {
                switch (i) {
                    case 1: console.log(`1. ${prod1} · ${prec1} €`); break;
                    case 2: console.log(`2. ${prod2} · ${prec2} €`); break;
                    case 3: console.log(`3. ${prod3} · ${prec3} €`); break;
                    case 4: console.log(`4. ${prod4} · ${prec4} €`); break;
                    case 5: console.log(`5. ${prod5} · ${prec5} €`); break;
                }
            }
            
            while (true) {
                prodSeleccionado = Number(prompt("Introduce el codigo del producto: "));
                if (Number.isInteger(prodSeleccionado) && prodSeleccionado >= 1 && prodSeleccionado <= 5) break;
                console.log("Codigo no valido.");
            }
            
            while (true) {
                cantidad = Number(prompt("Introduce la cantidad deseada: "));
                if (Number.isInteger(cantidad) && cantidad > 0) break;
                console.log("La cantidad debe ser un numero entero (1 o mas).");
            }

            if (prodSeleccionado == 1) {
                importe += cantidad * prec1;
                articulos += cantidad;
                console.log(`Anadido: ${cantidad} x ${prod1} = ${cantidad * prec1} €`);
            } else if (prodSeleccionado == 2) {
                importe += cantidad * prec2;
                articulos += cantidad;
                console.log(`Anadido: ${cantidad} x ${prod2} = ${cantidad * prec2} €`);
            } else if (prodSeleccionado == 3) {
                importe += cantidad * prec3;
                articulos += cantidad;
                console.log(`Anadido: ${cantidad} x ${prod3} = ${cantidad * prec3} €`);
            } else if (prodSeleccionado == 4) {
                importe += cantidad * prec4;
                articulos += cantidad;
                console.log(`Anadido: ${cantidad} x ${prod4} = ${cantidad * prec4} €`);
            } else if (prodSeleccionado == 5) {
                importe += cantidad * prec5;
                articulos += cantidad;
                console.log(`Anadido: ${cantidad} x ${prod5} = ${cantidad * prec5} €`);
            }
            break;

        case 2:
            console.log(`Ticket: ${articulos} articulos · ${importe} €`);
            break;

        case 3:
            articulos = 0;
            importe = 0;
            console.log("Ticket vaciado.");
            break;

        case 0:
            if (articulos > 0) {
                console.log(`Total a cobrar: ${importe} € (${articulos} articulos). Gracias por la compra!`);
            } else {
                console.log("Saliendo sin compras.");
            }
            break;

        default:
            console.log("Opcion no valida.");
            break;
    }

} while (opcion != 0);