// Função para copiar o link do grupo do WhatsApp
function copiarLink() {
    let linkGrupo = "https://chat.whatsapp.com/SEU-LINK-AQUI"; // Substitua pelo link real
    navigator.clipboard.writeText(linkGrupo)
        .then(() => {
            let confirmacao = document.getElementById("confirmacao");
            confirmacao.innerText = "Link copiado com sucesso!";
            confirmacao.style.display = "block";

            setTimeout(() => {
                confirmacao.style.display = "none";
            }, 3000);
        })
        .catch(err => console.error("Erro ao copiar link: ", err));
}

// Carrossel de Recados
let imagens = document.querySelectorAll(".recado-imagem");
let index = 0;

function trocarImagem() {
    imagens[index].style.display = "none"; // Esconde a imagem atual
    index = (index + 1) % imagens.length; // Muda para a próxima imagem
    imagens[index].style.display = "block"; // Mostra a nova imagem
}

setInterval(trocarImagem, 3000); // Troca a cada 3 segundos
