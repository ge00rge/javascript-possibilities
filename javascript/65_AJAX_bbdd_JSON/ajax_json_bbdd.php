<?php
// recomendable usar esta cabecera ( sino dara error)
header("Content-Type: application/json; charset=UTF-8");

//$objeto = json_decode($_GET["objeto"],false);
$objeto = json_decode($_POST["objeto"],false);
//$objeto = json_decode('{"tabla":"instrumentos","valor":80}');
$servidor = "localhost";
$usuario = "root";
$password = "";
$bbdd = "jorge_santoni";

//Crear la conexión
$conexion = new mysqli($servidor, $usuario, $password, $bbdd);

//Comprobamos la conexión
if ($conexion ->connect_error){
    die("Error en la conexion: "+$conexion->connect_error);
}else{
    //Conexión correcta
    
    //Creamos la consulta SQL
    $sql = "SELECT nombre, isin, sector, puntuacion FROM $objeto->tabla WHERE puntuacion >= $objeto->valor";
    
    $resultado = $conexion ->query($sql);
    
    $salida = array();
    $salida = $resultado->fetch_all(MYSQL_ASSOC);
    // no se puede mandar mas que no sea un json
    echo json_encode($salida);
}
$conexion->close();

?>