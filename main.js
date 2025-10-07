document.addEventListener('DOMContentLoaded', () => {
    // 1. Obtener TODOS los contenedores de carrusel en la página
    const carousels = document.querySelectorAll('.carousel-container');
    const intervalTime = 5000; // 5 segundos

    // 2. Iterar sobre cada contenedor de carrusel
    carousels.forEach(carousel => {
        // Inicializar las variables y funciones específicas para ESTE carrusel
        const images = carousel.querySelectorAll('.carousel-img');
        let currentImageIndex = 0;

        // Función para mostrar la imagen de ESTE carrusel
        function showImage(index) {
            // Remueve la clase 'active' SÓLO de las imágenes dentro de ESTE contenedor
            images.forEach(img => img.classList.remove('active'));
            // Añade la clase 'active' a la imagen actual de ESTE contenedor
            images[index].classList.add('active');
        }

        // Función para avanzar a la siguiente imagen de ESTE carrusel
        function nextImage() {
            currentImageIndex++;
            if (currentImageIndex >= images.length) {
                currentImageIndex = 0; // Bucle infinito
            }
            showImage(currentImageIndex);
        }

        // Asegura que la primera imagen empiece visible
        showImage(currentImageIndex);

        // Inicia el intervalo de cambio automático SÓLO para ESTE carrusel
        setInterval(nextImage, intervalTime);
    });
});