
/* Al igual que otros tipos de datos, podemos declarar arrays constantes con const.
   No podemos redefinirlos utilizando el igual como lo haríamos con una variable,
   pero SI podemos cambiar sus valores uno a uno. */


function cambiar_array(){
    "use strict";
    const miarray =[1,2,3];
    console.log(miarray);

    // no podemos asignar nada a una constante!
    // miarray=[4,5,6]
    // console.log(miarray)

    miarray[0]=4;
    miarray[1]=5;
    miarray[2]=6;
    console.log(miarray)
}
cambiar_array();