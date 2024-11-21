<script>
    export let data;
</script>

<div class="titulo_cuadro">
<h1>Pokedex</h1>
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
                <td style="font-size:20px"><a class="hover-color" href="/pokemons/{pokemon.id_pokemon}">{pokemon.nombre}</a></td>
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
    h1 {
      text-align: center;
    }
    
    .titulo_cuadro{
        background-color: rgb(255, 255, 255);
        padding: 10px;
        border-radius: 10px;
        margin-top: 50px;
        width: fit-content;
        margin-left: auto;
        margin-right: auto;
        border: 5px solid black;
    }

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

    
    .imagen {
        background-color: rgb(58, 58, 58);  
        padding:10px;
        text-align:center; 
        border-radius:20%;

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
</style>