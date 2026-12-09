import { obtenerRecurso } from "./services/api-client";
import { Estudiante, Asignatura, RespuestaAPI, EstadoMatricula } from "./domain/types/universidad";
import { generarReporte } from "./domain/reporte";

async function main(): Promise<void> {
    try {
        let respuestaEstudiantes: RespuestaAPI<Estudiante[]> = await obtenerRecurso<Estudiante[]>("/estudiantes");
        console.log("Estudiantes:", respuestaEstudiantes.datos);

        let respuestaAsignaturas: RespuestaAPI<Asignatura[]> = await obtenerRecurso<Asignatura[]>("/asignaturas");
        console.log("Asignaturas:", respuestaAsignaturas.datos);

        await obtenerRecurso<Estudiante[]>("/profesores");
    } catch (error) {
        console.log("Error capturado:", error);
    }

    let matricula: EstadoMatricula = { tipo: "SUSPENDIDA", motivo: " por impago" };
    console.log(generarReporte(matricula));
}

main();