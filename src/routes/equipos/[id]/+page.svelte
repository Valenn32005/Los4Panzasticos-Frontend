<script>
    export let data;
</script>

<div class="app">
    <h1 class="titulo">{data.equipo.nombre} - Generación {data.equipo.generacion}</h1>
    <h2 class="sub-titulo">Integrantes:</h2>
    <div class="lista-horizontal">
        {#each data.equipo.pokemons_equipo as pokemon}
            <div class="lista-vertical">
                <div class="header-rojo">
                    <h3><a href="/pokemons/{pokemon.id_pokemon_base}" class="hover-color">{pokemon.pokemon_base.nombre}</a></h3>                
                </div>
                <div class="img-table">
                    <img src ={pokemon.pokemon_base.imagen} alt="{pokemon.pokemon_base.nombre}"/>
                </div>
                <p class="texto-pokemones">Id base: {pokemon.id_pokemon_base}</p><br>               
                <p class="texto-pokemones">Id integrante: {pokemon.id_pokemon_equipo}</p><br>
                <p class="texto-pokemones">Naturaleza: {pokemon.naturaleza.nombre}</p><br>
                <div class="evs">
                    <p class="texto-pokemones">Evs:</p>
                    <ul class="texto">
                        <li>HP {pokemon.evs.hp}</li>
                        <li>DEF {pokemon.evs.defense}</li>
                        <li>ATK {pokemon.evs.attack}</li>
                        <li>SPD {pokemon.evs.speed}</li>
                        <li>S-DEF {pokemon.evs.special_defense}</li>
                        <li>S-ATK {pokemon.evs.special_attack}</li>
                    </ul>
                </div>
                <div class="moves">
                    <p class="texto-pokemones">Movimientos:</p>                    
                    <table style="text_align">
                        <thead>
                            <tr>
                                <th>Nombre</th>            
                                <th>Tipo</th>
                                <th>Effect</th>
                            </tr>
                        </thead>
                        <tbody>
                            {#each [pokemon.movimiento_1,pokemon.movimiento_2,pokemon.movimiento_3,pokemon.movimiento_4].filter(mov => mov !== null) as movimiento}
                                <tr>
                                    <td class="hover-name"><a href="/movimientos/{movimiento.id_movimiento}">{movimiento.nombre}</a></td>
                                    <td>{movimiento.tipo}</td>
                                    <td>{movimiento.effect}</td>
                                </tr>
                            {/each}
                        </tbody>
                     </table>
                </div>
            </div>
        {/each}
    </div>
    <br>
    <button class="button" on:click={() => location.href = `/equipos/${data.id_equipo}/actualizar_equipo`}>Actualizar Equipo</button>
    <br>
    <br>
    <form method="POST" action="?/eliminar_equipo">
        <button class="button-eliminar" on:click={goto('/equipos')}>Eliminar</button>
    </form>
    <br>
</div>


<style>

    .hover-color {
        text-decoration: none; 
        color: white; 
        transition: color 0.3s ease; 
    }
    
    .hover-color:hover {
        color: black; 
    }

    .app {
        background-color: #f0f0f0; 
        margin: 0; 
        padding: 0;
        font-family: Arial, sans-serif; 
        display: block;
        text-align: center;
    }

    .titulo{
        font-size: 2.5rem; 
        color: #333; 
        text-align: center;
        font-weight: bold;
        text-transform: uppercase; 
        margin-bottom: 20px; 
        background-color: #f0f0f0; 
        padding: 10px 20px; 
    }

    .sub-titulo{
        font-size: 1.5rem; 
        color: #333;
        text-align: center; 
        margin-top: 10px; 
        font-style: italic; 
    }

    .texto-pokemones {
        display: inline-block;
        background-color: #f9f9f9; 
        border: 1px solid #ddd; 
        border-radius: 5px; 
        padding: 5px;
        margin: 5px 0;
        font-size: 14px;
        font-family: Arial, sans-serif;
        color: #333;
        box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.1);
    }

    .texto{
        text-align: left;
        width: 50%;
        background-color: #f9f9f9;
        border: 1px;
        border-radius: 5px;
        font-family: Arial, sans-serif;
        font-size: 14px;
        color: #333;
        box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.1);
    }

    .lista-horizontal {
        display: flex;
        flex-wrap: wrap;
        gap: 10px; 
        justify-content: center;
        padding: 15px;
    }

    .img-table{
        margin: 10px;
        background-color: #fcdeb8d8;
        border: 2px solid #000; 
        border-radius: 100px; 
    }

    .lista-vertical {
        background-color: rgba(13, 114, 182, 0.623);
        width: 250px; 
        max-width: 100%; 
        padding: 10px;
        box-sizing: border-box; 
        margin: 0 auto;
        border: 2px solid #000; 
        border-radius: 10px; 
        overflow: hidden; 
    }

    .header-rojo {
        background-color: #f35c5c;
        color: white;
        padding: 10px;
        text-align: center;
        border: 2px solid #f35c5c; 
        border-radius: 10px; 
        box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.1);
    }


    .lista-vertical img {
        display: block; 
        margin: 0 auto; 
        max-width: 100px; 
        height: auto;
    }

    .moves table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 10px;
    }

    .moves th,
    .moves td {
        font-size: 12px;
        border: 1px solid #ddd;
        padding: 8px; 
        text-align: left; 
        word-wrap: break-word;
        white-space: normal; 
    }

    .moves th {
        background-color: #f4f4f4; 
        font-weight: bold;
    }

    .moves a {
        text-decoration: none;
        color: #000;
        transition: color 0.3 ease;
    }

    .moves a:hover {
        color: rgb(127, 53, 247);
    }

    .moves tr {
        background-color: #f4f4f4;
    }
    .moves tr:hover {
        background-color: #f1f1f1; 
    }
    .button{
        padding: 12px 15px;
        background-color: #f0f0f0;
        border: 2px solid #76D35F;
        color: black;

        border-radius: 4px;
        font-size: 20px;
        transition-duration: 1s;
    }

    .button:hover{
        background-color: #76D35F;
        color: black;
    }

    .button-eliminar{
        padding: 12px 15px;
        background-color: #f0f0f0;
        border: 2px solid #FF3605;
        color: black;

        border-radius: 4px;
        font-size: 20px;
        transition-duration: 1s;
    }

    .button-eliminar:hover{
        background-color: #FF3605;
        color: black;
    }
</style>