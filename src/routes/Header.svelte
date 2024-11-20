<header class="seccion1">
    <nav class="barra-navegacion">
        <ul>
            <!-- Logo de la página -->
            <li><img src="/images/86EFCE9F-0F6B-4C83-AE0D-9F8FC802699C.webp" alt="Logo de la página" width="45" height="45"></li>

            <!-- Botones de navegación -->
            <li><button class="btn" on:click={() => location.href = '/'}>Inicio</button></li>
            <li><button class="btn" on:click={() => location.href = '/pokemones/'}>Pokemon</button></li>
            <li><button class="btn" on:click={() => location.href = '/equipos/'}>Equipos</button></li>
            <li><button class="btn" on:click={() => location.href = '#movimientos'}>Movimientos</button></li>
            <li><button class="btn" on:click={() => window.location.href = 'https://www.pokemon.com/el/noticias-pokemon'}>Noticias</button></li>

            <!-- Logo o imagen adicional -->
            <li><img src="/images/images.png" alt="Imagen adicional" width="100" height="45"></li>
        </ul>
    </nav>
</header>

<style>
/* Estilos generales para asegurarse que el header ocupe toda la parte superior */
    .seccion1 {
        background-color: #ff5733;
        padding: 10px 20px;
        width: 100%;
        top: 0; 
        left: 0; 
        z-index: 1000; 
    }
    
    /* Barra de navegación */
    .barra-navegacion {
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 5px 0;
        width: 100%; 
    }
    
    .barra-navegacion ul {
        list-style-type: none;
        margin: 0;
        padding: 0;
        display: flex;
        justify-content: center;
        width: 100%;
    }
    
    .barra-navegacion li {
        margin: 0px 25px;
    }
    
    .barra-navegacion .btn {
        background-color: #ffffff;
        border: px solid #ff5733;
        color: #ff5733;
        padding: 12px 20px;
        font-size: 18px;
        font-weight: bold;
        cursor: pointer;
        text-transform: uppercase;
        border-radius: 50px;
        transition: all 0.3s ease;
    }
    
    .barra-navegacion .btn:hover {
        background-color: #ff5733;
        color: #ffffff;
        border-color: #ffffff;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
    }
</style>