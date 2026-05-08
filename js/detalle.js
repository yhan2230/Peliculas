// El apartado del codigo de detalles

// Tuve que verme un video de ayuda ya que ocupaba traerme el parametro del id con una url
const params = new URLSearchParams(window.location.search);
const idPelicula = params.get("id");

// Aqui llamare al api para tener los detalles de las peliculas
async function obtenerDetalle() {
  try {
    const respuesta = await fetch(`${BASE_URL}/movie/${idPelicula}?api_key=${API_KEY}&language=es-ES&append_to_response=videos,credits`);
    const datos = await respuesta.json();
    mostrarDetalle(datos);
  } catch (error) {
    console.error("Error al obtener el detalle:", error);
  }
}

// Y ahora la mostrare en la pantalla de detalles una vez que tengo los detalles del API
function mostrarDetalle(peli) {
  const contenedor = document.getElementById("detalle-pelicula");
  const poster = peli.poster_path ? `https://image.tmdb.org/t/p/w500${peli.poster_path}` : "../img/no-image.jpg";

  // Ahora si la pelicula tiene un trailer en youtube lo agregare
  const video = peli.videos.results.find(v => v.type === "Trailer" && v.site === "YouTube");
  const trailer = video ? `https://www.youtube.com/embed/${video.key}` : null;

  // Ahora agregare los actores a la descripcion de la pelicula
  const actores = peli.credits.cast.slice(0, 3).map(a => a.name).join(", ");

  //decidi que fueran nada más 3 actores


  //ahora el contenedor con toda la informacion de la APi, como el genero actores fechas o hasta calificacion 

  contenedor.innerHTML = `
    <div class="row align-items-center">
      <div class="col-md-4">
        <img src="${poster}" class="img-fluid rounded shadow" alt="${peli.title}">
      </div>
      <div class="col-md-8">
        <h2>${peli.title}</h2>
        <p><strong>Fecha de estreno:</strong> ${peli.release_date}</p>
        <p><strong>Géneros:</strong> ${peli.genres.map(g => g.name).join(", ")}</p>
        <p><strong>Actores principales:</strong> ${actores}</p>
        <p class="mt-3">${peli.overview || "Sin descripción disponible."}</p>
        <p><strong>Calificación:</strong> ⭐ ${peli.vote_average.toFixed(1)}</p>
      <button class="btn btn-warning mt-3"
  onclick='agregarFavorito({
    id: ${peli.id},
    titulo: "${peli.title}",
    poster: "${poster}"
  })'>
  ⭐ Agregar a favoritos
</button>

      </div>
    </div>

    ${trailer ? `
      <div class="mt-5">
        <h4>Tráiler</h4>
        <div class="ratio ratio-16x9">
          <iframe src="${trailer}" frameborder="0" allowfullscreen></iframe>
        </div>
      </div>` : ""}
  `;

}

// por ultimo ocupo llamar la funcion cuando este se cargue
obtenerDetalle();
