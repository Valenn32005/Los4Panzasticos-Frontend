<script>
    export let data;
</script>

<div class="pagina-principal">
    <h1>Esta es la pagina de equipos</h1>

    <h4>Lista de equipos creados:</h4>
    <table>
        <thead>
            <tr>
                <th>ID</th>            
                <th>Nombre</th>
                <th>Generacion</th>
            </tr>
        </thead>
        <tbody>
            {#each data.equipos as equipo}
                <tr>
                    <td>{equipo.id_equipo}</td>
                    <td><a href="/equipos/{equipo.id_equipo}">{equipo.nombre}</a></td>
                    <td>{equipo.generacion}</td>
                </tr>
            {/each}
        </tbody>
     </table>
</div>
 <style>
    .pagina-principal {
        background-color: #f0f0f0;
    }
 </style>