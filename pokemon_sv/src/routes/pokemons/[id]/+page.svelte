<script>
    export let pokemon;
</script>

{#if pokemon}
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
        <tr>
            <td><img src={pokemon.imagen} alt={pokemon.nombre}></td>
            <td>{pokemon.nombre}</td>
            <td>{(pokemon.peso / 10)} kg</td>
            <td>{(pokemon.altura / 10)} m</td>
            <td>
                {pokemon.clase_1.nombre}
                {pokemon.clase_2 ? ` / ${pokemon.clase_2.nombre}` : ''}
            </td>
        </tr>
    </tbody>
</table>
{:else}
<p>Cargando...</p>  <!-- Mensaje cuando los datos aún no están disponibles -->
{/if}
