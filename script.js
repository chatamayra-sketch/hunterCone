// Base de datos local para renderizar copias completas en Favoritos
const appDatabase = {
    "biodelicia": {
        title: "BioDelicia",
        desc: "Postres saludables, trufas de avena sin azúcar y dulces naturales.",
        img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&auto=format&fit=crop&q=60",
        info: "<i class='fa-solid fa-phone'></i> +51 987 654 321"
    },
    "modahunter": {
        title: "Moda & Estilo Hunter",
        desc: "Prendas de vestir en tendencia, abrigos y confección textil local.",
        img: "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?w=400&auto=format&fit=crop&q=60",
        info: "<i class='fa-solid fa-phone'></i> +51 912 345 678"
    },
    "multiservicios": {
        title: "Multiservicios El Distrito",
        desc: "Servicios del hogar, fontanería, electricidad y reparaciones garantizadas.",
        img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&auto=format&fit=crop&q=60",
        info: "<i class='fa-solid fa-phone'></i> +51 933 221 100"
    },
    "feria_gastro": {
        title: "Feria Gastronómica Hunter",
        desc: "Platos típicos preparados por los vecinos en la Plaza Principal.",
        img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&auto=format&fit=crop&q=60",
        info: "<span class='app-badge-tag bg-feria'>Feria Distrital</span>"
    },
    "taller_kids": {
        title: "Mini Emprendedores v1.0",
        desc: "Taller interactivo de ideas de negocio innovadoras para niños y jóvenes.",
        img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&auto=format&fit=crop&q=60",
        info: "<span class='app-badge-tag bg-taller'>Talleres</span>"
    }
};

let webFavorites = [];

// Intercambio nativo de pestañas del menú inferior
function switchTab(event, tabId) {
    event.preventDefault();
    const navLinks = document.querySelectorAll('.nav-item-link');
    navLinks.forEach(link => link.classList.remove('active'));
    event.currentTarget.classList.add('active');

    const tabs = document.querySelectorAll('.web-tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
}

// Redirecciones rápidas entre menús manteniendo la barra activa
function switchTabDirect(tabId) {
    const tabs = document.querySelectorAll('.web-tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');

    const navLinks = document.querySelectorAll('.nav-item-link');
    navLinks.forEach(link => link.classList.remove('active'));
    
    if(tabId === 'tab-home') navLinks[0].classList.add('active');
    if(tabId === 'tab-vendors') navLinks[1].classList.add('active');
    if(tabId === 'tab-events') navLinks[2].classList.add('active');
    if(tabId === 'tab-favorites') navLinks[3].classList.add('active');
    if(tabId === 'tab-profile') navLinks[4].classList.add('active');
}

// Lógica de Me Gusta integrada y replicada en toda la app
function toggleWebFavorite(element) {
    const itemId = element.getAttribute('data-id');
    
    // Cambiar estado en todos los botones duplicados que tengan el mismo ID
    const targets = document.querySelectorAll(`[data-id="${itemId}"]`);
    
    if (!webFavorites.includes(itemId)) {
        webFavorites.push(itemId);
        targets.forEach(el => el.classList.add('active'));
    } else {
        webFavorites = webFavorites.filter(id => id !== itemId);
        targets.forEach(el => el.classList.remove('active'));
    }
    
    document.getElementById('fav-count').innerText = webFavorites.length;
    renderWebFavorites();
}

// Renderizador dinámico de tarjetas completas en Favoritos
function renderWebFavorites() {
    const container = document.getElementById('web-fav-container');
    
    if (webFavorites.length === 0) {
        container.innerHTML = `<p class="no-favs-msg">Aún no tienes elementos guardados.</p>`;
        return;
    }
    
    container.innerHTML = '';
    webFavorites.forEach(id => {
        const item = appDatabase[id];
        if (item) {
            container.innerHTML += `
                <div class="app-vendor-card">
                    <div class="fav-heart-btn-inline active" data-id="${id}" onclick="toggleWebFavorite(this)">
                        <i class="fa-solid fa-heart"></i>
                    </div>
                    <img src="${item.img}" alt="${item.title}">
                    <div class="vendor-card-details">
                        <h3>${item.title}</h3>
                        <p class="card-desc">${item.desc}</p>
                        <span class="vendor-contact">${item.info}</span>
                    </div>
                </div>`;
        }
    });
}

// Sistema de búsqueda inteligente por palabras clave
function executeSearch() {
    const query = document.getElementById('search-input').value.toLowerCase().trim();
    if (query === "") return;

    const cards = document.querySelectorAll('.app-vendor-card');
    let foundAny = false;

    cards.forEach(card => {
        const searchKeywords = card.getAttribute('data-search-name');
        if (searchKeywords && searchKeywords.includes(query)) {
            card.style.display = "flex";
            foundAny = true;
        } else if (searchKeywords) {
            card.style.display = "none";
        }
    });

    if (foundAny) {
        switchTabDirect('tab-vendors');
    } else {
        alert("No se encontraron resultados exactos. Volviendo al listado general.");
        cards.forEach(card => card.style.display = "flex");
        switchTabDirect('tab-vendors');
    }
}

// Alertas modales personalizadas para el panel de configuración del vecino
function openProfileSetting(optionName) {
    alert(`⚙️ Módulo: ${optionName}\n\nAbriendo panel interactivo para el vecino en la interfaz de simulación de HunterConecta.`);
}