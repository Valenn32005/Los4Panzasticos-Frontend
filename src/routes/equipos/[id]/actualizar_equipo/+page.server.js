export async function load({ params }) {
    let url = new URL(`http://localhost:8000/pokemons/`)
    const pokemonesResponse = await fetch(url);
    if (!pokemonesResponse.ok) {
        throw new Error(`Response status: ${pokemonesResponse.status}`);
    }
    let pokemones = await pokemonesResponse.json();

    let url_naturalezas = new URL(`http://localhost:8000/natures/`)
    const naturalezasResponse = await fetch(url_naturalezas);
    if(!naturalezasResponse.ok){
        throw new Error(`Response status: ${naturalezasResponse.status}`);
    }
    
    let natures = await naturalezasResponse.json();
    return {
        pokemones,
        natures
    };
 }

export const actions = {
    actualizar: async ({ cookies, request, params }) => {
        try {
            const data = await request.formData();
            let url = new URL(`http://localhost:8000/teams/${params.id}`)
            const updateResponse = await fetch(url, {
                method: "PUT",
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    "nombre": data.get('nombre'),
                    "generacion" : data.get('generacion'),
                    "pokemones_a_crear": JSON.parse(data.get('pokemones_a_crear') || '[]')
                })
            });
            if (!updateResponse.ok) {
                const datos_error = await updateResponse.json();
                throw new Error(datos_error.detail || "Ocurrio un error al actualizar");
            }
            return {
                success : true,
                message: 'Equipo actualizado correctamente'
            };
        } catch (error){
            return{
                success: false,
                message: error.message
            };
        }
        
    },
}
