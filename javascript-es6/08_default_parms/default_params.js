// ES5:
function multiplicacion (a,b){
    b = typeof b!==undefined ? b : 1;
    return a*b;
}

console.log(multiplicacion(4,2))


// ES6: 
function multiplicacion2 (a,b=12){
    b = typeof b!==undefined ? b : 1;
    return a*b; 
}