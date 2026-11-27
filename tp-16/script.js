
const URL_API = "https://pokeapi.co/api/v2/pokemon";


let desde = 0;


let pokemonCargados = [];


const contenedor = document.getElementById("contenedor");
const spinner = document.getElementById("spinner");
const btnMas = document.getElementById("btnMas");



async function cargarPokemon(cantidad) {

    spinner.classList.remove("d-none");
    btnMas.disabled = true;

    try {
       
        const respuesta = await fetch(URL_API + "?limit=" + cantidad + "&offset=" + desde);
        const datos = await respuesta.json();

       
        const pedidos = datos.results.map(function (pokemon) {
            return fetch(pokemon.url).then(function (res) {
                return res.json();
            });
        });
        const detalles = await Promise.all(pedidos);

       
        detalles.forEach(function (pokemon) {
            pokemonCargados.push(pokemon);
            crearCarta(pokemon);
        });

       
        desde = desde + cantidad;

    } catch (error) {
        console.error(error);
        alert("Hubo un error al cargar los Pokémon. Probá de nuevo.");
    } finally {
       n
        spinner.classList.add("d-none");
        btnMas.disabled = false;
    }
}



function armarTipos(pokemon) {
    let html = "";
    pokemon.types.forEach(function (t) {
        html += `<span class="badge tipo ${t.type.name}">${t.type.name}</span>`;
    });
    return html;
}



function crearCarta(pokemon) {
    const columna = document.createElement("div");
   
    columna.className = "col-6 col-md-4 col-lg-3";

    columna.innerHTML = `
        <div class="card h-100 text-center shadow-sm">
            <img src="${pokemon.sprites.front_default}" class="card-img-top" alt="${pokemon.name}">
            <div class="card-body">
                <p class="text-muted mb-1">#${pokemon.id}</p>
                <h5 class="card-title nombre">${pokemon.name}</h5>
                <div class="mb-2">${armarTipos(pokemon)}</div>
                <button class="btn btn-outline-danger btn-sm" onclick="verDetalle(${pokemon.id})">
                    Ver más info
                </button>
            </div>
        </div>
    `;

    contenedor.appendChild(columna);
}



function verDetalle(id) {
   
    const pokemon = pokemonCargados.find(function (p) {
        return p.id === id;
    });

    
    let habilidades = "";
    pokemon.abilities.forEach(function (a) {
        habilidades += `<li class="nombre">${a.ability.name}</li>`;
    });

    
    let movimientos = "";
    pokemon.moves.slice(0, 4).forEach(function (m) {
        movimientos += `<li class="nombre">${m.move.name}</li>`;
    });

    
    const imagen = pokemon.sprites.other["official-artwork"].front_default || pokemon.sprites.front_default;

    
    document.getElementById("modalTitulo").textContent = "#" + pokemon.id + " " + pokemon.name;
    document.getElementById("modalCuerpo").innerHTML = `
        <div class="text-center">
            <img src="${imagen}" class="imagen-modal" alt="${pokemon.name}">
            <div class="my-2">${armarTipos(pokemon)}</div>
        </div>
        <p><strong>Altura:</strong> ${pokemon.height / 10} m &nbsp; | &nbsp;
           <strong>Peso:</strong> ${pokemon.weight / 10} kg</p>
        <h6>Habilidades</h6>
        <ul>${habilidades}</ul>
        <h6>Movimientos</h6>
        <ul>${movimientos}</ul>
    `;

    
    const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById("modalPokemon"));
    modal.show();
}



btnMas.addEventListener("click", function () {
    cargarPokemon(20);
});


cargarPokemon(151);
