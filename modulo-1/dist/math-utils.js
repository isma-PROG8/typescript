"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calcularMedia = calcularMedia;
exports.calcularMediana = calcularMediana;
exports.filtrarAtipicos = filtrarAtipicos;
function calcularMedia(numeros) {
    if (numeros.length === 0) {
        return null;
    }
    let suma = 0;
    for (let i = 0; i < numeros.length; i++) {
        suma = numeros[i] + suma;
    }
    return suma / numeros.length;
}
function calcularMediana(numeros) {
    if (numeros.length === 0) {
        return null;
    }
    let ordenados = numeros.slice().sort(function (a, b) { return a - b; });
    let mitad = Math.floor(ordenados.length / 2);
    if (ordenados.length % 2 === 0) {
        let mediaOrdenados = (ordenados[mitad - 1] + ordenados[mitad]) / 2;
        return mediaOrdenados;
    }
    else {
        return ordenados[mitad];
    }
}
function filtrarAtipicos(numeros, limite) {
    let media = calcularMedia(numeros);
    if (media === null) {
        return [];
    }
    let resultado = [];
    for (let i = 0; i < numeros.length; i++) {
        let distancia = Math.abs(numeros[i] - media);
        if (distancia <= limite) {
            resultado.push(numeros[i]);
        }
    }
    return resultado;
}
