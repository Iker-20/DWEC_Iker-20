//Letras utilizadas para comprobar el DNI y NIE
let letrasDNI = "TRWAGMYFPDXBNJZSQVHLCKE";

//Comprueba que el usuario sea mayor de edad
function comprobarEdad(){

    let fechaNacimiento = document.getElementById("fecha").value;

    let fechaActual = new Date();

    let fechaIntroducida = new Date(fechaNacimiento);

    let edad = fechaActual.getFullYear() - fechaIntroducida.getFullYear();

    let mes = fechaActual.getMonth() - fechaIntroducida.getMonth();

    if (mes < 0 || mes === 0 && fechaActual.getDate() < fechaIntroducida.getDate()){
        edad--;
    }

    if (edad >= 18){
        return true;
    } else {
        return false;
    }
}

//Comprueba si funcióna y el formato del DNI o NIE
function comprobarDocumento(){

    let tipo = document.getElementById("tipoDocumento").value;

    let documento = document.getElementById("numeroDocumento").value;

    if (tipo === "DNI"){
        
        if (/^[0-9]{8}[A-Za-z]$/.test(documento)){
            return comprobarLetraDocumento();
        } else {
            return false;
        }

    } else if (tipo === "NIE"){

        if (/^[XYZxyz][0-9]{7}[A-Za-z]$/.test(documento)){
            return comprobarLetraDocumento();
        } else {
            return false;
        }
    }
}

//Comprueba que la letra del DNI o NIE sea correcta
function comprobarLetraDocumento(){

    let tipo = document.getElementById("tipoDocumento").value;

    let documento = document.getElementById("numeroDocumento").value;

    let numero = documento.substring(0, documento.length - 1);

    if (tipo === "NIE"){

        let primeraLetra = documento.charAt(0);

        if (primeraLetra === "X"){

            numero = "0" + numero.substring(1);

        } else if (primeraLetra === "Y"){

            numero = "1" + numero.substring(1);

        } else {

            numero = "2" + numero.substring(1);
        }
    }

    let numeroCalculado = parseInt(numero);

    let resto = numeroCalculado % 23;

    let letraCorrecta = letrasDNI.charAt(resto);

    let letraIntroducida = documento.charAt(documento.length - 1);

    if (letraCorrecta === letraIntroducida.toUpperCase()){
        return true;
    } else {
        return false;
    }
}

//Comprueba que la contraseña tenga los 12 caracteres, un número y un simbolo
function comprobarContrasenia(){

    let contrasenia = document.getElementById("contrasenia").value;

    if (contrasenia.length <= 12){
        return false;
    }

    if (!/[0-9]/.test(contrasenia)){
        return false;
    }

    if (!/[!@#%^&*]/.test(contrasenia)){
        return false;
    }

    return true;
}

//Comprueba que las contraseñas sean iguales
function comprobarContrasenias(){

    let contrasenia = document.getElementById("contrasenia").value;

    let repetirContrasenia = document.getElementById("repetirContrasenia").value;

    if (contrasenia === repetirContrasenia){
        return true;
    } else {
        return false;
    }
}

//Comprueba que el correo electrónico tenga un formato valido
function comprobarCorreo(){

    let correo = document.getElementById("correo").value;

    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)){
        return true;
    } else {
        return false;
    }
}

//Comprueba que los correos sean iguales
function comprobarCorreos(){

    let correo = document.getElementById("correo").value;

    let repetirCorreo = document.getElementById("repetirCorreo").value;

    if (correo === repetirCorreo){
        return true;
    } else {
        return false;
    }
}

//Comprueba que el telefono movil tenga un formato valido
function comprobarTelefono(){

    let telefono = document.getElementById("telefono").value;

    if (/^([6789][0-9]{8}|\+[0-9]{9,})$/.test(telefono)){
        return true;
    } else {
        return false;
    }
}

//Se ejcutan todas las comprobaciones antes de confirmar el envio
function comprobarFormulario(){

    if (!comprobarEdad()){
        alert("Debes ser mayor de edad");
        return false;
    }

    if (!comprobarDocumento()){
        alert("El DNI o NIE no es valido");
        return false;
    }

    if (!comprobarContrasenia()){
        alert("La contraseña debe tener más de 12 caracteres, un número y un símbolo permitido (!@#%^&*)");
        return false;
    }

    if (!comprobarContrasenias()){
        alert("Las contraseñas no coinciden");
        return false;
    }

    if (!comprobarCorreo()){
        alert("El formato del correo electrónico no es valido");
        return false;
    }

    if (!comprobarCorreos()){
        alert("Los correos electrónicos no coinciden");
        return false;
    }

    if (!comprobarTelefono()){
        alert("El teléfono móvil no es válido");
        return false;
    }

    let confirmar = confirm("¿Estas seguro de que quieres enviar el formulario?");

    if (confirmar){
        return true;
    } else {
        return false;
    }
}