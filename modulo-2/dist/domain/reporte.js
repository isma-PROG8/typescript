"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generarReporte = generarReporte;
function generarReporte(estado) {
    switch (estado.tipo) {
        case "ACTIVA":
            return `Matricula con ${estado.asignaturas.length} asignaturas activas`;
        case "SUSPENDIDA":
            return `Matricula suspendida: ${estado.motivo}`;
        case "FINALIZADA":
            return `Finalizada con ${estado.notaMedia} de nota media`;
        default:
            const prueba = estado;
            throw new Error(`Estado no encontrado ${prueba}`);
    }
}
