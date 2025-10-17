// ES5
function miLista(a,b){
    console.log("ARGUMENTS");
    console.log("a="+a);
    console.log("b="+b);
    // arguments = objeto
    console.log('resto elementos de lista: ', arguments);
    // devuelve todos los elementos
    console.log ('args length', arguments.length);
    console.log(arguments[2]);
}

//miLista("melon","pera","manzana","piña","mango");

// ES6
function miLista2(a,b, ...otros_elementos){
    console.log("REST");
    console.log("a="+a);
    console.log("b="+b);
    // otros_elementos = array
    console.log('resto elementos de lista: ', otros_elementos);
    // devuelve el resto
    console.log ('args length', otros_elementos.length);
    console.log(otros_elementos[2]);
}

miLista2("melon","pera","manzana","piña","mango");