document.addEventListener("DOMContentLoaded", function() {
    console.log("Página carregada com sucesso!");
    
    // Exemplo de interação: mudar a cor do título ao passar o mouse
    let titulo = document.querySelector("h1");
    titulo.addEventListener("mouseover", function() {
        titulo.style.color = "#ff5733";
    });
    titulo.addEventListener("mouseout", function() {
        titulo.style.color = "#123668";
    });
});