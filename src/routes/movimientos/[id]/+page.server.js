export async function load({ params }) {
    let url = new URL(`http://localhost:8000/moves/${params.id}`)
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
    }
 
    let movimiento = await response.json();
 
    return {
        movimiento
    };
 }