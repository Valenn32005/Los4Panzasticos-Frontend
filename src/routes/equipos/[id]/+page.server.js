export async function load({ params }) {
    let url = new URL(`http://localhost:8000/teams/${params.id}`)
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
    }
 
    let equipo = await response.json();
 
    return {
        equipo
    };
 }