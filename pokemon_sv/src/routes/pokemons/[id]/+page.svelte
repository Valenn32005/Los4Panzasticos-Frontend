<script>
    export let data;
</script>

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
            <td><img src={data.pokemon.imagen} alt={data.pokemon.nombre} /></td>
            <td>{data.pokemon.nombre}</td>
            <td>{(data.pokemon.peso / 10)} kg</td>
            <td>{(data.pokemon.altura / 10)} m</td>
            <td>
                {data.pokemon.clase_1.nombre}
                {data.pokemon.clase_2 ? ` / ${data.pokemon.clase_2.nombre}` : ''}
            </td>
        </tr>
    </tbody>
</table>