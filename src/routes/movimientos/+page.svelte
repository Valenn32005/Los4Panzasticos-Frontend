<script>
    export let data;
</script>

<div class="pagina-principal">
    <h1 class="titulo">MOVIMIENTOS</h1>
    
    <table>
        <thead>
            <tr>
                <th>ID</th>
                <th>Movimiento</th>
                <th>Tipo</th>
            </tr>
        </thead>
        <tbody>
            {#each data.movimientos as movimiento}
                <tr>
                    <td>{movimiento.id_movimiento}</td>
                    <td><a class="hover-color" href="/movimientos/{movimiento.id_movimiento}">{movimiento.nombre}</a></td>
                    <td>{movimiento.tipo}</td>
                </tr>
            {/each}
        </tbody>
    </table>
</div>

<style>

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
    }

    /* Tabla */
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

    /* Estilos para los enlaces */
    .hover-color {
        text-decoration: none;
        color: black; 
        transition: all 0.3s ease;
    }

    .hover-color:hover {
        color: #ff5733;
        font-size: 17px;
    }

    /* Media Queries */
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

</style>
