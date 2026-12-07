var listaPublicaciones=[];
var listaUsuarios = [];
var sesionUsuario= null;
window.onload = function() {

    var datosUsuarios = localStorage.getItem("datosUsuario");

    if (datosUsuarios == null) {
        window.location.href = 'index.html';
    } else {

        sesionUsuario = JSON.parse(datosUsuarios);

        document.getElementById("username").innerText =
            sesionUsuario.firstName + " " + sesionUsuario.lastName;

        var img = document.getElementById("imagen");
        img.src = sesionUsuario.image;

        if (document.body.id == "admin") {
            obtenerPublisAdmin();
        } else {
            obtenerPublis();
        }
    }
}

async function obtenerPublis() {
    var respuesta = await fetch('https://dummyjson.com/todos');
    var datosPubs = await respuesta.json();

    listaPublicaciones = datosPubs.todos;

    var tareasGuardadas = localStorage.getItem("tareas");

    if (tareasGuardadas != null) {
        listaPublicaciones = JSON.parse(tareasGuardadas);
    }

    var respuestaUsuarios = await fetch('https://dummyjson.com/users');
    var datosUsuarios = await respuestaUsuarios.json();
    listaUsuarios = datosUsuarios.users;

    mostrarPublis();
}
async function obtenerPublisAdmin() {
    var respuesta = await fetch('https://dummyjson.com/todos');
    var datosPubs = await respuesta.json();

    listaPublicaciones = datosPubs.todos;

    var tareasGuardadas = localStorage.getItem("tareas");

    if (tareasGuardadas != null) {
        listaPublicaciones = JSON.parse(tareasGuardadas);
    }

    var respuestaUsuarios = await fetch('https://dummyjson.com/users');
    var datosUsuarios = await respuestaUsuarios.json();
    listaUsuarios = datosUsuarios.users;

    mostrarPublisAdmins();
}

function mostrarPublis(){
    var publisDiv = document.getElementById("publis");
    publisDiv.innerHTML='';
    for(let i=0; i<listaPublicaciones.length;i++){
        var pubs= listaPublicaciones[i];
        var nombreUsuario = "Usuario desconocido";
        for(let j = 0; j < listaUsuarios.length; j++){
            if(listaUsuarios[j].id == pubs.userId){
                nombreUsuario = listaUsuarios[j].firstName + " " + listaUsuarios[j].lastName;
                break;
            }
        }
        var color;
        var vigencia;
        if(pubs.completed==true){
            color= "bg-success";
            vigencia= "Vigente";
        }else{
            color= "bg-danger";
            vigencia= "Vencida";
        }
        var card = document.createElement("div");
        card.className = "col-12 col-md-6 col-lg-4";
        card.innerHTML = '<div class="card h-100 shadow-sm border-0">'+
        '<div class="card-body">'+
        '<span class="badge bg-secondary mb-3">'+"ID: "+pubs.id+'</span>'+
        '<h5 class="card-title">'+pubs.todo+'</h5>'+
        '<p class="text-muted small mb-2">Publicado por: '+nombreUsuario+'</p>'+
        '<span class="badge '+color+' text-dark">'+vigencia+'</span>'+
        '</div>'+
        '</div>';
        publisDiv.appendChild(card);
    }
}

function mostrarPublisAdmins(){
    var publisDiv = document.getElementById("publisA");
    publisDiv.innerHTML='';
    for(let i=0; i<listaPublicaciones.length;i++){
        var pubs= listaPublicaciones[i];
        var nombreUsuario = "Usuario desconocido";
        for(let j = 0; j < listaUsuarios.length; j++){
            if(listaUsuarios[j].id == pubs.userId){
                nombreUsuario = listaUsuarios[j].firstName + " " + listaUsuarios[j].lastName;
                break;
            }
        }
        var color;
        var vigencia;
        if(pubs.completed==true){
            color= "bg-success";
            vigencia= "Vigente";
        }else{
            color= "bg-danger";
            vigencia= "Vencida";
        }
        var card = document.createElement("div");
        card.className = "col-12 col-md-6 col-lg-4";
        card.innerHTML = '<div class="card h-100 shadow-sm border-0">'+
        '<div class="card-body">'+
        '<span class="badge bg-secondary mb-3">'+"ID: "+pubs.id+'</span>'+
        '<h5 class="card-title">'+pubs.todo+'</h5>'+
        '<p class="text-muted small mb-2">Publicado por: '+nombreUsuario+'</p>'+
        '<span class="badge '+color+' text-dark">'+vigencia+'</span>'+
        '<div class="card-footer bg-white border-0 d-flex gap-2">'+
        '<button class="btn btn-outline-primary btn-sm flex-fill" data-bs-toggle="modal" data-bs-target="#modalEditar" onclick="editar('+pubs.id+')">Editar</button>'+
        '<button class="btn btn-outline-danger btn-sm flex-fill" onclick="eliminar('+pubs.id+')">Eliminar</button>'+
        '</div>'+
        '</div>'+
        '</div>';
        publisDiv.appendChild(card);
    }
}

function editar(id) {
    for(let i=0; i<listaPublicaciones.length;i++){
        if(listaPublicaciones[i].id===id){
            document.getElementById("contenidoTareaE").value=listaPublicaciones[i].todo;
            document.getElementById("estadoTarea").value=listaPublicaciones[i].completed;
            document.getElementById("idTarea").value=listaPublicaciones[i].id;
            break;
        }
    }
}

async function agregar() {
    var tarea= document.getElementById("contenidoTarea").value;
    if(tarea.trim()===""){
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Error: Capturar datos validos"
            });
            return;
    }
    var tareaInfo={
        todo: tarea,
        completed: true,
        userId: sesionUsuario.id
    }
    var respuesta = await fetch('https://dummyjson.com/todos/add',{
            method: "POST",
            headers: {'Content-Type': 'application/json','Authorization':'Bearer'+sesionUsuario.accessToken},
            body: JSON.stringify(tareaInfo)
        });
        var datosNuevaT = await respuesta.json();
    listaPublicaciones.push(datosNuevaT);
    localStorage.setItem("tareas", JSON.stringify(listaPublicaciones));
    Swal.fire({
    title: "Correcto!",
    text: "Datos guardados correctamente",
        icon: "success",
        draggable: true
    });
    mostrarPublisAdmins();
}

async function editarDatos() {
    var contenido = document.getElementById("contenidoTareaE").value;
    var estado= document.getElementById("estadoTarea").value;
    var id=document.getElementById("idTarea").value;

    var tareaAct={
        todo: contenido,
        completed: estado,
        userId: sesionUsuario.id
    }

    var respuesta= await fetch('https://dummyjson.com/todos/'+id,
        {
            method: "PUT",
            headers: {'Content-Type': 'application/json','Authorization':'Bearer'+sesionUsuario.accessToken},
            body: JSON.stringify(tareaAct)
        });
        var tareaActualizada=await respuesta.json();
        for(let i=0; i<listaPublicaciones.length; i++){
                if(listaPublicaciones[i].id == id){
                    listaPublicaciones[i].todo=tareaActualizada.todo;
                    listaPublicaciones[i].completed=tareaActualizada.completed;
                }
            }
            localStorage.setItem("tareas", JSON.stringify(listaPublicaciones));
        Swal.fire({
    title: "Correcto!",
    text: "Datos guardados correctamente",
        icon: "success",
        draggable: true
    });
    mostrarPublisAdmins(); 
}

async function eliminar(id) {
   var confirmar = await Swal.fire({
        title: "¿Estás seguro?",
        text: "Deseas eliminar la tarea con id: " + id,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar"
    });
    if(!confirmar.isConfirmed) return;
    var respuesta = await fetch('https://dummyjson.com/todos/'+id,
        {
            method: "DELETE",
            headers: {'Authorization':'Bearer'+sesionUsuario.accessToken}
        });
        if(respuesta.ok){
            var nuevoArreglo = [];
            for(let i=0; i<listaPublicaciones.length; i++){
                if(listaPublicaciones[i].id!== id){
                    nuevoArreglo.push(listaPublicaciones[i]);
                }
            }
            listaPublicaciones=nuevoArreglo;
            localStorage.setItem("tareas", JSON.stringify(listaPublicaciones));
        mostrarPublisAdmins();
        Swal.fire({
        title: "Correcto!",
        text: "Se elimino con exito el registro",
        icon: "success",
        draggable: true
        });
        }
        
    }

function cerrarSesion(){
    localStorage.removeItem("datosUsuario");
    window.location.href="index.html";
}