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

// Track the current index for each carousel
let currentSlideIndices = {
    'carousel-1': 0,
    'carousel-2': 0,
    'carousel-3': 0
};

/**
 * Hides the current slide and shows the next slide for a given carousel.
 * @param {string} carouselId - The ID of the carousel container ('carousel-1', etc.)
 * @param {number} n - The direction to move (always 1 for next slide)
 */
function showSlide(carouselId, n) {
    // Note: We target the inner slides-container for consistency
    const slidesContainer = document.getElementById(carouselId);
    if (!slidesContainer) return;

    const slides = slidesContainer.querySelectorAll('.slide');
    const totalSlides = slides.length;
    let currentIdx = currentSlideIndices[carouselId];

    // Calculate the new index (always moving forward)
    let newIdx = currentIdx + 1;
    if (newIdx >= totalSlides) {
        newIdx = 0; // Wrap around to the start
    }

    // Remove 'active' class from current slide
    if (slides[currentIdx]) {
        slides[currentIdx].classList.remove('active');
    }

    // Add 'active' class to the new slide
    if (slides[newIdx]) {
        slides[newIdx].classList.add('active');
    }

    // Update the index tracker
    currentSlideIndices[carouselId] = newIdx;
}

/**
 * Utility function to call showSlide using the carousel number.
 * @param {number} carouselNum - The number of the carousel (1, 2, or 3)
 * @param {number} n - The direction to move (always 1 for next slide)
 */
function changeSlide(carouselNum, n) {
    showSlide(`carousel-${carouselNum}`, 1);
}

// Initialize all carousels on page load
document.addEventListener('DOMContentLoaded', () => {
    // Display the initial slide (index 0) for all carousels in the QUIEN section
    showSlide('carousel-1', 0);
    showSlide('carousel-2', 0);
    showSlide('carousel-3', 0);
});