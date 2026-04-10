const formulario = document.getElementById('pokemon-form');
const entrada = document.getElementById('pokemon-input');
const cargando = document.getElementById('loading');
const datosPokemon = document.getElementById('pokemon-data');
const mensajeError = document.getElementById('error-message');

async function buscarPokemon(nombrePokemon) {
    try {
        mostrarCarga();
        ocultarError();
        
        const nombreFormateado = nombrePokemon.toLowerCase().trim();
        
        const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombreFormateado}`);
        
        if (!respuesta.ok) {
            throw new Error(`Pokémon "${nombrePokemon}" no encontrado`);
        }
        
        const datos = await respuesta.json();
        mostrarPokemon(datos);
        
    } catch (error) {
        mostrarError(error.message);
    } finally {
        ocultarCarga();
    }
}

function mostrarPokemon(pokemon) {
    datosPokemon.innerHTML = '';
    
    const htmlPokemon = `
        <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
        <h2>${capitalizarPrimera(pokemon.name)}</h2>
        <div class="pokemon-types">
            ${pokemon.types.map(tipo => 
                `<span class="pokemon-type">${tipo.type.name}</span>`
            ).join('')}
        </div>
        <div class="pokemon-info-group">
            <span class="pokemon-label">Altura:</span> ${pokemon.height / 10} m
        </div>
        <div class="pokemon-info-group">
            <span class="pokemon-label">Peso:</span> ${pokemon.weight / 10} kg
        </div>
        <div class="pokemon-info-group">
            <span class="pokemon-label">ID:</span> #${String(pokemon.id).padStart(3, '0')}
        </div>
    `;
    
    datosPokemon.innerHTML = htmlPokemon;
}

function mostrarCarga() {
    cargando.style.display = 'block';
    datosPokemon.innerHTML = '';
}

function ocultarCarga() {
    cargando.style.display = 'none';
}

function mostrarError(mensaje) {
    mensajeError.textContent = mensaje;
    mensajeError.style.display = 'block';
}

function ocultarError() {
    mensajeError.style.display = 'none';
}

function capitalizarPrimera(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

formulario.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nombrePokemon = entrada.value.trim();
    
    if (!nombrePokemon) {
        mostrarError('Por favor ingresa el nombre de un Pokémon');
        return;
    }
    
    buscarPokemon(nombrePokemon);
});

entrada.addEventListener('input', () => {
    if (mensajeError.style.display !== 'none') {
        ocultarError();
    }
});
