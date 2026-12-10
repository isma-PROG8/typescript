import { EstadoMatricula } from "./types/universidad";

export function generarReporte(estado: EstadoMatricula): string{
    switch (estado.tipo){
        case "ACTIVA":
            return `Matricula con ${estado.asignaturas.length} asignaturas activas`;
        case "SUSPENDIDA":
            return `Matricula suspendida: ${estado.motivo}`; 
        case "FINALIZADA":
            return `Finalizada con ${estado.notaMedia} de nota media`;
        default:
        const prueba: never = estado;
        throw new Error(`Estado no encontrado ${prueba}`);

    }
}