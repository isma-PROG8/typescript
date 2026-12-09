import { calcularMedia, calcularMediana, filtrarAtipicos } from "./math-utils";

let datos: number[] = [7,16,21,95];
let vacio: number[] = [];

console.log("Media:", calcularMedia(datos));
console.log("Mediana:", calcularMediana(datos));
console.log("Sin atípicos:", filtrarAtipicos(datos, 30));

console.log("Media vacío:", calcularMedia(vacio));
console.log("Mediana vacío:", calcularMediana(vacio));
console.log("Atípicos vacío:", filtrarAtipicos(vacio, 30));