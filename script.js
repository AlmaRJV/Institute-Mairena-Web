// Función que muestra una sección según el id recibido
function mostrar(id) {

    // Selecciona todas las secciones con clase "vista"
    const vistas = document.querySelectorAll('.vista');

    // Recorre todas las secciones
    vistas.forEach(v => {
        // Quita la clase activa (las oculta)
        v.classList.remove('activa');
    });

    // Obtiene la sección seleccionada por id
    const seccion = document.getElementById(id);

    // Verifica que exista
    if (seccion) {
        // Muestra la sección agregando la clase activa
        seccion.classList.add('activa');
    }
}



////////////////////////////////////////////


function mostrarImagen(n) { 
    const imagenes = document.querySelectorAll('.carrusel-imagen'); 
    imagenes.forEach(img => img.classList.remove('activa')); 
    indice = (n + imagenes.length) % imagenes.length; 
    imagenes[indice].classList.add('activa'); 
} 
function cambiarImagen(direccion) {
     mostrarImagen(indice + direccion);
     } // Mostrar la primera imagen al cargar
      document.addEventListener("DOMContentLoaded", () => { 
        mostrarImagen(indice); // Opcional: cambio automático cada 5 segundos
         setInterval(() => cambiarImagen(1), 5000); });