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
