import {Estudiante, Asignatura, RespuestaAPI} from "../domain/types/universidad";

const estudiantes: Estudiante[] =[
    {id: "E1", nombre: "Manolo", email: "Manolo123@uni.es", fechaDeNacimiento: new Date ("1998-04-23")},
    {id: "E2", nombre: "Ana", email: "Ana987@uni.es", fechaDeNacimiento: new Date ("2002-09-30")}
];

const asignaturas: Asignatura[] =[
    {id: "A1", nombre: "matematicas", creditos: 18},
    {id: "A2", nombre: "Economia", creditos: 12}
];

export function obtenerRecurso<T>(endpoint: string): Promise<RespuestaAPI<T>> {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            if (endpoint === "/estudiantes") {
                resolve({ codigoEstado: 200, exito: true, datos: estudiantes as T });
            } else if (endpoint === "/asignaturas") {
                resolve({ codigoEstado: 200, exito: true, datos: asignaturas as T });
            } else {
                reject(new Error(`404: el recurso ${endpoint} no existe`));
            }
        }, 1000);
    });
}