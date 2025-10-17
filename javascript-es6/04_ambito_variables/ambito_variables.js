/* Ambito de una variable es la zona del programa en la que se define bloque = todo lo que hay entre {} llaves.
   let = esta limitada al ambito/bloque es el que esta definida (es mas estricta). 
   var = se aplica a todos los ambitos desde que esta definida. */


function ambito(){
    "use strict";
    // let a = "Ambito de funcion";
    if (true){
        var a = "Ambito de bloque"
        // let a ="Ambito de bloque";
        console.log("Ambito de bloque a es: "+a);
    }
    console.log("Ambito de funcion es: "+a);
}

ambito();