// mejora sintactica sobre herencia basada en prototipos
window.addEventListener(
  "load",
  function () {
    // 1- CONSTRUCTORES
    class Telefono {
      constructor(mar, mod) {
        // NO DEBES poner el mismo nombre a un método get/set que a la propiedad a la que accedes porque se produciría un error!
        this._mar = mar;
        this.mod = mod;
      }

      // 2- CREACION DE METODOS
      anuncio() {
        return "Ha llegado el nuevo telefono " + this._mar;
      }
      // 3- METODOS GET y SET:  nos permiten extraer (get) y modificar (set) las propiedades de un objeto.
      get marca() {
        return this._mar;
      }
      set marca(mar) {
        this._mar = mar;
      }

      // 4- METODO ESTATICO:  se llama directamente sin instanciar la clase
      // sintaxis: static nombreMetodo (parametros) { código }
      static atributos(mar, mod) {
        return `Datos: ${mar} ${mod}`;
      }
    }

    // Sintaxis: let|const nombreObjeto = new NombreClase (argumentos);
    // let miTelefono = new Telefono("google", "pixel");
    // console.log(miTelefono.mar);

    // 4- HERENCIA
    // Sintaxis: class ClaseHijo extends ClasePadre
    class Modelo extends Telefono {
      constructor(mar, mod) {
        super(mar);
        this.mod = mod;
      }
      anuncioCompleto() {
        return this.anuncio() + ": el modelo " + this.mod;
      }
    }

    let miTelefono = new Modelo("google", "pixel");

    // probar herencia:
    console.log(miTelefono.anuncioCompleto());
    // probar setter (cambiar propiedad de atributo):
    miTelefono.marca = "iphone";
    // probar metodos estaticos:
    console.log(Telefono.atributos("iphone", "plus"));
    mensaje.innerHTML = miTelefono.anuncioCompleto();
  },
  true
);
