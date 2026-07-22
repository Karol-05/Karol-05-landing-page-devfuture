// BOTÃO INSCRIÇÃO

const btnInscricao = document.getElementById("btnInscricao");

btnInscricao.addEventListener("click", () => {
    alert("Obrigado por se inscrever! 🚀");
});

// ==========================
// CONSULTA CEP - VIA CEP
// ==========================

const cepInput = document.getElementById("cepInput");

cepInput.addEventListener("blur", async () => {

    const cep = cepInput.value.replace(/\D/g, "");

    if (cep.length !== 8) {
        alert("Digite um CEP válido.");
        return;
    }

    try {

        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

        const dados = await resposta.json();

        if (dados.erro) {
            alert("CEP não encontrado.");
            return;
        }

        document.getElementById("rua").value = dados.logradouro;
        document.getElementById("bairro").value = dados.bairro;
        document.getElementById("cidade").value = dados.localidade;

    } catch {

        alert("Erro ao consultar o CEP.");

    }

});

// ==========================
// FORMULÁRIO
// ==========================

const formulario = document.getElementById("formContato");

formulario.addEventListener("submit", function (evento) {

    evento.preventDefault();

    alert("Mensagem enviada com sucesso! 😊");

    formulario.reset();

});