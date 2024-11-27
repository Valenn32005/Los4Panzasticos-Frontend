export async function load({ params }) {
    let url = new URL(`http://localhost:8000/pokemons/`)
    const pokemonesResponse = await fetch(url);
    if (!pokemonesResponse.ok) {
        throw new Error(`Response status: ${pokemonesResponse.status}`);
    }
    let pokemones = await pokemonesResponse.json();
    return {
        pokemones
    };
 }

export const actions = {
    update: async ({ cookies, request }) => {
        const data = await request.formData();
        console.log("JSON GENERADO:", data);

        let url = new URL(`http://localhost:8000/teams/${params.id}`)
        const updateResponse = await fetch(url, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                "nombre": data.get('nombre'),
                "generacion" : data.get('generacion'),
                "pokemones_a_crear": JSON.parse(data.get('pokemones_a_crear') || '[]')
            })
        });
        if (!updateResponse.ok) {
            throw new Error(`Response status: ${updateResponse.status}`);
        }
    },
}
