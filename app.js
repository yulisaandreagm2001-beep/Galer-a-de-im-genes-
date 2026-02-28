/**
 * EJERCICIO 1: Galería con imágenes 
 */
const characters = [
    { name: "Tanjiro Kamado", desc: "Usuario de la Respiración del Agua.", img: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==" },
    { name: "Nezuko Kamado", desc: "Demonio que protege a los humanos.", img: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==" },
    { name: "Zenitsu Agatsuma", desc: "Dominador de la Respiración del Rayo.", img: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z/CfoR4ADoMBf999f1wAAAABJRU5ErkJggg==" },
    { name: "Inosuke Hashibira", desc: "Creador de la Respiración de la Bestia.", img: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==" },
    { name: "Kyojuro Rengoku", desc: "El Pilar de la Llama.", img: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==" },
    { name: "Shinobu Kocho", desc: "El Pilar del Insecto.", img: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==" },
    { name: "Giyu Tomioka", desc: "El Pilar del Agua.", img: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==" },
    { name: "Muzan Kibutsuji", desc: "El Rey de los Demonios.", img: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==" },
    { name: "Tengen Uzui", desc: "El Pilar del Sonido.", img: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==" },
    { name: "Mitsuri Kanroji", desc: "El Pilar del Amor.", img: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==" }
];

function initGallery() {
    const container = document.getElementById('gallery-container');
    if (!container) return;

    // Inyectamos el contenido. 
    const realUrls = [
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Tanjiro",
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Nezuko",
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Zenitsu",
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Inosuke",
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Rengoku",
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Shinobu",
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Giyu",
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Muzan",
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Tengen",
        "https://api.dicebear.com/7.x/avataaars/svg?seed=Mitsuri"
    ];

    container.innerHTML = characters.map((char, i) => `
        <div class="photo-card">
            <div class="image-wrapper">
                <img src="${realUrls[i]}" alt="${char.name}" 
                     style="background: #333;" 
                     onerror="this.src='${char.img}'">
            </div>
            <div class="info">
                <h3>${char.name}</h3>
                <p>${char.desc}</p>
            </div>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', initGallery);