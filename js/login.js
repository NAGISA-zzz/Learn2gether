async function iniciarSesion() {

    var usuario = document.getElementById("usuario").value;
    var contrasena = document.getElementById("contrasena").value;

    if (usuario == "" || contrasena == "") {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Ingresa datos en los campos"
            });
        return;
    }
    var datosUser = {
        username: usuario,
        password: contrasena
    }
    try{
        var respuesta= await fetch(
            'https://dummyjson.com/auth/login', {
             method: "POST",
             headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datosUser)
    });
    var datos = await respuesta.json();
    if (respuesta.ok) {

        localStorage.setItem("datosUsuario", JSON.stringify(datos));

        if (datos.id == 1) {
            
            window.location.href = "profeInicio.html";
        } else {
            window.location.href = "usuario.html";
        }

    } else {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Error: "+datos.message
            });
    }
    }catch(error){
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Error con la conexion del servidor: "+error
            });
    }
    
}