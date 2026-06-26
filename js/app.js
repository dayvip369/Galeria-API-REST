const gallery = document.getElementById("gallery");

// API oficial de imágenes de la NASA
const url = "https://images-api.nasa.gov/search?q=galaxy&media_type=image";

async function cargarImagenes() {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Error ${response.status}`);
    }

    const data = await response.json();

    mostrarImagenes(data.collection.items);

  } catch (error) {
    console.error(error);
    gallery.innerHTML = `
      <p class="text-center text-red-500 text-xl">
        Error al cargar las imágenes.
      </p>
    `;
  }
}

function mostrarImagenes(imagenes) {

  gallery.innerHTML = "";

  imagenes.forEach(item => {

    // Comprobar que existe una imagen
    if (!item.links || item.links.length === 0) return;

    const titulo = item.data[0].title;
    const descripcion = item.data[0].description || "Sin descripción.";
    const imagen = item.links[0].href;

    const card = document.createElement("div");

    card.className =
      "bg-gray-900 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition duration-300";

    card.innerHTML = `
      <img
        src="${imagen}"
        alt="${titulo}"
        class="w-full h-48 object-cover"
      >

      <div class="p-4">
        <h2 class="text-lg font-bold mb-2">
          ${titulo}
        </h2>

        <p class="text-gray-400 text-sm">
          ${descripcion.substring(0,120)}...
        </p>
      </div>
    `;

    gallery.appendChild(card);

  });

}

cargarImagenes();