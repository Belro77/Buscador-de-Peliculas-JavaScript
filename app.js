let API_KEY = "82dc7af";

async function buscarPeliculas() {
  const texto = document.getElementById("buscador").value;

  if (texto === "") {
    alert("Escribí una película");
    return;
  }

  try {
    const res = await fetch(`https://www.omdbapi.com/?s=${texto}&apikey=${API_KEY}`);
    const data = await res.json();

    console.log(data);

    if (data.Response === "False") {
      throw new Error("No se encontraron resultados");
    }

    mostrarPeliculas(data.Search);

  } catch (error) {
    document.getElementById("resultados").innerHTML = `<p>${error.message}</p>`;
  }
}

// ✅ ESTA FUNCIÓN ES CLAVE
function mostrarPeliculas(peliculas) {
  const contenedor = document.getElementById("resultados");
  contenedor.innerHTML = "";

  peliculas.forEach(peli => {
    const div = document.createElement("div");
    div.classList.add("card");

    div.innerHTML = `
      <img src="${peli.Poster !== "N/A" ? peli.Poster : 'https://via.placeholder.com/200'}">
      <h3>${peli.Title}</h3>
      <p>${peli.Year}</p>
    `;

    contenedor.appendChild(div);
  });
}