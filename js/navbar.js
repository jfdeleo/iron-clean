const navbarStyles = `
  /* Item activo: desktop (subrayado) */
  @media (min-width: 992px) {
    .navbar .nav-link.active {
      color: #fff;
      font-weight: 700;
      box-shadow: inset 0 -2px 0 #f0c040;
    }
  }

  /* Item activo: mobile (borde lateral) */
  @media (max-width: 991.98px) {
    .navbar .nav-link.active {
      color: #f0c040;
      font-weight: 700;
      border-left: 3px solid #f0c040;
      padding-left: 0.75rem;
    }
  }

  /* Botón "Más" cuando la página actual está dentro del dropdown */
  .navbar .nav-link.navbar-toggler.active {
    border-color: #f0c040;
  }

  /* Links del dropdown */
  .ic-nav-dropdown-link {
    display: block;
    padding: 0.5rem 1.25rem;
    color: rgba(255,255,255,0.8);
    text-decoration: none;
    font-size: 0.88rem;
    transition: background 0.2s, color 0.2s;
  }

  .ic-nav-dropdown-link:hover {
    background: rgba(255,255,255,0.08);
    color: #fff;
  }

  .ic-nav-dropdown-link.active {
    color: #f0c040;
    font-weight: 700;
    background: rgba(240,192,64,0.08);
  }
`;

(function() {
    if (document.getElementById('ic-navbar-styles')) return;
    const tag = document.createElement('style');
    tag.id = 'ic-navbar-styles';
    tag.textContent = navbarStyles;
    document.head.appendChild(tag);
})();

// Convierte un link tipo "#/servicios" en "/servicios".
// Devuelve null si no es un link interno (ej: https://..., mailto:, etc.)
function normalizarRuta(link) {
    if (typeof link !== 'string' || !link.startsWith('#')) return null;
    let ruta = link.slice(1).split('?')[0];
    if (!ruta.startsWith('/')) ruta = '/' + ruta;
    if (ruta.length > 1 && ruta.endsWith('/')) ruta = ruta.slice(0, -1);
    return ruta;
}

export default {
    name: "navbar",
    props: {
        logo:      { type: String, default: null      },
        items:     { type: Array,  default: () => []  },
        dropdowns: { type: Array,  default: () => []  },
    },
    data() {
        return {
            masAbierto: false,
            esMobile: window.innerWidth < 992,
            // Respaldo por si el navbar no tiene acceso a $route
            hashActual: window.location.hash,
        };
    },
    computed: {
        // En mobile mostramos todos juntos, en desktop solo items normales
        itemsVisibles() {
            return this.esMobile ? [...this.items, ...this.dropdowns] : this.items;
        },

        // Ruta actual: usa Vue Router si está disponible, si no el hash de la URL
        rutaActual() {
            if (this.$route && this.$route.path) {
                return normalizarRuta('#' + this.$route.path);
            }
            return normalizarRuta(this.hashActual || '#/');
        },

        // El botón "Más" se marca si la página actual es una de sus opciones
        masActivo() {
            return this.dropdowns.some((item) => this.esActivo(item));
        },
    },
    methods: {
        toggleMas() { this.masAbierto = !this.masAbierto; },
        cerrar()    { this.masAbierto = false; },
        onResize()  { this.esMobile = window.innerWidth < 992; },
        onHashChange() { this.hashActual = window.location.hash; },

        esActivo(item) {
            const ruta = normalizarRuta(item.link);
            return ruta !== null && ruta === this.rutaActual;
        },
    },
    mounted() {
        document.addEventListener('click', this.cerrar);
        window.addEventListener('resize', this.onResize);
        window.addEventListener('hashchange', this.onHashChange);
        window.addEventListener('popstate', this.onHashChange);
    },
    beforeUnmount() {
        document.removeEventListener('click', this.cerrar);
        window.removeEventListener('resize', this.onResize);
        window.removeEventListener('hashchange', this.onHashChange);
        window.removeEventListener('popstate', this.onHashChange);
    },
    template: `
    <nav class="navbar navbar-expand-lg navbar-dark px-3" style="background: #0d1b2a;">

      <a class="navbar-brand d-flex align-items-center" href="#">
        <img v-if="logo" :src="logo" alt="Logo" class="navbar-logo" />
        <span v-else class="navbar-wordmark" style="font-family: 'Playfair Display', serif;">
          IRON CLEAN
          <div style="font-size:0.75rem;font-weight:300;opacity:0.7;font-style:italic;letter-spacing:0.04em;">
            Eficiencia en el manejo de soluciones.
          </div>
        </span>
      </a>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarMenu"
        aria-controls="navbarMenu"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse justify-content-end" id="navbarMenu">
        <ul class="navbar-nav align-items-lg-center">

          <!-- En mobile: todos juntos. En desktop: solo items normales -->
          <li v-for="(item, index) in itemsVisibles" :key="'item-' + index" class="nav-item">
            <a
              class="nav-link"
              :class="{ active: esActivo(item) }"
              :aria-current="esActivo(item) ? 'page' : null"
              :href="item.link"
            >{{ item.name }}</a>
          </li>

          <!-- Botón Más con dropdown (solo en desktop) -->
          <li v-if="!esMobile && dropdowns.length" class="nav-item" style="position:relative;" @click.stop="toggleMas">
            <a
              class="nav-link d-flex align-items-center gap-1 navbar-toggler"
              :class="{ active: masActivo }"
              href="#"
              @click.prevent
            >
              <span class="navbar-toggler-icon"></span>
              <span style="font-size:0.65rem;transition:transform 0.2s;" :style="masAbierto ? 'transform:rotate(180deg)' : ''"></span>
            </a>

            <ul
              v-show="masAbierto"
              style="
                position: absolute;
                top: 100%;
                right: 0;
                min-width: 200px;
                background: #0d1b2a;
                border: 0.5px solid rgba(255,255,255,0.12);
                border-radius: 10px;
                padding: 0.5rem 0;
                list-style: none;
                margin: 0;
                z-index: 1000;
                box-shadow: 0 8px 24px rgba(0,0,0,0.3);
              "
            >
              <li v-for="(item, i) in dropdowns" :key="i">
                <a
                  class="ic-nav-dropdown-link"
                  :class="{ active: esActivo(item) }"
                  :aria-current="esActivo(item) ? 'page' : null"
                  :href="item.link"
                >
                  {{ item.name }}
                </a>
              </li>
            </ul>
          </li>

        </ul>
      </div>

    </nav>
  `,
};