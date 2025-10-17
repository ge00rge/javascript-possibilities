/* Al igual que let, const permite declarar constantes limitando su alcance (scope) al bloque, declaración, o expresión donde se está usando. (tienen ambito de bloque)
   El valor de una constante no puede cambiarse utilizando reasignación
   Suele definirse variables const en mayusculas*/ 

function saludar(){
    "use strict";
    // let saludo ="hola";
    const saludo ="hola";
    saludo = "agur, yogur";
    console.log(saludo);
}

saludar();
