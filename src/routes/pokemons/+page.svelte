<script>
    import Typeahead from "svelte-typeahead";
    
    let { data } = $props();
  
    let pokemonPre = $state({})
  
    function goToPokemonPage() {
      window.location.href = `/pokemons/${pokemonPre.id_pokemon}`;
    }
  
  </script>
    
    <h1 class="titulo">Pokedex</h1>
    <p style="margin-left:10px; font-size: 24px; margin-bottom: 5px;">Buscar pokemones</p>
    <Typeahead
      style="margin-left:10px; width: 300px; border: 1px solid #ccc; border-radius: 5px; font-size: 14px; display: flex;"
      hideLabel
      placeholder="Buscar pokemon por nombre"
      data={data.pokemons}
      extract={(pokemon) => `${pokemon.id_pokemon} - ${pokemon.nombre}`}
      on:select={({ detail }) => pokemonPre = detail.original}
    />
    {#if pokemonPre && pokemonPre.id_pokemon}
      <button class="search-button" onclick={goToPokemonPage}> Buscar</button>
    {/if}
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
            <td>{(pokemon.peso / 10)} kg</td>
            <td>{(pokemon.altura / 10)} m</td>
            <td>
              {pokemon.clase_1.nombre}
              {pokemon.clase_2 ? ` / ${pokemon.clase_2.nombre}` : ''}
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
    
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');
    
      .titulo {
        text-align: center;
        font-family: 'Press Start 2P', cursive;  
        font-size: 50px;  
        margin-top: 30px;
        color: #FF0000;  
      }
    
      .pokemon_table {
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
    
      .imagen {
        background-color: rgb(203, 202, 202);  
        padding: 10px;
        text-align: center; 
        border-radius: 20%;
      }
    
      .hover-color {
        text-decoration: none;
        color: black; 
        transition: color 0.3s ease;
      }
    
      .hover-color:hover {
        color: blue;
      }
    
      .pokemon_table img {
        display: block;
        margin: 0 auto;  
        max-width: 80px;  
        max-height: 80px;  
        object-fit: contain;  
      }
  
      .search-button {
        margin:10px;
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