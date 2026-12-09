"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const api_client_1 = require("./services/api-client");
const reporte_1 = require("./domain/reporte");
async function main() {
    try {
        let respuestaEstudiantes = await (0, api_client_1.obtenerRecurso)("/estudiantes");
        console.log("Estudiantes:", respuestaEstudiantes.datos);
        let respuestaAsignaturas = await (0, api_client_1.obtenerRecurso)("/asignaturas");
        console.log("Asignaturas:", respuestaAsignaturas.datos);
        await (0, api_client_1.obtenerRecurso)("/profesores");
    }
    catch (error) {
        console.log("Error capturado:", error);
    }
    let matricula = { tipo: "SUSPENDIDA", motivo: " por impago" };
    console.log((0, reporte_1.generarReporte)(matricula));
}
main();
