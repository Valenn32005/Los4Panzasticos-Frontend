<script>
    export let data;
    let showMovimientos = false;

    function toggleMovimientos() {
        showMovimientos = !showMovimientos;
    }
</script>

<div class="pokemon-card-container">
    <div class="pokemon-card">
        <div class="pokemon-image-container">
            <div class="pokemon-image-frame">
                <img src={data.pokemon.imagen} alt={data.pokemon.nombre} class="pokemon-image" />
            </div>
        </div>

        <div class="pokemon-details">
            <h2>{data.pokemon.nombre}</h2>
            <p>{data.pokemon.clase_1.nombre}{data.pokemon.clase_2 ? ` / ${data.pokemon.clase_2.nombre}` : ''}</p>
        </div>

        <div class="pokemon-caracteristicas-container">
            <table class="caracteristicas">
                <thead>
                    <tr>
                        <th>Id_pokemon</th>
                        <th>Peso</th>
                        <th>Altura</th>
                        <th>Grupo_huevo_1</th>
                        <th>Grupo_huevo_2</th>
                        <th>Habilidades</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>{data.pokemon.id_pokemon}</td>
                        <td>{(data.pokemon.peso / 10)} kg</td>
                        <td>{(data.pokemon.altura / 10)} m</td>
                        <td>{data.pokemon.egg_group_1.nombre}</td>
                        <td>{data.pokemon.egg_group_2 ? `${data.pokemon.egg_group_2.nombre}` : ''}</td>
                        <td>{data.pokemon.habilidad_1.nombre}{data.pokemon.habilidad_2 ? ` / ${data.pokemon.habilidad_2.nombre}` : ''}</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="pokemon-stats-container">
            <table class="stats">
                <thead>
                    <tr>
                        <th>Hp</th>
                        <th>Attack</th>
                        <th>Defense</th>
                        <th>Special_attack</th>
                        <th>Special_Defense</th>
                        <th>Speed</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>{data.pokemon.stats.hp}</td>
                        <td>{data.pokemon.stats.attack}</td>
                        <td>{data.pokemon.stats.defense}</td>
                        <td>{data.pokemon.stats.special_attack}</td>
                        <td>{data.pokemon.stats.special_defense}</td>
                        <td>{data.pokemon.stats.speed}</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <button on:click="{toggleMovimientos}" class="show-movimientos-btn">
            Ver movimientos que puede aprender
        </button>

        {#if showMovimientos}
        <div class="pokemon-movimientos-container">
            {#if data.pokemon.mov_tipo_huevo.length === 0 && data.pokemon.mov_tipo_maquina.length === 0 && data.pokemon.mov_tipo_lvlup.length === 0}
                <p>No hay movimientos disponibles para este Pokémon.</p>
            {:else}
                <table class="movimientos">
                    <thead>
                        <tr>
                            <th>Tipo</th>
                            <th>Movimiento</th>
                        </tr>
                    </thead>
                    <tbody>
                        {#if data.pokemon.mov_tipo_huevo.length > 0}
                            {#each data.pokemon.mov_tipo_huevo as mov_huevo}
                                <tr>
                                    <td>Huevo</td>
                                    <td style="font-size:20px"><a  class="hover-color" href="/movimientos/{mov_huevo.id_movimiento}">{mov_huevo.nombre}</a></td>
                                </tr>
                            {/each}
                        {:else}
                            <tr>
                                <td>Huevo</td>
                                <td>No hay movimientos de huevo</td>
                            </tr>
                        {/if}
                        {#if data.pokemon.mov_tipo_maquina.length > 0}
                            {#each data.pokemon.mov_tipo_maquina as mov_maquina}
                                <tr>
                                    <td>Máquina</td>
                                    <td><a href="/movimientos/{mov_maquina.id_movimiento}">{mov_maquina.nombre}</a></td>
                                </tr>
                            {/each}
                        {:else}
                            <tr>
                                <td>Máquina</td>
                                <td>No hay movimientos de máquina</td>
                            </tr>
                        {/if}
                        {#if data.pokemon.mov_tipo_lvlup.length > 0}
                            {#each data.pokemon.mov_tipo_lvlup as mov_lvlup}
                                <tr>
                                    <td>Nivel</td>
                                    <td><a href="/movimientos/{mov_lvlup.id_movimiento}">{mov_lvlup.nombre}</a></td>
                                </tr>
                            {/each}
                        {:else}
                            <tr>
                                <td>Nivel</td>
                                <td>No hay movimientos por nivel</td>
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
    .pokemon-card-container {
        display: flex;
        justify-content: center;
        align-items: flex-start;
        height: calc(100vh - 100px);
        padding: 50px 0;
        box-sizing: border-box;
        overflow-y: auto;
    }
    
    .pokemon-card {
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
    
    .pokemon-image-container {
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        margin-bottom: 15px;
    }
    
    .pokemon-image-frame {
        width: 50%;
        height: 100px;
        display: flex;
        justify-content: center;
        align-items: center;
        border: 2px solid #333;
        background-color: rgb(243, 232, 172);
        border-radius: 8px;
        overflow: hidden;
    }
    
    .pokemon-image {
        width: 50%;
        height: 50%;
        object-fit: cover;
    }
    
    .pokemon-details {
        text-align: center;
    }
    
    .pokemon-details h2 { 
        font-size: 1.5rem;
        color: #333;  
        margin: 0;
    }
    
    .pokemon-caracteristicas-container {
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
    .pokemon-stats-container {
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        margin-top: 20px;
    }
    
    .stats {
        width: 90%;
        border-collapse: collapse;
        text-align: center;
    }
    
    .stats th, .stats td {
        padding: 8px 12px;
        border: 1px solid #ccc;
    }
    
    .stats th {
        background-color: #5b72e2;
        color: #333;
    }
    
    .stats td {
        background-color: #fff;
        color: #555;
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
    
    .movimientos {
        width: 90%;
        border-collapse: collapse;
        text-align: center;
    }
    
    .movimientos th, .movimientos td {
        padding: 8px 12px;
        border: 1px solid #ccc;
    }
    
    .movimientos th {
        background-color: #f1f1f1;
        color: #333;
    }
    
    .movimientos td {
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
