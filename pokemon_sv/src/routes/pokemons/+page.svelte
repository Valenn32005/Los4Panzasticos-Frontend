<script>
    export let data;
    let searchQuery = '';

    function handleSearch() {
        if (searchQuery.trim() !== '') {
            const pokemon = data.pokemons.find(p => p.nombre.toLowerCase() === searchQuery.trim().toLowerCase());

            if (pokemon) {
                window.location.href = `/pokemons/${pokemon.id_pokemon}`;
            }
        }
    }
</script>

<!-- Título sin el cuadrado -->
<h1 class="titulo">Pokedex</h1>

<!-- Contenedor del buscador -->
<div class="search-container">
    <input 
        type="text" 
        bind:value={searchQuery} 
        placeholder="Buscar Pokémon por nombre..." 
        class="search-input"
        on:input="{handleSearch}" 
    />
    <button on:click="{handleSearch}" class="search-button">Buscar</button>
</div>

<table class="pokemon_table">
    <thead>
        <tr>
            <th>Imagen</th>
            <th>Nombre</th>
            <th>Peso</th>
            <th>Altura</th>
            <th>Tipo</th>
        </tr>
    </thead>
    <tbody>
        {#each data.pokemons as pokemon}
            <tr>
                <td>
                    <div class="imagen">
                        <img src="{pokemon.imagen}" alt="{pokemon.nombre}">
                    </div>
                </td>
                <td style="font-size:20px">
                    <a class="hover-color" href="/pokemons/{pokemon.id_pokemon}">{pokemon.nombre}</a>
                </td>
                <td>{(pokemon.peso/10)} kg</td>
                <td>{(pokemon.altura/10)} m</td>
                <td>
                    {pokemon.clase_1.nombre}
                    {pokemon.clase_2 ? ` / ${pokemon.clase_2.nombre}` : ''}
                </td>
            </tr>
        {/each}
    </tbody>
</table>

<style>
    /* Importando la tipografía de Google Fonts */
    @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');

    /* Estilos para el título */
    .titulo {
        text-align: center;
        font-family: 'Press Start 2P', cursive;  /* Usando la fuente retro */
        font-size: 50px;  /* Haciendo el tamaño más grande */
        margin-top: 30px;
        color: #FF0000;  /* Color rojo como en los juegos de Pokémon */
    }

    /* Estilos para la tabla de Pokémon */
    .pokemon_table{
      width: 55%;
      border-collapse: collapse;
      margin: 20px auto;
      text-align: center; 
    }
  
    .pokemon_table th,
    .pokemon_table td {
      padding: 10px;
      border: 3px solid #262629;  
    }

    .pokemon_table th {
        font-size: 20px;  
        background-color: #f54242;
        color: white;
        font-weight: bold;
    }

    .pokemon_table td {
        background-color: rgb(238, 230, 187); 
    }

    /* Estilos para la imagen de los Pokémon */
    .imagen {
        background-color: rgb(203, 202, 202);  
        padding:10px;
        text-align:center; 
        border-radius:20%;
    }

    /* Estilos para los enlaces */  
    .hover-color {
        text-decoration: none;
        color: black; 
        transition: color 0.3s ease;
    }

    .hover-color:hover {
        color: blue;
    }

    /* Estilos para las imágenes de la tabla */
    .pokemon_table img {
        display: block;
        margin: 0 auto;  
        max-width: 80px;  
        max-height: 80px;  
        object-fit: contain;  
    }

    /* Estilos para el contenedor del buscador */
    .search-container {
        display: flex;
        justify-content: flex-end;
        margin: 20px;
    }

    .search-input {
        padding: 10px;
        font-size: 16px;
        margin-right: 10px;
        border-radius: 5px;
        border: 1px solid #ccc;
        width: 250px;
    }

    .search-button {
        padding: 10px 20px;
        font-size: 16px;
        background-color: #4CAF50;
        color: white;
        border: none;
        border-radius: 5px;
        cursor: pointer;
    }

    .search-button:hover {
        background-color: #45a049;
    }
</style>
