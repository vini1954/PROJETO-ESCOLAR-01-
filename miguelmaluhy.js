document.addEventListener("DOMContentLoaded", function () {
    // Sistema de login
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            event.preventDefault();
            const username = document.getElementById("username").value;
            const password = document.getElementById("password").value;

            if (username === "professor" && password === "1234") {
                alert("Login bem-sucedido!");
                window.location.href = "arearestrita.html";
            } else {
                alert("Usuário ou senha incorretos.");
            }
        });
    }
    

    // Slider de recados
    const imagens = document.querySelectorAll(".recado-imagem");
    const nextButton = document.getElementById("nextButton");
    let indexAtual = 0;

    function mostrarImagem(index) {
        imagens.forEach((img, i) => {
            img.style.display = i === index ? "block" : "none";
        });
    }

    function proximaImagem() {
        indexAtual = (indexAtual + 1) % imagens.length;
        mostrarImagem(indexAtual);
    }

    if (nextButton) {
        nextButton.addEventListener("click", function () {
            proximaImagem();
        });
    }

    setInterval(proximaImagem, 7000);

    mostrarImagem(indexAtual);
});
