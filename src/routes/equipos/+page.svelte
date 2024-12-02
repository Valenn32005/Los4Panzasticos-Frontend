<script>
    export let data;
</script>
<div class="pagina-principal">
    <h1 class="titulo">EQUIPOS</h1>
    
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
                    <td><a class="hover-color" href="/equipos/{equipo.id_equipo}">{equipo.nombre}</a></td>
                    <td>{equipo.generacion}</td>
                </tr>
            {/each}
        </tbody>
    </table>
    <button class="button" on:click={() => location.href = '/equipos/crear_equipo'}>Crear Equipo</button>
</div>
<style>

    body {
        font-family: 'Roboto', sans-serif;
        background-color: #f9f9f9;
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        color: #333;
    }

    .titulo {
        text-align: center;
        font-family: 'Press Start 2P', cursive;  
        font-size: 50px;  
        margin-top: 40px;
        color: #FF0000;
        text-transform: uppercase;
        letter-spacing: 3px;
    }

    .pagina-principal {
        padding: 20px;
        background-color: #f9f9f9;
        display: lock;
        text-align: center;
    }


    table {
        margin: 30px auto;
        border-collapse: collapse;
        width: 80%;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }

    th, td {
        text-align: center;
        padding: 15px;
        border: 1px solid #f1f1f1;
        font-size: 16px;
    }

    th {
        background-color: #ff5733;
        color: white;
    }

    td {
        background-color: #fff4e6;
    }

    tr:nth-child(even) td {
        background-color: #ffebd1; 
    }

    tr:hover {
        background-color: #f8c7b7;  
    }

    .hover-color {
        text-decoration: none;
        color: black; 
        transition: all 0.3s ease;
    }

    .hover-color:hover {
        color: #ff5733;
        font-size: 17px;
    }

    @media (max-width: 768px) {
        table {
            width: 95%;
        }

        th, td {
            font-size: 14px;
            padding: 10px;
        }

        .titulo {
            font-size: 35px;
        }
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

</style>