

const mapArea = document.getElementById("map-area");

if (!mapArea) {
  throw new Error("No se encuentra el contenedor #map-area");
}

// Construcción dinámica del menú
const drawer = document.createElement("aside");

drawer.id = "tools-drawer";
drawer.setAttribute("aria-label", "Menú");
drawer.setAttribute("aria-hidden", "true");

drawer.innerHTML = `
  <div class="drawer-header">
    <h2></h2>

    <button
      id="tools-close"
      type="button"
      aria-label="Cerrar menú"
    >
      &times;
    </button>
  </div>

  <nav class="drawer-tools" aria-label="Seleccionar herramienta">
    <button class="drawer-tool active" data-tool="galeria">
      📷 Galería de fotos
    </button>

    <button class="drawer-tool" data-tool="tejar">
      🏡 El Tejar
    </button>

    <button class="drawer-tool" data-tool="anuncios">
      📌 Tablón de anuncios
    </button>

    <button class="drawer-tool" data-tool="herramienta4">
      🧭 Herramienta 4
    </button>
  </nav>

  <section
    id="drawer-content"
    class="drawer-content"
    aria-live="polite"
  ></section>
`;

// Botón flotante para desplegar la cortina
const toggleButton = document.createElement("button");

toggleButton.id = "tools-toggle";
toggleButton.type = "button";
toggleButton.textContent = "☰ Menú";
toggleButton.setAttribute("aria-controls", "tools-drawer");
toggleButton.setAttribute("aria-expanded", "false");

const cabecera_menu = document.getElementById("visor-header");
mapArea.appendChild(toggleButton);
mapArea.appendChild(drawer);

// Abrir y cerrar la cortina al pulsar el botón
toggleButton.addEventListener("click", () => {
  if (drawer.classList.contains("is-open")) {
    closeDrawer();
  } else {
    openDrawer();
  }
});

const closeButton = drawer.querySelector("#tools-close");
const content = drawer.querySelector("#drawer-content");
const toolButtons = drawer.querySelectorAll(".drawer-tool");

// Contenido inicial de cada herramienta
const tools = {
  galeria: {
    title: "Galería de fotos",
    html: `
      <p>Explora las fotografías de Espacio Azuel.</p>
      <div class="photo-gallery">
        <p>Aquí puedes incorporar tu galería de imágenes.</p>
      </div>
    `
  },

  tejar: {
    title: "El Tejar",
    html: `
      <p>Información sobre El Tejar.</p>
      <p>
        Añade aquí textos, fotografías, enlaces o información
        relacionada con este espacio.
      </p>
    `
  },

  anuncios: {
    title: "Tablón de anuncios",
    html: `
      <p>Noticias, avisos y próximas actividades.</p>

      <article class="notice">
        <h4>Bienvenidos a Espacio Azuel</h4>
        <p>
          Este espacio está preparado para publicar anuncios
          y novedades.
        </p>
      </article>
      <p>El próximo sábado día 31. Noche de Teatro al aire fresco en el Tejar a cargo del grupo de Teatro de Azuel.</p>
    `
  },

  herramienta4: {
    title: "Herramienta 4",
    html: `
      <p>Este espacio queda disponible para una nueva herramienta.</p>
    `
  }
};

// Abrir y cerrar la cortina
function updateOpenLayersSize() {
  // Esperar a que termine la transición de la cortina
  setTimeout(() => {
    document.dispatchEvent(
      new CustomEvent("visor:drawer-changed")
    );
  }, 320);
}

function openDrawer() {
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  toggleButton.setAttribute("aria-expanded", "true");

  toggleButton.classList.add("is-open");
  toggleButton.textContent = "Cerrar menú";

  updateOpenLayersSize();
}

function closeDrawer() {
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  toggleButton.setAttribute("aria-expanded", "false");

  toggleButton.classList.remove("is-open");
  toggleButton.textContent = "☰ Menú";

  updateOpenLayersSize();
}

closeButton.addEventListener("click", closeDrawer);

// Cambiar el contenido sin recargar el visor
function selectTool(toolId) {
  const tool = tools[toolId];

  if (!tool) return;

  content.innerHTML = `
    <h3>${tool.title}</h3>
    ${tool.html}
  `;

  toolButtons.forEach((button) => {
    const selected = button.dataset.tool === toolId;

    button.classList.toggle("active", selected);
    button.setAttribute("aria-current", selected ? "page" : "false");
  });
}

toolButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectTool(button.dataset.tool);
  });
});

// Cerrar la cortina con Escape
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeDrawer();
  }
});

// Mostrar la primera herramienta al iniciar
selectTool("galeria");