function validarAcceso() {
    
    const USUARIO_CORRECTO = "estudiante";
    const CLAVE_CORRECTA = "12345";

    let intentos = 0;
    const MAX_INTENTOS = 3;
    let ingresóConExito = false; 
    while (intentos < MAX_INTENTOS && ingresóConExito === false) {

        let usuarioIngresado = prompt("Ingrese su usuario:");
        let claveIngresada = prompt("Ingrese su contraseña:");
        intentos++;
        if (usuarioIngresado === USUARIO_CORRECTO && claveIngresada === CLAVE_CORRECTA) {
    
            console.log("¡Bienvenido al sistema!");
            ingresóConExito = true; 
        } else {
          
            if (intentos < MAX_INTENTOS) {
                console.log("Datos incorrectos. Intento " + intentos + " de " + MAX_INTENTOS + ".");
            } else {
                console.log("Usuario bloqueado. Ha superado el número de intentos.");
            }
        }
    }
}

validarAcceso();