<script>
    export let data;
    let showPokemones = false;

    function togglePokemones() {
        showPokemones = !showPokemones;
    }    
</script>

<div class="movimiento-card-container">
    <div class="movimiento-card">
        <div class="movimiento-details">
            <h2>{data.movimiento.nombre}</h2>
            <p>Generacion {data.movimiento.generacion}</p>
        </div>

        <div class="movimiento-caracteristicas-container">
            <table class="caracteristicas">
                <thead>
                    <tr>
                        <th>Id_movimiento</th>
                        <th>Tipo</th>
                        <th>Potencia</th>
                        <th>Precision</th>
                        <th>Usos</th>
                        <th>Categoria</th>
                        <th>Efecto</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>{data.movimiento.id_movimiento}</td>
                        <td>{data.movimiento.tipo}</td>
                        <td>{data.movimiento.potencia}</td>
                        <td>{data.movimiento.precision}</td>
                        <td>{data.movimiento.usos}</td>
                        <td>{data.movimiento.categoria}</td>
                        <td>{data.movimiento.effect}</td>                        
                    </tr>
                </tbody>
            </table>
        </div>
        <button on:click="{togglePokemones}" class="show-movimientos-btn">
            Ver Pokemones que pueden aprender este movimiento
        </button>

        {#if showPokemones}
            <div class="pokemon-movimientos-container">
                {#if data.movimiento.pokemones_por_egg.length === 0 && data.movimiento.pokemones_por_lvlup.length === 0 && data.movimiento.pokemones_por_maquina.length === 0}
                    <p>No hay pokemones disponibles para este movimiento.</p>
                {:else}
                    <table class="pokemones">
                        <thead>
                            <tr>
                                <th>Tipo</th>
                                <th>Pokemon</th>
                            </tr>
                        </thead>
                        <tbody>
                            {#if data.movimiento.pokemones_por_egg.length > 0}
                                {#each data.movimiento.pokemones_por_egg as pokemon_huevo}
                                    <tr>
                                        <td>Huevo</td>
                                        <td style="font-size:20px"><a  class="hover-color" href="/pokemons/{pokemon_huevo.id_pokemon}">{pokemon_huevo.nombre}</a></td>
                                    </tr>
                                {/each}
                            {:else}
                                <tr>
                                    <td>Huevo</td>
                                    <td>Pokemones no encontrados</td>
                                </tr>
                            {/if}
                            {#if data.movimiento.pokemones_por_lvlup.length > 0}
                                {#each data.movimiento.pokemones_por_lvlup as pokemon_lvlup}
                                    <tr>
                                        <td>Nivel</td>
                                        <td style="font-size:20px"><a  class="hover-color" href="/pokemons/{pokemon_lvlup.id_pokemon}">{pokemon_lvlup.nombre}</a></td>
                                    </tr>
                                {/each}
                            {:else}
                                <tr>
                                    <td>Nivel</td>
                                    <td>Pokemones no encontrados</td>
                                </tr>
                            {/if}
                            {#if data.movimiento.pokemones_por_maquina.length > 0}
                                {#each data.movimiento.pokemones_por_maquina as pokemon_maquina}
                                    <tr>
                                        <td>Maquina</td>
                                        <td style="font-size:20px"><a  class="hover-color" href="/pokemons/{pokemon_maquina.id_pokemon}">{pokemon_maquina.nombre}</a></td>
                                    </tr>
                                {/each}
                            {:else}
                                <tr>
                                    <td>Maquina</td>
                                    <td>Pokemones no encontrados</td>
                                </tr>
                            {/if}                            
                        </tbody>
                    </table>
                {/if}
            </div>
        {/if}

    </div>
</div>

<style>
    .movimiento-card-container {
        display: flex;
        justify-content: center;
        align-items: flex-start;
        height: calc(100vh - 100px);
        padding: 50px 0;
        box-sizing: border-box;
        overflow-y: auto;
    }

    .movimiento-card {
        width: 600px;
        background-color: #f1f1f1;
        border-radius: 10px;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        align-items: center;
        padding: 20px;
        overflow: hidden;
        max-height: none;
    }

    .movimiento-details {
        text-align: center;
    }

    .movimiento-details h2 { 
        font-size: 1.5rem;
        color: #333;  
        margin: 0;
    }

    .movimiento-caracteristicas-container {
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        margin-top: 20px;
    }

    .caracteristicas {
        width: 90%;
        border-collapse: collapse;
        text-align: center;
    }

    .caracteristicas th, .caracteristicas td {
        padding: 8px 12px;
        border: 1px solid rgb(11, 9, 9);
    }

    .caracteristicas th {
        background-color: #5b72e2;
        color: #333;
    }

    .caracteristicas td {
        background-color: #fff;
        color: #555;
    }
    .caracteristicas td:first-child, .caracteristicas th:first-child {
        width: 40px;
        word-wrap: break-word;
    }
    .show-movimientos-btn {
        background-color: #4CAF50;
        color: white;
        padding: 10px 20px;
        border: none;
        border-radius: 5px;
        font-size: 16px;
        cursor: pointer;
        margin-top: 20px;
        transition: background-color 0.3s ease;
    }

    .show-movimientos-btn:hover {
        background-color: #45a049;
    }

    .pokemon-movimientos-container {
        margin-top: 20px;
        width: 100%;
        display: flex;
        justify-content: center;
        overflow-y: auto;
        max-height: 300px;
    }

    .pokemones {
        width: 90%;
        border-collapse: collapse;
        text-align: center;
    }

    .pokemones th, .pokemones td {
        padding: 8px 12px;
        border: 1px solid #ccc;
    }

    .pokemones th {
        background-color: #f1f1f1;
        color: #333;
    }

    .pokemones td {
        background-color: #fff;
        color: #555;
    }

    .hover-color {
            text-decoration: none;
            color: black; 
            transition: color 0.3s ease;
    }

    .hover-color:hover {
        color: blue;
    }
</style>
