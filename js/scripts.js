// Questão 1

const formData = document.getElementById("form1");
const resultDiv = document.getElementById("result1");

formData.addEventListener("submit", (event) => {
  event.preventDefault();

  const form = new FormData(formData);

  const num = form.get("num");

  const isDivisivelPorTres = num % 3 === 0 ? "Sim" : "Não";
  const isDivisivelPorSete = num % 7 === 0 ? "Sim" : "Não";

  resultDiv.innerHTML = `
  <h3>Resultado:</h3>
  <p>O número ${num} é divisível por: 3 - ${isDivisivelPorTres}, 7 - ${isDivisivelPorSete}.</p>`;
});

// Questão 2

const formData2 = document.getElementById("form2");
const resultDiv2 = document.getElementById("result2");

formData2.addEventListener("submit", (event) => {
  event.preventDefault();

  const form = new FormData(formData2);
  const codigoValido = "ABCD1234";
  const senhaValida = "1234";

  const codigo = form.get("codigo");
  const senha = form.get("senha");

  const acesso =
    codigo === codigoValido && senha === senhaValida ? "PERMITIDO" : "NEGADO";

  resultDiv2.innerHTML = `
  <h3>Resultado:</h3>
  <p>ACESSO ${acesso}.</p>`;
});
