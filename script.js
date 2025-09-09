fetch("https://tryvia.ptr.red/api.php?amount=5&type=boolean")
.then(resposta => resposta.json())
.then(dados => {
    const questao = document.getElementById("questao");
    const opcoes = document.querySelectorAll(".opcao");
    const resultado = document.getElementById("resultado");

    let perguntas = dados.results;
    let indexAtual = 0;
    let pontos = 0;

    function mostrarPergunta() {
        const atual = perguntas[indexAtual];
        questao.innerText = atual.question;
        resultado.innerHTML = "";
        opcoes.forEach(opcao => opcao.disabled = false);
    }

    function formatarResposta(valor) {
        valor = valor.toLowerCase();
        if (valor === "true" || valor === "verdadeiro") {
            return "Verdadeiro";
        } else if (valor === "false" || valor === "falso") {
            return "Falso";
        }
        return valor;
    }

    function normalizar(valor) {
        return valor.toLowerCase() === "true" || valor.toLowerCase() === "verdadeiro";
    }

    opcoes.forEach(opcao => {
        opcao.addEventListener("click", () => {
            const respostaUsuario = normalizar(opcao.value);
            const respostaCorreta = normalizar(perguntas[indexAtual].correct_answer);

            opcoes.forEach(o => o.disabled = true);

            if (respostaUsuario === respostaCorreta) {
                pontos++;
                resultado.innerHTML = `
                    <span style="color:green">Acertou!</span> 
                    Pontos: ${pontos} <br> 
                    Resposta Correta: ${formatarResposta(perguntas[indexAtual].correct_answer)}
                `;
            } else {
                resultado.innerHTML = `
                    <span style="color:red">Errou!</span> 
                    Pontos: ${pontos} <br> 
                    Resposta Correta: ${formatarResposta(perguntas[indexAtual].correct_answer)}
                `;
            }

            setTimeout(() => {
                indexAtual++;
                if (indexAtual < perguntas.length) {
                    mostrarPergunta();
                } else {
                    questao.innerText = "Fim do Quiz";
                    resultado.innerHTML = `
                        <strong>Quiz finalizado!</strong><br>
                        Pontuação final: ${pontos} / ${perguntas.length}
                    `;
                }
            }, 1500);
        });
    });

    mostrarPergunta();
});
