const noticias = [

{
    titulo: "Official soundtrack!",
    data: "Coming soon",
    texto: "Our official soundtrack will be available for you to listen to!"
},

{
    titulo: "A small excerpt of the game completed!",
    data: "30 June 2026",
    texto: "A short excerpt to demonstrate what our game will be like."
},

{
    titulo: "The official itch.io website is now available!",
    data: "20 June 2026",
    texto: "The Loneliest Light: Final Request is almost available for download, and with that, we've launched the game's official page on itch.io."
},

{
    titulo: "New website tab",
    data: "12 March 2026",
    texto: 'The "About Us" tab is now available to make it easier to contact us!'
},

{
    titulo: "Official website launched!",
    data: "09 March 2026",
    texto: 'Our official "Tira o carro | The Loneliest Light: Final Request" website is now live. Welcome!'
}

];

const container = document.getElementById("news-container");

noticias.forEach(noticia => {
    container.innerHTML += `
        <div class="news-card">
            <div class="date">${noticia.data}</div>
            <h2>${noticia.titulo}</h2>
            <p>${noticia.texto}</p>
        </div>
    `;
});