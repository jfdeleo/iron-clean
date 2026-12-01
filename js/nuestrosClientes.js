const grillaStyles = `
  .grilla-clientes {
    font-family: 'Lato', sans-serif;
    width: 100%;
    margin: 0 auto;
  }

  .grilla-clientes__titulo {
    font-family: 'Playfair Display', serif;
    font-size: 2rem;
    font-weight: 900;
    color: #0d1b2a;
    margin-bottom: 2rem;
    text-align: center;
  }

  .grilla-clientes__grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--gap-logo, 1rem);
    width: 100%;
    margin: 0 auto;
  }

  .grilla-clientes__item {
    /* Ancho exacto para que entren "columnas" por fila */
    width: calc((100% - (var(--columnas, 3) - 1) * var(--gap-logo, 1rem)) / var(--columnas, 3) - 0.5px);
    background: #fff;
    border-radius: 12px;
    border: 1px solid rgba(0,0,0,0.07);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: var(--padding-logo, 0.5rem);
    overflow: hidden;
    transition: box-shadow 0.2s, transform 0.2s;
    box-sizing: border-box;
    aspect-ratio: 4 / 3;
    min-width: 0;
  }

  .grilla-clientes__item:hover {
    box-shadow: 0 4px 20px rgba(0,0,0,0.10);
    transform: translateY(-2px);
  }

  .grilla-clientes__img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    opacity: 0.7;
    transition: filter 0.2s, opacity 0.2s;
  }

  .grilla-clientes__item:hover .grilla-clientes__img {
    filter: grayscale(0%);
    opacity: 1;
  }

  @media (max-width: 640px) {
    .grilla-clientes__item {
      width: 100%;
      aspect-ratio: 16 / 9;
    }
  }
`;

(function() {
    if (document.getElementById('ic-grilla-clientes-styles')) return;
    const tag = document.createElement('style');
    tag.id = 'ic-grilla-clientes-styles';
    tag.textContent = grillaStyles;
    document.head.appendChild(tag);
})();

export default {
    name: 'GrillaClientes',
    props: {
        titulo:   { type: String, default: ''  },
        logos:    { type: Array,  required: true },
        // Cantidad de columnas por fila; las filas completas ocupan todo el ancho
        // y la última fila (si queda incompleta) se centra.
        columnas: { type: Number, default: 3   },
        // Espacio entre el logo y el borde de la tarjeta.
        padding:  { type: String, default: '0.5rem' },
        // Espacio entre tarjetas.
        gap:      { type: String, default: '1rem' },
    },
    computed: {
        estiloGrid() {
            return {
                '--columnas': this.columnas,
                '--padding-logo': this.padding,
                '--gap-logo': this.gap,
            };
        },
    },
    template: `
    <div class="grilla-clientes">
      <h2 v-if="titulo" class="grilla-clientes__titulo">{{ titulo }}</h2>
      <div class="grilla-clientes__grid" :style="estiloGrid">
        <div
          v-for="(logo, i) in logos"
          :key="i"
          class="grilla-clientes__item"
        >
          <img
            :src="logo"
            :alt="'Cliente ' + (i + 1)"
            class="grilla-clientes__img"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  `,
};