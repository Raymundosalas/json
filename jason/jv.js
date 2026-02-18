fetch("jason.json")
  .then(response => response.json())
  .then(data => {
    mostrarDatos(data);
  })
  .catch(error => console.log(error));

function mostrarDatos(datos) {
  const tabla = document.querySelector("#tablaPeliculas tbody");
  tabla.innerHTML = "";

  datos.forEach(pelicula => {
    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${pelicula.nombre}</td>
      <td>${pelicula.anio}</td>
      <td>${pelicula.genero}</td>
    `;

    tabla.appendChild(fila);
  });
}
