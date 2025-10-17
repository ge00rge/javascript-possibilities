// seleccion de formulario:

// conociendo el id:
var formulario = document.getElementById("miFormulario");
var formulario2 = document.forms["miFormulario"];

// conociendo numero del formulario que esta en la pagina
var formulario3 = document.getElementsByTagName("form")[0];
var formulario4 = document.forms[0];

// seleccion elementos de formulario:

// .elements[]Devuelve un array con todos input del formulario:
// getElementById("idElemento") devuelve elemento con un id determinado
// getElementsByTagName("etiqueta") devuelve array con elementos de un tipo etiqueta (input, select, etc)
// getElementsByName("nombre") Devuelve un array con elementos que tienen el mismo nombre


// una vez cargada la pagina como validar la info del formulario:
window.onload = iniciar; // sin parentesis: para que se ejecute cuando termine de cargar la pagina.

function iniciar(){
    document.getElementById("enviar").addEventListener("click", validar,false);
}

// cada funcion valida un campo del formulario:

function validar_nombre(){    
    var elemento= document.getElementById("nombre");
    // antes de realizar comprobacion debemos limpiar error del elemento anterior:
    limpiar_error(elemento);
    if (elemento.value == "") {
        alert("el campo no puede estar vacio");
        // para que resalte el campo del formulario donde esta el error
        error(elemento);
        return false;
    }
    return true;
}

function validar_telefono(){
    var elemento=document.getElementById("telefono");
    if (isNaN(elemento.value)) {
        alert("El campo telefono tiene que ser numerico!");
        return false;
    }
    return true;    
}

function validar_fecha(){
    var elemento_dia= document.getElementById("dia").value;
    var elemento_mes= document.getElementById("mes").value;
    var elemento_año= document.getElementById("año").value;

    var fecha = new Date(elemento_año, elemento_mes, elemento_dia)
    if (isNaN(fecha)){
        alert("Los campos de la fecha son incorrectos");
        return false;
    }
    return true;    
}

function validar_check(){
    var campo_check = document.getElementById("mayor");
    if (!campo_check.checked){
        alert("Debes ser mayor de edad");
        return false;
    }
    return true;
}

// necesitamos condicion para validar que todos los campos del formulario
// han dado true:

function validar(e){
    if (validar_nombre() && validar_telefono() && 
        validar_fecha() && validar_check() && 
        confirm("Pulsa aceptar si deseas enviar el formulario.")){
            return true;
    } 
    else{
        e.preventDefault();
        return false;
    }
}

function error(elemento){
    elemento.className="error";
    elemento.focus();
}

function limpiar_error(elemento){
    elemento.className="";
}