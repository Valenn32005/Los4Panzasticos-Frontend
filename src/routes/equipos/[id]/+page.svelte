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
                    <h3><a href="/pokemones/{pokemon.id_pokemon_base}" class="hover-color">{pokemon.pokemon_base.nombre}</a></h3>                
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
                                    <td class="hover-name"><a href="/moves/{movimiento.id_movimiento}">{movimiento.nombre}</a></td>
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
</div>

<style>

    .hover-color {
        text-decoration: none; /* Elimina el subrayado del enlace */
        color: white; /* Color inicial del texto */
        transition: color 0.3s ease; /* Añade una animación suave al cambiar el color */
    }
    
    .hover-color:hover {
        color: black; /* Cambia el color cuando pasas el mouse por encima */
    }

    .app {
        background-color: #f0f0f0; /* Cambia este color por el que desees */
        margin: 0; /* Asegúrate de que no haya márgenes */
        padding: 0;
        font-family: Arial, sans-serif; /* Opcional: define una fuente global */
    }

    .titulo{
        font-size: 2.5rem; /* Ajusta el tamaño de la fuente */
        color: #333; /* Cambia el color del texto */
        text-align: center; /* Centra el texto */
        font-weight: bold; /* Haz el texto más grueso */
        text-transform: uppercase; /* Convierte el texto a mayúsculas */
        margin-bottom: 20px; /* Añade espacio inferior */
        background-color: #f0f0f0; /* Fondo claro */
        padding: 10px 20px; /* Espaciado interno */
    }

    .sub-titulo{
        font-size: 1.5rem; /* Tamaño para el subtítulo */
        color: #333; /* Color más tenue */
        text-align: center; /* Centra el subtítulo */
        margin-top: 10px; /* Espaciado superior */
        font-style: italic; /* Hace el texto en cursiva */
    }

    .texto-pokemones {
        display: inline-block;
        background-color: #f9f9f9; /* Fondo claro */
        border: 1px solid #ddd; /* Borde sutil */
        border-radius: 5px; /* Bordes redondeados */
        padding: 5px;
        margin: 5px 0; /* Separación entre elementos */
        font-size: 14px; /* Ajuste del tamaño de fuente */
        font-family: Arial, sans-serif; /* Fuente clara */
        color: #333; /* Texto más oscuro */
        box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.1); /* Sombra para dar profundidad */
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
        gap: 10px; /* Reduce el espacio entre tarjetas */
        justify-content: center;
        padding: 15px;
    }

    .img-table{
        margin: 10px;
        background-color: #fcdeb8d8;
        border: 2px solid #000; /* Agrega un borde */
        border-radius: 100px; /* Define el radio de los bordes */
    }

    .lista-vertical {
        background-color: rgba(13, 114, 182, 0.623);
        width: 250px; /* Tamaño consistente para las tarjetas */
        max-width: 100%; /* Permite adaptarse al contenedor */
        padding: 10px;
        box-sizing: border-box; /* Asegura que los paddings no afecten el ancho total */
        margin: 0 auto; /* Centra la tarjeta */
        border: 2px solid #000; /* Agrega un borde */
        border-radius: 10px; /* Define el radio de los bordes */
        overflow: hidden; /* Oculta el desbordamiento del contenido */
    }

    .header-rojo {
        background-color: #f35c5c;
        color: white;
        padding: 10px;
        text-align: center;
        border: 2px solid #f35c5c; /* Agrega un borde */
        border-radius: 10px; /* Define el radio de los bordes */
        box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.1);
    }


    .lista-vertical img {
        display: block; /* Convierte la imagen en un elemento de bloque */
        margin: 0 auto; /* Centra horizontalmente la imagen */
        max-width: 100px; /* Ajusta el tamaño máximo de la imagen */
        height: auto; /* Mantén la proporción de la imagen */
    }

    .moves table {
        width: 100%; /* La tabla ocupa todo el ancho del contenedor */
        border-collapse: collapse;
        margin-top: 10px;
    }

    .moves th,
    .moves td {
        font-size: 12px;
        border: 1px solid #ddd; /* Bordes alrededor de las celdas */
        padding: 8px; /* Espaciado dentro de las celdas */
        text-align: left; /* Alinea el texto a la izquierda */
        word-wrap: break-word; /* Permite que el texto largo se ajuste a la celda */
        white-space: normal; /* Permite que el texto ocupe varias líneas */
    }

    .moves th {
        background-color: #f4f4f4; /* Color de fondo para los encabezados */
        font-weight: bold; /* Hace el texto del encabezado más grueso */
    }

    .moves a {
        text-decoration: none;
        color: #000;
        transition: color 0.3 ease;
    }

    .moves a:hover {
        color: rgb(127, 53, 247); /* Cambia el color cuando pasas el mouse por encima */
    }

    .moves tr {
        background-color: #f4f4f4;
    }
    .moves tr:hover {
        background-color: #f1f1f1; /* Efecto de hover en las filas */
    }
</style>