export async function load({ params }) {
    let url = new URL(`http://localhost:8000/teams/${params.id}`)
    const response = await fetch(url);
    
    if (!response.ok) {
        throw {
            status: response.status,
            message: `Response status: ${response.status}`
        };
    }
 
    let equipo = await response.json();
    let id_equipo = params.id;
    console.log(equipo);
    return {
        equipo,
        id_equipo
    };
 }

 export const actions = {
    eliminar_equipo: async ({ request, params }) => {
        const data = await request.formData();
        let url_eliminar = new URL(`http://localhost:8000/teams/${params.id}`)
        const response = await fetch(url_eliminar, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                "id_equipo": `${params.id}`
            })
        });
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
    },
 }