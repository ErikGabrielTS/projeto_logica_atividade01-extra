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

// Questão 3

const formData3 = document.getElementById("form3");
const resultDiv3 = document.getElementById("result3");

formData3.addEventListener("submit", (event) => {
  event.preventDefault();

  const form = new FormData(formData3);

  const nomeProduto = form.get("produto");
  const valorCompra = form.get("valor");
  let valorVenda;

  if (valorCompra < 10) {
    valorVenda = valorCompra * 1.7;
  } else if (valorCompra >= 10 && valorCompra < 30) {
    valorVenda = valorCompra * 1.5;
  } else if (valorCompra >= 30 && valorCompra < 50) {
    valorVenda = valorCompra * 1.4;
  } else {
    valorVenda = valorCompra * 1.3;
  }

  resultDiv3.innerHTML = `
  <h3>Resultado:</h3>
  <p>Produto - ${nomeProduto}, Valor de venda - ${valorVenda
    .toFixed(2)
    .replace(".", ",")}.</p>`;
});
