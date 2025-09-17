document.addEventListener("DOMContentLoaded", () => {
    const dateInput = document.querySelector("#dateInput");
    const buscaBtn = document.querySelector("#search-btn");
    const dateResultado = document.querySelector("#date-resultado");
    const prevBtn = document.querySelector("#prev-btn");
    const nextBtn = document.querySelector("#next-btn");
    const todayBtn = document.querySelector("#today-btn"); 

    const buscarInfo = async () => {
        const date = dateInput.value;

        dateResultado.innerHTML = `<p>Buscando...</p>`;
        if (date === "") {
            dateResultado.innerHTML = `<p style="color:red;">por favor, escolha uma data.</p>`;
            return;
        }

        try {
            const resposta = await fetch(
                `https://api.nasa.gov/planetary/apod?api_key=2gIsN22J02agDXzhcGGplX6297lwe1aVof7SNxWI&date=${date}`
            );

            if (!resposta.ok) {
                if (resposta.status === 404) {
                    throw new Error(`data não encontrada.`);
                }
            }

            const data = await resposta.json();

            if (data.media_type === "image") {
                dateResultado.innerHTML = `
                    <h1><strong>${data.copyright || "NASA"}</strong></h1>
                    <img src="${data.hdurl}" class="img-fluid img-thumbnail" alt="Imagem de ${data.title}" width="100%">
                    <h2>${data.date}</h2>
                    <p><strong>Descrição:</strong> ${data.explanation}</p>
                `;
            } else if (data.media_type === "video") {
                dateResultado.innerHTML = `
                    <h2><strong>${data.title}</strong></h2>
                    <iframe src="${data.url}" height="600px" width="100%" ></iframe>
                    <h3>${data.date}</h3>
                    <p><strong>Descrição:</strong> ${data.explanation}</p>
                `;
            } else {
                
                dateResultado.innerHTML = `<p style="color:red;">Mídia não encontrada.</p>
                    <h1><strong>${data.copyright || "NASA"}</strong></h1>
                    <h2>${data.date}</h2>
                    <p><strong>Descrição:</strong> ${data.explanation}</p>
                `;
            }
        } catch (error) {
            dateResultado.innerHTML = `<p style="color:red;">Erro: ${error.message}</p>`;
        }
    };

    
    buscaBtn.addEventListener("click", buscarInfo);

    
    prevBtn.addEventListener("click", () => {
        if (!dateInput.value) return;
        let date = new Date(dateInput.value);
        date.setDate(date.getDate() - 1); 
        dateInput.value = date.toISOString().split("T")[0];
        buscarInfo();
    });

    
    nextBtn.addEventListener("click", () => {
        if (!dateInput.value) return;
        let date = new Date(dateInput.value);
        date.setDate(date.getDate() + 1); 
        dateInput.value = date.toISOString().split("T")[0];
        buscarInfo();
    });
      todayBtn.addEventListener("click", () => {
        let today = new Date();
        today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
        dateInput.value = today.toISOString().split("T")[0]; 
        buscarInfo();
      });
});