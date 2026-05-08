// En este apartado voy a llevar todo lo que tenga que ver con las peliculas favoritas

// Ahora necesito agregar, eliminar, guardar y obtener los favoritos para seguir con el codigo

function obtenerFavoritos() {
  return JSON.parse(localStorage.getItem("favoritos")) || [];
}

function guardarFavoritos(favoritos) {
  localStorage.setItem("favoritos", JSON.stringify(favoritos));
}

function agregarFavorito(pelicula) {
  const favoritos = obtenerFavoritos();

  
  const existe = favoritos.some(f => f.id === pelicula.id);
  if (existe) return;
  //Esto evita que se repitan las peliculas o se dupliquen

  favoritos.push(pelicula);
  guardarFavoritos(favoritos);
  alert("⭐ Película agregada a favoritos");
  // Y este codigo saltara una alerta que me informara cuando la pelicula fue agregada a favoritos
}

function eliminarFavorito(id) {
  let favoritos = obtenerFavoritos();
  favoritos = favoritos.filter(p => p.id !== id);
  guardarFavoritos(favoritos);
  mostrarFavoritos();
}



