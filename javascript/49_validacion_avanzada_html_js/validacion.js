window.onload = iniciar;

// https://www.w3schools.com/js/js_validation.asp : ejemplos de formularios y como valida atributos de input a traves de html.
// https://www.w3schools.com/js/js_validation_api.asp : como usar metodo checkValidity, modificar mensaje de validacion, y propiedades de validacion.

function iniciar(){
    document.getElementById("enviar").addEventListener('click',validar,false);
}

function valida_nombre(){
    var elemento= document.getElementById("nombre");
    // comprobar que la validacion del elemento html5 es correcta:
    if (!elemento.checkValidity()){
        // elemento.validity.valueMissing = comprobar si el campo esta vacio
        if (elemento.validity.valueMissing){
            error_msg2(elemento, "Debe introducir un nombre")
        }
        // elemento.validity.patternMismatch = en caso de que el patron no coincida
        if (elemento.validity.patternMismatch){
            error_msg2(elemento, "Debe tener entre 2 y 15 charas amigo");
        }
        // error_msg(elemento);
        return false;
    }
    return true;
}

function valida_edad(){
    var elemento = document.getElementById("edad");
    if (!elemento.checkValidity()){
        if (elemento.validity.valueMissing){
            error_msg2(elemento, "Debe indicar una edad")
        }
        // elemento.validity.rangeOverflow = si sobrepasamos el rango
        if (elemento.validity.rangeOverflow){
            error_msg2(elemento, "El valor debe ser menor de 100");
        }
        // elemento.validity.rangeUnderflow = si nos quedamos por debajo del rango
        if (elemento.validity.rangeOverflow){
            error_msg2(elemento, "El valor debe ser menor de 100");
        }
        // error_msg(elemento);
        return false;
    }
    return true;
}

function valida_telefono(){
    var elemento = document.getElementById("telefono");
    if (!elemento.checkValidity()){
        if (elemento.validity.valueMissing){
            error_msg2(elemento, "Debe introducir un telefono")
        }
        if (elemento.validity.patternMismatch){
            error_msg2(elemento, "Debe tener 9 digitos!!!");
        }
        //error_msg(elemento);
        return false;
    }
    return true;
}

function validar(e){
    // IMPORTANTE: dejamos metida la funcion que quita el remarcado de errores al principio de la funcion de validar.
    borrar_error();
    if (valida_nombre() && valida_edad() && valida_telefono()){
        confirm("Pulsa aceptar para mandar un formulario");
        return true;
    }
    else{
        // preventDefault es para que no mande el formulario.
        e.preventDefault();
        return false;
    }
}

// funcion para modificar mensajes de error para que salga recuadrito alrededor
function error_msg(elemento){
    document.getElementById("mensajeError").innerHTML = elemento.validationMessage;
    elemento.className = "error";
    // para hacer referencia al input que esta dando error
    elemento.focus();
}

// dentro de los checkValidity vamos a hacer la comprobacion que nos diga exactamente en que nos estamos equivocando 
// y vamos a cambiar el validationmessage por defecto. (Hacemos validacion personalizada)


function error_msg2(elemento, mensaje){
    document.getElementById("mensajeError").innerHTML=mensaje;
    elemento.className="error";
    elemento.focus();
}


function borrar_error(){
    // quitar todas las clases error de todos los inputs.
    var formulario=document.forms["miFormulario"];
    // formulario.elements = devuelve todos los inputs dentro de formulario
    for (var i=0; i<formulario.elements.length; i++){
        formulario.elements[i].className="";
}}