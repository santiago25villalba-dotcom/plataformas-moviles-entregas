const URL_API = "https://dragonball-api.com/api/characters";

let pagina = 1;

let totalPaginas = 1;

let personajesCargados = [];

const contenedor = document.getElementById("contenedor");
const spinner = document.getElementById("spinner");
const btnMas = document.getElementById("btnMas");
const mensajeError = document.getElementById("mensajeError");


async function cargarPersonajes() {
    
    spinner.classList.remove("d-none");
    btnMas.disabled = true;
    mensajeError.textContent = "";

    try {
     
        const respuesta = await fetch(URL_API + "?page=" + pagina);

        if (!respuesta.ok) {
            throw new Error("la API respondió con el código " + respuesta.status);
        }

        const datos = await respuesta.json();

        datos.items.forEach(function (personaje) {
            personajesCargados.push(personaje);
            crearCarta(personaje);
        });

        totalPaginas = datos.meta.totalPages;

        pagina = pagina + 1;

    } catch (error) {
        console.error(error);
        mensajeError.textContent = "No se pudieron cargar los personajes: " + error.message;
    } finally {

        spinner.classList.add("d-none");

        if (pagina > totalPaginas) {
            btnMas.classList.add("d-none");
        } else {
            btnMas.disabled = false;
        }
    }
}

function crearCarta(personaje) {
    const columna = document.createElement("div");
    columna.className = "col-6 col-md-4 col-lg-3";

    columna.innerHTML = `
        <div class="card h-100 text-center shadow-sm">
            <img src="${personaje.image}" class="card-img-top" alt="${personaje.name}">
            <div class="card-body">
                <h5 class="card-title">${personaje.name}</h5>
                <p class="mb-2"><span class="badge bg-warning text-dark">${personaje.race}</span></p>
                <button class="btn btn-outline-warning btn-sm" onclick="verDetalle(${personaje.id})">
                    Ver más info
                </button>
            </div>
        </div>
    `;

    contenedor.appendChild(columna);
}

function verDetalle(id) {

    const personaje = personajesCargados.find(function (p) {
        return p.id === id;
    });

    document.getElementById("modalTitulo").textContent = personaje.name;
    document.getElementById("modalCuerpo").innerHTML = `
        <div class="text-center mb-3">
            <img src="${personaje.image}" class="imagen-modal" alt="${personaje.name}">
        </div>
        <p><strong>Raza:</strong> ${personaje.race}</p>
        <p><strong>Género:</strong> ${personaje.gender}</p>
        <p><strong>Afiliación:</strong> ${personaje.affiliation}</p>
        <p><strong>Ki:</strong> ${personaje.ki}</p>
        <p><strong>Ki máximo:</strong> ${personaje.maxKi}</p>
        <p><strong>Descripción:</strong> ${personaje.description}</p>
    `;

    const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById("modalPersonaje"));
    modal.show();
}

btnMas.addEventListener("click", function () {
    cargarPersonajes();
});

cargarPersonajes();
