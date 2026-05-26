export async function load({params}) {
    let url = new URL(`http://0.0.0.0:8000/pokemons/${params.id}`)
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error('Error al cargar el PokÃ©mon');
    }
    let pokemon = await response.json();

    return {
        pokemon: pokemon 
    }; 
}  