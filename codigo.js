// =========================================================================
// CARRUSEL DE IMÁGENES (Solo actúa en index.html)
// =========================================================================
let currentSlide = 0;

function moveCarousel(direction) {
    const track = document.querySelector('.carousel-track');
    if (!track) return; // no hay carrusel en esta página

    const slides = track.querySelectorAll('.carousel-slide');
    if (slides.length === 0) return;

    currentSlide += direction;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    track.style.transform = `translateX(-${currentSlide * 100}%)`;
}

// Auto-reproducción si el carrusel existe en pantalla
setInterval(() => {
    if (document.querySelector('.carousel-track')) {
        moveCarousel(1);
    }
}, 5000);


// =========================================================================
// FILTRO DE CATEGORÍAS (Solo actúa en menu.html)
// =========================================================================
function filterMenu(categoryId, event) {
    // Oculta las categorías del menú
    document.querySelectorAll('.menu-section').forEach(section => section.classList.remove('active'));
    
    // Desactiva los botones de pestañas
    document.querySelectorAll('.menu-tab-btn').forEach(btn => btn.classList.remove('active'));

    // Muestra el seleccionado
    const targetSection = document.getElementById(`cat-${categoryId}`);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    event.currentTarget.classList.add('active');
}