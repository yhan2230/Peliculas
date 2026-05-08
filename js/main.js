// EN este campo voy a llevar mi Main de js, como buscar peliculas por nombres, el carrusel de peliculas destacadas y etc

//Quiero empezar por cargar las pelis principales o destcadas del carrusel
document.addEventListener("DOMContentLoaded", async () => {
  const peliculasPopulares = await obtenerPopulares();
  mostrarCarrusel(peliculasPopulares);
  mostrarFavoritos();

  //Una vez terminado las peliculas populares, voy al buscar la pelicula por medio del nombre 

  const btnBuscar = document.getElementById("btn-buscar");
  btnBuscar.addEventListener("click", async () => {
    const input = document.getElementById("input-busqueda").value;

    //Aquí agregare esta linea de codigo que me hara un spinner de carga a la hora de buscar peliculas

    const loader = document.getElementById("loader");
    loader.style.display = "block";

    const resultados = await buscarPeliculas(input);
    mostrarResultados(resultados);

    //Aquí hare que el spineer desaparezca una vez cargadas las peliculas
    loader.style.display = "none";

  });
});

// falta mostrar los resultados en la apgina web 

function mostrarResultados(peliculas) {
  const contenedor = document.getElementById("resultados");
  contenedor.innerHTML = "";

  peliculas.forEach(peli => {
    const poster = peli.poster_path ? `https://image.tmdb.org/t/p/w500${peli.poster_path}` : "img/no-image.jpg";
    contenedor.innerHTML += `
      <div class="col-6 col-md-3">
        <div class="card bg-dark text-light h-100">
          <img src="${poster}" class="card-img-top" alt="${peli.title}">
          <div class="card-body">
            <h6 class="card-title">${peli.title}</h6>
            <button class="btn btn-warning w-100" onclick="verDetalle(${peli.id})">Ver más</button>
          </div>
        </div>
      </div>
    `;
  });
}

//ahora mostrar el carrusel de peliculas

function mostrarCarrusel(peliculas) {
  const contenedor = document.getElementById("carrusel-content");
  contenedor.innerHTML = "";

  peliculas.slice(0, 5).forEach((peli, i) => {
    const active = i === 0 ? "active" : "";
    const poster = peli.backdrop_path ? `https://image.tmdb.org/t/p/w1280${peli.backdrop_path}` : "img/no-image.jpg";
    contenedor.innerHTML += `
      <div class="carousel-item ${active}">
        <img src="${poster}" class="d-block w-100 rounded" alt="${peli.title}">
        <div class="carousel-caption">
          <h5>${peli.title}</h5>
          <p>${peli.overview}</p>
        </div>
      </div>
    `;
  });
}

//En el main estare trayendo codgio para enlazarlos con los detalles y favoritos, como hare ahora con los detalles

function verDetalle(id) {
  window.location.href = `pages/detalle.html?id=${id}`;
}

//Ahora van los favortios para mostrarlos en el index

function mostrarFavoritos() {
  const contenedor = document.getElementById("favoritos");
  if (!contenedor) return;

  const favoritos = obtenerFavoritos();
  contenedor.innerHTML = "";

  if (favoritos.length === 0) {
    contenedor.innerHTML = "<p class='text-center'>No hay favoritos aún.</p>";
    return;
  }

  favoritos.forEach(peli => {
    contenedor.innerHTML += `
      <div class="col-6 col-md-3">
        <div class="card bg-dark text-light h-100">
          <img src="${peli.poster}" class="card-img-top">
          <div class="card-body text-center">
            <h6>${peli.titulo}</h6>
            <button class="btn btn-danger btn-sm mt-2"
              onclick="eliminarFavorito(${peli.id})">
              ❌ Quitar
            </button>
          </div>
        </div>
      </div>
    `;
  });
}





