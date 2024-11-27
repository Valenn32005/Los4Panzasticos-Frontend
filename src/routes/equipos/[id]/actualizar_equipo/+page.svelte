<script>
    import { writable } from 'svelte/store';
    import Typeahead from "svelte-typeahead";

    export let data;

    let totalIntegrantes = 0;
    let equipo = writable({
        nombre: '',
        generacion: 0,
        pokemones_a_crear: []
    });

    function agregarIntegrante() {
        equipo.update(s => {
            s.pokemones_a_crear.push({ 
                id_pokemon_base: 0,
                evs: {
                    hp: 0,
                    attack: 0,
                    defense: 0,
                    special_attack: 0,
                    special_defense: 0,
                    speed: 0
                },
                "id_naturaleza": 0,
                "id_movimiento_1": 0,
                "id_movimiento_2": null,
                "id_movimiento_3": null,
                "id_movimiento_4": null
            });
            totalIntegrantes = totalIntegrantes + 1;
            return s;
        });
    }
    function quitarIntegrante(index) {
        equipo.update(s => {
            s.pokemones_a_crear.splice(index, 1);
            totalIntegrantes = totalIntegrantes - 1;
            return s;
        });
    }

</script>

<div class="pagina-principal">
    <h1>ACTUALIZAR EQUIPO</h1>
    <form class="equipo-form" method="PUT" action="?/update">
        <label>
            Nombre del Equipo:
            <input
                    name="nombre"
                    type="text"
                    bind:value={$equipo.nombre}
                    autocomplete="off"
            />
        </label>
        <br>
        <br>
        <label>
            Generacion del Equipo:
            <input
                    name="generacion"
                    type="number"
                    bind:value={$equipo.generacion}
                    autocomplete="off"
            />
        </label>
        <div>
            <input type="hidden" name="pokemones_a_crear" value={JSON.stringify($equipo.pokemones_a_crear)} />
                <h3> INTEGRANTES </h3>
                {#each $equipo.pokemones_a_crear as pokemon_equipo, index}
                    <fieldset>
                        <legend>Pokemon {index + 1}</legend>
                        <Typeahead
                        label="Seleccionar Pokemon Base"
                        placeholder={`Buscar Pokemon Base por nombre`}
                        data={data.pokemones}
                        extract={(pokemon_equipo) => `${pokemon_equipo.nombre}`}
                        on:select={({ detail })=> pokemon_equipo.id_pokemon_base = detail.original.id_pokemon}
                        inputAfterSelect='clear'
                        />
                        <div>
                        <label for="id_pokemon_base-{index}">ID Pokemon Base:</label>
                            <input
                                id="id_pokemon_base-{index}"
                                type="number"
                                bind:value={pokemon_equipo.id_pokemon_base}
                                required
                            />
                        </div>
                        <div>
                            <label for="id_naturaleza-{index}">Naturaleza:</label>
                            <input
                                id="id_naturaleza-{index}"
                                type="number"
                                bind:value={pokemon_equipo.id_naturaleza}
                                required
                            />
                        </div>
                        <div>
                            <label for="id_movimiento_1-{index}">Movimiento 1:</label>
                            <input
                                id="id_movimiento_1-{index}"
                                type="number"
                                bind:value={pokemon_equipo.id_movimiento_1}
                                required
                            />
                        </div>
                        <div>
                            <label for="id_movimiento_2-{index}">Movimiento 2:</label>
                            <input
                                id="id_movimiento_2-{index}"
                                type="number"
                                bind:value={pokemon_equipo.id_movimiento_2}
                                
                            />
                        </div>
                        <div>
                            <label for="id_movimiento_3-{index}">Movimiento 3:</label>
                            <input
                                id="id_movimiento_3-{index}"
                                type="number"
                                bind:value={pokemon_equipo.id_movimiento_3}
                                
                            />
                        </div>
                        <div>
                            <label for="id_movimiento_4-{index}">Movimiento 4:</label>
                            <input
                                id="id_movimiento_4-{index}"
                                type="number"
                                bind:value={pokemon_equipo.id_movimiento_4}
                                
                            />
                        </div>
                        <div>
                            <h2>EV</h2>
                            <label for="hp-{index}">HP:</label>
                            <input
                                id="hp-{index}"
                                type="number"
                                bind:value={pokemon_equipo.evs.hp}
                                required
                            />
                        </div>
                        <div>
                            <label for="attack-{index}">Ataque:</label>
                            <input
                                id="attack-{index}"
                                type="number"
                                bind:value={pokemon_equipo.evs.attack}
                                required
                            />
                        </div>
                        <div>
                            <label for="defense-{index}">Defensa:</label>
                            <input
                                id="defense-{index}"
                                type="number"
                                bind:value={pokemon_equipo.evs.defense}
                                required
                            />
                        </div>
                        <div>
                            <label for="special_attack-{index}">Ataque Especial:</label>
                            <input
                                id="special_attack-{index}"
                                type="number"
                                bind:value={pokemon_equipo.evs.special_attack}
                                required
                            />
                        </div>
                        <div>
                            <label for="special_defense-{index}">Defensa Especial:</label>
                            <input
                                id="special_defense-{index}"
                                type="number"
                                bind:value={pokemon_equipo.evs.special_defense}
                                required
                            />
                        </div>
                        <div>
                            <label for="speed-{index}">Velocidad:</label>
                            <input
                                id="speed-{index}"
                                type="number"
                                bind:value={pokemon_equipo.evs.speed}
                                required
                            />
                        </div>
                        <button type="button" on:click={() => quitarIntegrante(index)}>
                           Quitar Integrante
                        </button>
                    </fieldset>
                {/each}
        </div>
        <button type="button" on:click={agregarIntegrante} disabled={totalIntegrantes >=6}>
            Agregar Integrante
        </button>

        <button>Actualizar</button>
    </form>
</div>

 <style>

    form {
        max-width: 500px;
        margin: auto;
    }
    fieldset {
        border: 1px solid #ccc;
        padding: 1em;
        margin-bottom: 1em;
    }
    button {
        margin-top: 1em;
        width: 100px;
    }
    .equipo-form{
        display: flex;
        flex-direction: column;
        justify-content: center;
    }
    .pagina-principal {
        background-color: #f0f0f0;
    }
 </style>