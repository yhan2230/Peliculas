//Aqui llevare el codigo de los favoritos

// Primero lo mismo de siempre mostrar los favoritos pero esta vez en la pagina de favoritos no en el index

function mostrarFavoritos() {
  const contenedor = document.getElementById("lista-favoritos");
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

// Necesito ejecutarlo cuando entre a la pagina
mostrarFavoritos();
