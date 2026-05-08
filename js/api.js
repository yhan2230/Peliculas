// Viendo videos y gracias a sitios web pude lograr investigar acerca de como hacer una api key y tambien como conectarla que es lo que estoy apunto de hacer

const API_KEY = "9dcb5055aebb853e20cbe9852b830132";
const BASE_URL = "https://api.themoviedb.org/3"

//Bien ahora intentare poder buscar peliculas por texto por medio del api

async function buscarPeliculas(query) {
    try {
        const respuesta = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&language=es-ES&query=${query}`);
        const datos = await respuesta.json();
        return datos.results;
    } catch (error) {
        console.error("Error al buscar la peliculas:", error);
        return [];
    }
}

//Ahora bien, para las peliculas populares que se encuentran dentro del carrusel es mas o menos lo mismo solo cambiando la constante de respuesta o mejor dicho el url

async function obtenerPopulares() {
    try {
        const respuesta = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=es-ES&page=1`);
        const datos = await respuesta.json();
        return datos.results;
    } catch (error) {
        console.error("Error al obtener Populares:", error);
        return [];

    }
}