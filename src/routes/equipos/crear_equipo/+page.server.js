export const actions = {
    create: async ({ cookies, request }) => {
        
        const data = await request.formData();
        console.log("JSON GENERADO:", data);

        let url = new URL('http://localhost:8000/teams/')
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                "nombre": data.get('nombre'),
                "generacion" : data.get('generacion'),
                "pokemones_a_crear": JSON.parse(data.get('pokemones_a_crear') || '[]')
            })
        });
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
    },
}

