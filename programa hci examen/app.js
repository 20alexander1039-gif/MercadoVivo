// ============================================================================
// 1. DATOS DE EJEMPLO (MOCK DATA EN ESPAÑOL - PRECIOS EN SOLES S/)
// ============================================================================
const stallsData = [
  {
    number: 1,
    name: "Huerta Don José",
    category: "Verduras y Tubérculos",
    desc: "Papa amarilla, cebolla roja arequipeña, zanahoria y hortalizas frescas del día.",
    img: "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&w=600&q=75"
  },
  {
    number: 2,
    name: "Frutería La Selva",
    category: "Frutas de Estación",
    desc: "Plátano de seda, papaya, mango kent, palta fuerte y cítricos jugosos.",
    img: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=600&q=75"
  },
  {
    number: 3,
    name: "Abarrotes Doña Rosa",
    category: "Abarrotes y Granos",
    desc: "Arroz extra, menestras seleccionadas, quinua orgánica, aceites y especias.",
    img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=75"
  },
  {
    number: 4,
    name: "Avícola San Martín",
    category: "Carnes y Aves",
    desc: "Pollo fresco de granja, pechuga fileteada, pavita y huevos pardos de corral.",
    img: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=600&q=75"
  },
  {
    number: 5,
    name: "Pescadería El Puerto",
    category: "Pescados y Mariscos",
    desc: "Bonito del día, filete de perico, mixtura de mariscos y trucha fresca.",
    img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=75"
  },
  {
    number: 6,
    name: "Quesos y Lácteos Andinos",
    category: "Abarrotes y Lácteos",
    desc: "Queso fresco pasteurizado, mantequilla artesanal, yogurt natural y pan serrano.",
    img: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=600&q=75"
  }
];

const productsData = [
  { id: 1, name: "Papa Amarilla Tumbay", category: "Verduras", price: 4.50, unit: "kg", stallsCount: 5, bestStall: "Puesto 1", emoji: "🥔", inMarket1: true },
  { id: 2, name: "Palta Fuerte Madura", category: "Frutas", price: 7.80, unit: "kg", stallsCount: 4, bestStall: "Puesto 2", emoji: "🥑", inMarket1: true },
  { id: 3, name: "Pechuga de Pollo Fresca", category: "Carnes", price: 14.90, unit: "kg", stallsCount: 3, bestStall: "Puesto 4", emoji: "🍗", inMarket1: true },
  { id: 4, name: "Tomate Italiano", category: "Verduras", price: 3.60, unit: "kg", stallsCount: 6, bestStall: "Puesto 1", emoji: "🍅", inMarket1: true },
  { id: 5, name: "Arroz Extra Añejo", category: "Abarrotes", price: 4.20, unit: "kg", stallsCount: 4, bestStall: "Puesto 3", emoji: "🍚", inMarket1: true },
  { id: 6, name: "Plátano de Seda", category: "Frutas", price: 3.20, unit: "mano", stallsCount: 5, bestStall: "Puesto 2", emoji: "🍌", inMarket1: true },
  { id: 7, name: "Cebolla Roja Arequipeña", category: "Verduras", price: 2.90, unit: "kg", stallsCount: 6, bestStall: "Puesto 1", emoji: "🧅", inMarket1: false },
  { id: 8, name: "Quinua Blanca Perlada", category: "Abarrotes", price: 9.50, unit: "kg", stallsCount: 2, bestStall: "Puesto 3", emoji: "🌾", inMarket1: false },
  { id: 9, name: "Filete de Bonito Fresco", category: "Carnes", price: 11.50, unit: "kg", stallsCount: 2, bestStall: "Puesto 5", emoji: "🐟", inMarket1: false }
];

// Estado global de la aplicación
let selectedProductIds = new Set([1, 2, 3]);
let currentCategory = "Todos";
let searchTerm = "";

// ============================================================================
// 2. NAVEGACIÓN SPA ENTRE VISTAS
// ============================================================================
function navigateTo(viewId) {
  document.querySelectorAll('.view-section').forEach(sec => sec.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

  const targetSection = document.getElementById(`view-${viewId}`);
  const targetBtn = document.querySelector(`.nav-btn[data-view="${viewId}"]`);

  if (targetSection) targetSection.classList.add('active');
  if (targetBtn) targetBtn.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================================================
// 3. VISTA MERCADO: PUESTOS E INFO EXTRA
// ============================================================================
function renderStalls() {
  const container = document.getElementById('stalls-grid');
  container.innerHTML = stallsData.map(stall => `
    <article class="stall-card">
      <div class="stall-img-wrap">
        <img src="${stall.img}" alt="${stall.name}" loading="lazy">
        <span class="stall-number-badge">Puesto ${stall.number}</span>
      </div>
      <div class="stall-body">
        <span class="stall-category">${stall.category}</span>
        <h3>${stall.name}</h3>
        <p>${stall.desc}</p>
      </div>
    </article>
  `).join('');
}

function toggleExtraInfo() {
  const panel = document.getElementById('market-extra-info');
  const btn = document.getElementById('toggle-extra-btn');
  const isOpen = panel.classList.toggle('open');
  btn.textContent = isOpen ? 'Info extra (-)' : 'Info extra (+)';
}

// ============================================================================
// 4. PRODUCTOS Y CATÁLOGO GENERAL
// ============================================================================
function createProductCardHTML(prod) {
  const isAdded = selectedProductIds.has(prod.id);
  return `
    <article class="product-card">
      <div>
        <div class="product-top">
          <div class="product-emoji">${prod.emoji}</div>
          <div class="product-price">
            S/ ${prod.price.toFixed(2)}
            <small>prom. por ${prod.unit}</small>
          </div>
        </div>
        <h4>${prod.name}</h4>
        <p class="product-availability">
          Disponible en <strong>${prod.stallsCount} puestos</strong> · Mejor precio en <strong>${prod.bestStall}</strong>
        </p>
      </div>
      <button
        class="btn ${isAdded ? 'btn-green' : 'btn-outline'} btn-sm btn-full"
        onclick="toggleProductInPlan(${prod.id})">
        ${isAdded ? '✓ En tu Plan de Ruta' : '+ Añadir al Plan'}
      </button>
    </article>
  `;
}

function renderMarketProducts() {
  const container = document.getElementById('market-products-grid');
  const marketSix = productsData.filter(p => p.inMarket1).slice(0, 6);
  container.innerHTML = marketSix.map(createProductCardHTML).join('');
}

function renderCatalogProducts() {
  const container = document.getElementById('catalog-products-grid');
  const filtered = productsData.filter(p => {
    const matchCat = currentCategory === 'Todos' || p.category === currentCategory;
    const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        p.bestStall.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCat && matchSearch;
  });

  document.getElementById('catalog-count').textContent = `${filtered.length} producto(s) encontrados`;
  container.innerHTML = filtered.length
    ? filtered.map(createProductCardHTML).join('')
    : `<p class="subtitle-muted" style="grid-column: 1/-1;">No se encontraron productos con ese criterio.</p>`;
}

function filterCatalog(category, btnEl) {
  currentCategory = category;
  document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  renderCatalogProducts();
}

// ============================================================================
// 5. BÚSQUEDA RÁPIDA GLOBAL
// ============================================================================
function handleGlobalSearch(value) {
  searchTerm = value.trim();
  if (searchTerm.length > 0) {
    navigateTo('productos');
  }
  renderCatalogProducts();
}

// ============================================================================
// 6. PLANIFICADOR DE RUTA DE COMPRAS
// ============================================================================
function toggleProductInPlan(productId) {
  if (selectedProductIds.has(productId)) {
    selectedProductIds.delete(productId);
    showToast('Producto retirado de tu plan');
  } else {
    selectedProductIds.add(productId);
    showToast('Producto añadido a tu plan de ruta');
  }
  syncAllProductViews();
}

function syncAllProductViews() {
  document.getElementById('plan-badge').textContent = selectedProductIds.size;
  document.getElementById('selected-count-label').textContent = selectedProductIds.size;
  renderMarketProducts();
  renderCatalogProducts();
  renderPlanChecklist();
  generateOptimalRoute();
}

function renderPlanChecklist() {
  const container = document.getElementById('plan-checklist');
  container.innerHTML = productsData.map(prod => `
    <label class="check-item">
      <input
        type="checkbox"
        ${selectedProductIds.has(prod.id) ? 'checked' : ''}
        onchange="toggleProductInPlan(${prod.id})"
      />
      <span>${prod.emoji} ${prod.name}</span>
    </label>
  `).join('');
}

function generateOptimalRoute() {
  const address = document.getElementById('home-address').value.trim() || "Tu domicilio";
  const priority = document.getElementById('route-priority').value;
  const chosenProducts = productsData.filter(p => selectedProductIds.has(p.id));

  // Agrupar productos por puesto recomendado
  const groupedByStall = {};
  chosenProducts.forEach(prod => {
    if (!groupedByStall[prod.bestStall]) groupedByStall[prod.bestStall] = [];
    groupedByStall[prod.bestStall].push(prod);
  });

  const stallKeys = Object.keys(groupedByStall).sort();

  // Cálculo dinámico de métricas simuladas
  const baseMinutes = 12 + stallKeys.length * 3;
  const distanceKm = (1.1 + stallKeys.length * 0.15).toFixed(1);
  const savings = (chosenProducts.length * (priority === 'cheapest' ? 2.4 : 1.7)).toFixed(2);

  document.getElementById('metric-time').textContent = `${baseMinutes} min`;
  document.getElementById('metric-dist').textContent = `${distanceKm} km`;
  document.getElementById('metric-save').textContent = `S/ ${savings}`;

  // Actualizar etiquetas del esquema SVG
  document.getElementById('svg-stop-1').textContent = stallKeys[0] || "Pasillo A";
  document.getElementById('svg-stop-2').textContent = stallKeys[1] || "Salida";

  // Construir línea de tiempo paso a paso
  const timeline = document.getElementById('route-timeline');
  if (chosenProducts.length === 0) {
    timeline.innerHTML = `
      <li class="route-step">
        <h4>Selecciona al menos un producto</h4>
        <p>Marca los ingredientes de tu lista en el panel izquierdo para trazar tu recorrido.</p>
      </li>
    `;
    return;
  }

  let stepsHTML = `
    <li class="route-step">
      <h4>1. Salida desde Casa</h4>
      <p><strong>Punto de partida:</strong> ${address} rumbo a Mercado Central #1 (aprox. 9 min a pie).</p>
    </li>
    <li class="route-step">
      <h4>2. Ingreso a Mercado Central #1</h4>
      <p>Acceso por puerta principal Av. La Marina. Recorrido optimizado por cercanía entre pasillos.</p>
    </li>
  `;

  stallKeys.forEach((stallName, index) => {
    const items = groupedByStall[stallName];
    const itemNames = items.map(i => `${i.name} (S/ ${i.price.toFixed(2)})`).join(', ');
    const stallObj = stallsData.find(s => `Puesto ${s.number}` === stallName);
    const stallTitle = stallObj ? `${stallName} — ${stallObj.name}` : stallName;

    stepsHTML += `
      <li class="route-step">
        <h4>${index + 3}. Parada en ${stallTitle}</h4>
        <p>Recoger: <strong>${itemNames}</strong>.</p>
      </li>
    `;
  });

  timeline.innerHTML = stepsHTML;
}

// ============================================================================
// 7. MODAL DE AUTENTICACIÓN Y NOTIFICACIONES TOAST
// ============================================================================
function openAuthModal(mode) {
  const modal = document.getElementById('auth-modal');
  const title = document.getElementById('modal-title');
  const nameGroup = document.getElementById('modal-name-group');
  const submitBtn = document.getElementById('modal-submit-btn');

  if (mode === 'register') {
    title.textContent = 'Crear cuenta en MercadoVivo';
    nameGroup.style.display = 'block';
    submitBtn.textContent = 'Registrarme';
  } else {
    title.textContent = 'Iniciar Sesión';
    nameGroup.style.display = 'none';
    submitBtn.textContent = 'Entrar a MercadoVivo';
  }
  modal.classList.add('open');
}

function closeAuthModal() {
  document.getElementById('auth-modal').classList.remove('open');
}

function handleAuthSubmit(e) {
  e.preventDefault();
  const nameInput = document.getElementById('auth-name').value.trim();
  const emailInput = document.getElementById('auth-email').value.trim();

  if (nameInput) {
    document.getElementById('user-name-display').textContent = nameInput;
    document.getElementById('footer-user-status').textContent = `Sesión activa: ${nameInput}`;
    const initials = nameInput.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
    document.getElementById('profile-avatar-initials').textContent = initials || 'MV';
  }
  if (emailInput) {
    document.getElementById('user-email-display').textContent = emailInput;
  }

  closeAuthModal();
  navigateTo('perfil');
  showToast('¡Bienvenido a MercadoVivo!');
}

let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

// Inicialización al cargar la página
document.addEventListener('DOMContentLoaded', () => {
  renderStalls();
  syncAllProductViews();
});