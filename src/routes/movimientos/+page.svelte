<script>
  import Typeahead from "svelte-typeahead";
  
  let { data } = $props();

  let movimientoPre = $state({})

  function goToPokemonPage() {
    window.location.href = `/movimientos/${movimientoPre.id_movimiento}`;
  }
</script>

<div class="pagina-principal">
    <h1 class="titulo">MOVIMIENTOS</h1>
    <p style="margin-left:10px; font-size: 24px; margin-bottom: 5px;">Buscar movimientos</p>
    <Typeahead
      style="margin-left:10px; width: 300px; border: 1px solid #ccc; border-radius: 5px; font-size: 14px; display: flex;"
      hideLabel
      placeholder="Buscar movimiento por nombre"
      data={data.movimientos}
      extract={(movimiento) => `${movimiento.id_movimiento} - ${movimiento.nombre}`}
      on:select={({ detail }) => movimientoPre = detail.original}
    />
    {#if movimientoPre && movimientoPre.id_movimiento}
      <button class="search-button" onclick={goToPokemonPage}> Buscar</button>
    {/if}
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

    .search-button {
      margin:10px;
      padding: 10px 20px;
      font-size: 16px;
      background-color: #4CAF50;
      color: white;
      border: none;
      border-radius: 5px;
      cursor: pointer;
    }
  
    .search-button:hover {
      background-color: #45a049;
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