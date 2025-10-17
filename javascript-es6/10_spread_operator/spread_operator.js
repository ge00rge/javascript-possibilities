/*
Operador spread: permite generar elementos independientes

SINTAXIS: 
arrays: 
[...objiterable, 'a', 'caracola', 7];

funciones:
myFunction(...objiterable);

literales tipo objeto:
let objClone = {...obj}

*/


// array:
console.log(Math.max([1,3,6]));

let array=[1,4,9];
console.log(Math.max(array)); // devuelve Nan
console.log(Math.max(...array)); // devuelve 9
let array2 = [2,2,10];
console.log(Math.max(...array, ...array2, 4)); // devuelve 10
// concatenar 2 arrays en 1:
let array_resultante = [...array2, ...array];
// copiar array
let array_copia = [...array2];

// strings:
let saludo = 'hola';
console.log([...saludo]);

// funciones:

params=[1,11,4]

function suma(a,b,c){
    return a+b-c
}

console.log('resultado funcion: ' + suma(...params)) // sin los 3 puntos devolvera un Nan


// objetos:

let persona1 = {nombre:"Jorge", nacimiento:1989};
let persona2 = {nombre:"Dani", nacimiento:1997};

let obj_copia={...persona1};
// sobreescribe porque llaves tienen mismos nombres
let obj_resultante={...persona1, ...persona2};
console.log('obj_resultante: '+ obj_resultante);