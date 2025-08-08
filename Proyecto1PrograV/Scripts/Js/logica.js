function Autenticar() {

    let usu = document.getElementById('txtUsuario').value;
    let pass = document.getElementById('txtPassword').value;

    $.ajax({
        type: 'POST',
        dataType: 'json',
        url: '/Banda/VerificarUsuario',
        data: {
            'usuario': usu,
            'password': pass
        },
        success: function (respuesta) {
            console.log(respuesta);

            if (respuesta.Estado === 'OK') {
                window.location.replace('/Banda/Dashboard');

            }
            else {
                document.getElementById('lblMensaje').innerHTML = 'Usuario o Contraseña incorrectos';

            }
        },
        error: function (error) {
            console.error('Error:', error);
        }

    });

}


function CerrarSesion() {

    $.ajax({
        type: 'POST',
        dataType: 'json',
        url: '/Banda/CerrarSesion',
        data: {},
        success: function (respuesta) {


            if (respuesta.Estado === 'OK') {
                window.location.replace('/Banda/Sesion');

            }
            else {
                alert('No se pudo iniciar sesión')

            }

        },
        error: function (error) {
            console.error('Error:', error);
        }

    });

}







function ProcesarCreacion() {

    let NombreArtista = document.getElementById('txtNombreArtista').value;
    let Genero = document.getElementById('txtGenero').value;
    let Fecha = document.getElementById('txtFecha').value;
    let Hora = document.getElementById('txtHora').value;
    let Pais = document.getElementById('txtPais').value;
    let Localizacion = document.getElementById('txtLocalizacion').value;


    $.ajax({
        type: 'POST',
        dataType: 'json',
        //URL del controller y el nombre del método
        url: '/Banda/CrearConcierto',
        data: {
            'nombre_del_Artista': NombreArtista,
            'genero': Genero,
            'fecha': Fecha,
            'hora': Hora,
            'pais': Pais,
            'localizacion':Localizacion

        },
        //Mensajes de una buena comunicación o de un error de comunicación
        success: function (respuesta) {
            console.log(respuesta);

            if (respuesta.Estado === 'Creación de Concierto Exitosa') {
                alert('Se creó el Concierto');


            }
            else {
                alert('Falló la creación del concierto');
            }



        },
        error: function (error) {
            console.error('Error:', error);
        }

    });

}



function ProcesarConsulta() {
    $.ajax({
        type: 'GET',
        dataType: 'json',
        url: '/Banda/ConsultarConciertos', 
        data: {},
        success: function (respuesta) {
            console.log(respuesta);
            let cuerpoTabla = document.getElementById('bodyTabla');
            cuerpoTabla.innerHTML = '';
            //Ciclo para recorrer la lista
            for (let i = 0; i < respuesta.Lista.length; i++) {

                let fila = cuerpoTabla.insertRow();
                let celdaCodigo = fila.insertCell(0);
                celdaCodigo.innerHTML = respuesta.Lista[i].Codigo;

                let celdaArtista = fila.insertCell(1);
                celdaArtista.innerHTML = respuesta.Lista[i].Nombre_del_Artista;

                let celdaGenero = fila.insertCell(2);
                celdaGenero.innerHTML = respuesta.Lista[i].Genero;

                let celdaFecha = fila.insertCell(3);
                celdaFecha.innerHTML = formatearFecha(respuesta.Lista[i].Fecha); 

                let celdaHora = fila.insertCell(4);
                celdaHora.innerHTML = formatearHora(respuesta.Lista[i].Hora); 

                let celdaPais = fila.insertCell(5);
                celdaPais.innerHTML = respuesta.Lista[i].Pais;

                let celdaLocalizacion = fila.insertCell(6);
                celdaLocalizacion.innerHTML = respuesta.Lista[i].Localizacion;
            }
        },
        error: function (error) {
            console.error('Error:', error);
        }
    });
}


// Función para formatear la fecha
function formatearFecha(fechaString) {
    if (!fechaString) return '';

    // Extraer timestamp del formato /Date(timestamp)/
    let match = fechaString.match(/\/Date\((\d+)\)\//);
    if (!match) return fechaString;

    let fecha = new Date(parseInt(match[1]));

    let dia = fecha.getDate().toString().padStart(2, '0');
    let mes = (fecha.getMonth() + 1).toString().padStart(2, '0');
    let año = fecha.getFullYear();

    return dia + '/' + mes + '/' + año;
}

// Función para formatear la hora
function formatearHora(horaString) {
    if (!horaString) return '';

    // La hora viene como "HH:MM:SS" o como objeto TimeSpan
    let horaFormateada = '';

    if (typeof horaString === 'string') {
        // Si es string, extraer solo HH:MM
        let partes = horaString.split(':');
        horaFormateada = partes[0] + ':' + partes[1];
    } else if (horaString.Hours !== undefined) {
        // Si es objeto TimeSpan
        let horas = horaString.Hours.toString().padStart(2, '0');
        let minutos = horaString.Minutes.toString().padStart(2, '0');
        horaFormateada = horas + ':' + minutos;
    }

    return horaFormateada;
}

function limpiarFormulario() {
    document.getElementById('txtNombreArtista').value = '';
    document.getElementById('txtGenero').value = '';
    document.getElementById('txtFecha').value = '';
    document.getElementById('txtHora').value = '';
    document.getElementById('txtPais').value = '';
    document.getElementById('txtLocalizacion').value = '';
}












