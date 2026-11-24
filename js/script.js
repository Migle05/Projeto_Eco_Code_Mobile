// Separadores das datas e dos objetivos

const grupos = document.querySelectorAll(".tabs-container");

grupos.forEach(function(grupo) {

    const botoes = grupo.querySelectorAll(".tab-button");
    const conteudos = grupo.querySelectorAll(".tab-content");

    botoes.forEach(function(botao) {

        botao.addEventListener("click", function() {

            // Esconder todos os conteúdos

            conteudos.forEach(function(conteudo) {
                conteudo.hidden = true;
            });

            // Retirar a seleção de todos os botões

            botoes.forEach(function(outroBotao) {
                outroBotao.classList.remove("active");
            });

            // Mostrar o conteúdo selecionado

            const id = botao.getAttribute("data-tab");
            const conteudoSelecionado = document.getElementById(id);

            conteudoSelecionado.hidden = false;

            // Selecionar o botão clicado

            botao.classList.add("active");

        });

    });

});


// Perguntas frequentes

const perguntas = document.querySelectorAll(".faq-question");

perguntas.forEach(function(pergunta) {

    pergunta.addEventListener("click", function() {

        const id = pergunta.getAttribute("aria-controls");
        const resposta = document.getElementById(id);
        const item = pergunta.closest(".faq-item");

        // Verificar se a resposta está aberta

        if (resposta.hidden === true) {

            // Fechar todas as outras respostas

            perguntas.forEach(function(outraPergunta) {

                const idOutra = outraPergunta.getAttribute("aria-controls");
                const outraResposta = document.getElementById(idOutra);
                const outroItem = outraPergunta.closest(".faq-item");

                outraResposta.hidden = true;

                outraPergunta.setAttribute("aria-expanded", "false");

                outroItem.classList.remove("active");

                outraPergunta.querySelector(".faq-icon").textContent = "+";

            });

            // Abrir a resposta selecionada

            resposta.hidden = false;

            pergunta.setAttribute("aria-expanded", "true");

            item.classList.add("active");

            pergunta.querySelector(".faq-icon").textContent = "−";

        } else {

            // Fechar a resposta selecionada

            resposta.hidden = true;

            pergunta.setAttribute("aria-expanded", "false");

            item.classList.remove("active");

            pergunta.querySelector(".faq-icon").textContent = "+";

        }

    });

});


// Mensagem de privacidade

const mensagemCookies = document.getElementById("cookie-banner");

const botaoAceitar = document.getElementById("acceptCookies");
const botaoRecusar = document.getElementById("rejectCookies");


// Verificar se já existe uma preferência guardada

const preferencia = localStorage.getItem("ecoCodeMobilePrivacyChoice");

if (preferencia === null) {

    mensagemCookies.hidden = false;

} else {

    mensagemCookies.hidden = true;

}


// Guardar a preferência quando o utilizador aceita

botaoAceitar.addEventListener("click", function() {

    localStorage.setItem("ecoCodeMobilePrivacyChoice", "aceite");

    mensagemCookies.hidden = true;

});


// Guardar a preferência quando o utilizador recusa

botaoRecusar.addEventListener("click", function() {

    localStorage.setItem("ecoCodeMobilePrivacyChoice", "recusada");

    mensagemCookies.hidden = true;

});