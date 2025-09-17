document.addEventListener("DOMContentLoaded", function() {
    // Animação de recados
    const recados = document.querySelectorAll(".recado");

    recados.forEach(recado => {
        recado.addEventListener("mouseover", function() {
            this.style.transform = "scale(1.1)";
            this.style.transition = "transform 0.3s ease";
        });

        recado.addEventListener("mouseout", function() {
            this.style.transform = "scale(1)";
        });
    });

    // Exemplo de interação adicional, como um botão de sair (logout)
    const logoutButton = document.createElement("button");
    logoutButton.textContent = "Sair";
    logoutButton.style.marginTop = "30px";
    logoutButton.style.backgroundColor = "#ffcc00";
    logoutButton.style.border = "none";
    logoutButton.style.padding = "10px 20px";
    logoutButton.style.borderRadius = "5px";
    logoutButton.style.cursor = "pointer";
    
    document.getElementById("conteudo-restrito").appendChild(logoutButton);

    logoutButton.addEventListener("click", function() {
        alert("Você foi desconectado!");
        window.location.href = "miguelmaluhy.html"; // Redireciona para a página inicial
    });
});
