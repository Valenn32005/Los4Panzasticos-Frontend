<script>
    export let error;
</script>

<div class="pagina-principal">

    <h1 class="titulo">Ups! Parece que ha ocurrido un error</h1>
    <p>Si eliminaste un equipo, todo está bien, en otro caso...</p>
    <p>{error?.message || 'Ocurrio un error inesperado'}</p>
    <a class="button" href="/"> Volver al inicio </a>
    <br>
</div>


<style>
    .titulo {
        text-align: lefts;
        font-size: 30px;  
        margin-top: 40px;
        color: #000000;
        text-transform: uppercase;
        letter-spacing: 3px;
    }

    .pagina-principal {
        padding: 20px;
        background-color: #f9f9f9;
    }

    p{
        color: #000000
    }

    .button{
        border-radius: 4px;
        font-size: 16px;
        background-color: #e7e7e7;
        color: black;
        transition-duration: 1s;
    }

    .button:hover{
        background-color: #f0f0f0;
        border: 2px solid #e7e7e7;
        color: black;
    }
</style>