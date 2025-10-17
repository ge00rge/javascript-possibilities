/* sintaxis: "use strict": obliga a declarar variables antes de utilizarlas. 
   podemos definir el "use strict" dentro de funciones para que solo aplique a ese ambito.
*/

"use strict";

let persona = "jorge"
// let nacimiento;

function informacion() {
    persona = "Jorge";
    nacimiento=1989;
    console.log(persona + " nacion en " +nacimiento);
}

informacion();
