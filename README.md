HEAD
# Los4Panzasticos3
Tercera parte de proyecto TB022.

Nuestro nombre de equipo es "LosCuatroPanzasticos". Somos un grupo de estudiantes para Ingenieria en Informatica en la UBA.
Conformación de equipo:

1_ Federico Puchetta. 
2_ Valentino García Vázquez. 
3_ Juan Rodriguez. 
4_ Franco Martín Alonso.

Nuestro proyecto se enfoca en la creacion de una pagina WEB que se utilizará para la obtencion de toda la informacion de pokemones (como: habilidades, estadisticas, id, clases, tipos, etc...).

uso general:
    para clonar el repositorio: git@github.com:Los-cuatro-panzasticos/Los4Panzasticos3.git
    El frontend pedido fue implementado utilizando Svelte.
    
Parte_3: 
  La parte 3 de nuestro trabajo, se basa en el desarrollo del FrontEnd de nuestra pagina web.
  La misma tendra acceso a diferentes referencias de pokemones:
  1. Pagina de inicio -> Reciba al usuario y le presente nuestra aplicación.
  2. Pagina pokemones -> Pokemons que existen y buscar entre ellos,información de un pokemon específico, pudiendo visualizar su cadena evolutiva, habilidades, movimientos aprendibles, etc.
  3. Pagina movimientos -> Movimientos existentes y buscar entre ellos, información de un movimiento existente.
  4. Pagina equipos -> Equipos existentes,informacion de un equipo en particular, información de un pokemon particular de un equipo, crear un nuevo equipo eligiendo a sus integrantes y sus atributos                                    correspondientes.
  En todas las paginas exisitira una navebar y un footer para poder tener facil accceso a las demas paginas.

- Cualidades a tener en cuenta:

1. En la parte_3 aparecen sub_ramas de cada pagina hecho por los integrantes.
2. No se realizo la parte optativa (creacion de pokemones).
3. La organizacion fue llevada a cabo mediante el "TRELLO" -> "https://trello.com/invite/b/66fddbc5229958cd35fecd21/ATTI3cf2f2c83d5285af09ef9d0c9a8fc4b3543B29B6/tp-2-intro"
   en el que se explica detalladamente cual parte del FrontEnd hizo cada compañero.
<<<<<<< HEAD

- Informacion Importante:
    - para poder utilizarlo debera instalar:
        - instalar nvm: curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
        - instalar la ultima version: nvm install node
    - para poder utilizar Svelte:
        - npx sv create <dir_name> y debera elegir SvelteKit minimal.
        - npm run dev -> para correrlo.

# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```bash
# create a new project in the current directory
npx sv create

# create a new project in my-app
npx sv create my-app
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```bash
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```bash
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.

