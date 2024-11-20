export async function load({ params }) {
    const url = new URL(`http://localhost:8000/pokemons/${params.id}`);
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error('Error al cargar el Pokémon');
    }
    const pokemon = await response.json();
    
    console.log(pokemon); 
    
    return { pokemon };
}