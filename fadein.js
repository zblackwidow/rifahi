document.addEventListener('DOMContentLoaded', () => {
    // 1. Selecciona TODOS los contenedores de presentación con la misma clase
    const fadeContainers = document.querySelectorAll('.fade-presentation-container');
    const fadeIntervalTime = 7000; // 7 segundos para el cambio

    // 2. Itera sobre cada contenedor encontrado
    fadeContainers.forEach(container => {
        // Inicializa la lógica ESPECÍFICA para ESTE contenedor
        const fadeSlides = container.querySelectorAll('.fade-slide');
        let currentFadeSlideIndex = 0;

        // Función para mostrar la slide de ESTE contenedor
        function showFadeSlide(index) {
            // Remueve 'active' SÓLO de las slides dentro de ESTE contenedor
            fadeSlides.forEach(slide => slide.classList.remove('active'));
            // Añade 'active' a la slide actual de ESTE contenedor
            fadeSlides[index].classList.add('active');
        }

        // Función para avanzar a la siguiente slide de ESTE contenedor
        function nextFadeSlide() {
            currentFadeSlideIndex++;
            if (currentFadeSlideIndex >= fadeSlides.length) {
                currentFadeSlideIndex = 0; // Vuelve al inicio (bucle)
            }
            showFadeSlide(currentFadeSlideIndex);
        }

        // Si el contenedor tiene slides, se inicializa:
        if (fadeSlides.length > 0) {
            // Asegura que la primera slide esté visible al cargar
            // Nota: Se asume que el HTML ya tiene la primera slide con 'active',
            // pero esto garantiza el estado inicial.
            showFadeSlide(currentFadeSlideIndex); 

            // Inicia el cambio automático de slides SÓLO para ESTE contenedor
            setInterval(nextFadeSlide, fadeIntervalTime);
        }
    });

    // NOTA: Si también tienes los carruseles sincronizados, su lógica debe ir aquí también,
    // fuera de este bucle `fadeContainers.forEach`.
    
    /* // Lógica para Carruseles Sincronizados (si la necesitas)
    const carousels = document.querySelectorAll('.carousel-container');
    // ... aquí iría la lógica advanceAllCarousels() y el setInterval único ...
    */
});