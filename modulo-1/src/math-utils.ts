export function calcularMedia(numeros: number[]): number | null {
    if (numeros.length === 0){
        return null ;
    }
    let suma :number = 0;
    for (let i = 0; i < numeros.length; i++){
      suma = numeros[i] + suma;  
    }
    return suma / numeros.length;
    
    
}

export function calcularMediana(numeros : number[]): number | null {
    if (numeros.length === 0){
        return null;
    }
    let ordenados: number[] = numeros.slice().sort(function(a,b){return a-b});
    let mitad: number = Math.floor(ordenados.length / 2);
    if (ordenados.length % 2 === 0){
        let mediaOrdenados: number = (ordenados[mitad - 1] + ordenados[mitad]) / 2;
        return mediaOrdenados ;
    } else {
        return ordenados[mitad];
    }
}

export function filtrarAtipicos(numeros: number[], limite: number): number[] {
    let media: number | null = calcularMedia(numeros);
    if (media === null) {
        return [];
    }
    let resultado: number[] = [];
    for (let i = 0; i < numeros.length; i++) {
        let distancia: number = Math.abs(numeros[i] - media);
        if (distancia <= limite) {
            resultado.push(numeros[i]);
        }
    }
    return resultado;
}
   
    