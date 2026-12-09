# Modelo de datos - Laboratorio 2

## Entidades
Estudiante y Asignatura son interfaces que describen la forma de los objetos del sistema. Su id es readonly porque identifica al objeto y no debe cambiar después de crearlo. En Estudiante, la fecha de nacimiento es opcional (?).

## Estado de la matrícula
EstadoMatricula es una unión discriminada de tres estados: activa (con sus asignaturas), suspendida (con el motivo) y finalizada (con la nota media). La propiedad tipo indica el estado y permite a TypeScript saber qué datos tiene cada caso, evitando usar datos que no existen. La función generarReporte usa un switch sobre tipo para devolver un texto según el estado.

## Por qué interface y por qué type
Las entidades usan interface porque describen la forma de un objeto. EstadoMatricula usa type porque es una unión de tres interfaces ya creadas (la matrícula es una u otra), y las uniones solo se pueden hacer con type.

## Genéricos: RespuestaAPI<T>
RespuestaAPI<T> es una interfaz genérica. Gracias a <T> no hace falta crear una interfaz de respuesta para cada tipo de dato: con RespuestaAPI<Estudiante[]> el campo datos es una lista de estudiantes, y con RespuestaAPI<Asignatura[]> es una lista de asignaturas. Funciona como List<T> en Java.

## Cliente de datos
obtenerRecurso<T> simula una base de datos: con setTimeout espera 1 segundo y devuelve una RespuestaAPI con los datos de la ruta pedida (/estudiantes o /asignaturas). Devuelve una Promise porque la respuesta no llega al instante y se espera con await. Si la ruta no existe, la promesa se rechaza con un error 404 que se captura en el catch.